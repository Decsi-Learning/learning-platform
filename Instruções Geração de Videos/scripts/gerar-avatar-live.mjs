#!/usr/bin/env node
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(SCRIPT_DIR, "..", "..");
const ROOT = process.cwd();

const argv = process.argv.slice(2);
const flag = (name, def = null) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : def;
};
const has = (name) => argv.includes(`--${name}`);

if (has("help") || has("h")) {
  console.log(`Uso:
  node "Instruções Geração de Videos/scripts/gerar-avatar-live.mjs" --input <caminho/aula-narrada.md> [opções]

Opções:
  --provider <edge|gemini>   Voz TTS (padrão: edge = pt-BR-AntonioNeural gratuito; gemini = Charon)
  --clips <s01-c1,s02-c1>    Filtrar por IDs específicos de clipes
  --slides <1,2,6>           Filtrar por números de slides
  --bitrate <64k>            Bitrate do MP3 (padrão: 64k)
  --batch-size <N>           Máximo de clipes por requisição TTS (padrão: 5 no gemini, 1 no edge)
  --max-batch-seconds <S>    Duração estimada máxima por lote em segundos (padrão: 180)
  --max-requests <R>         Limite de requisições TTS nesta execução (útil para lotes diários)
  config.audioSubdir         Subpasta opcional em audio/, definida no JSON da aula
  --force                    Re-gerar mesmo se MP3 e words.json já existirem
  --update-md                Atualizar avatarLive, audio, words e durationSeconds no aula-narrada.md
  --dry-run                  Mostrar plano e lotes sem gerar arquivos ou consumir cota`);
  process.exit(0);
}

const inputArg = flag("input", null);
if (!inputArg) throw new Error("Informe --input <caminho/aula-narrada.md>");
const inputPath = resolve(inputArg);
if (!existsSync(inputPath)) throw new Error(`Arquivo não encontrado: ${inputPath}`);

const provider = (flag("provider", "edge") || "edge").toLowerCase();
if (!["edge", "gemini"].includes(provider)) {
  throw new Error(`Provider inválido '${provider}'. Use 'edge' ou 'gemini'.`);
}

const bitrate = flag("bitrate", "64k");
const defaultBatchSize = provider === "gemini" ? 5 : 1;
const batchSizeRaw = Number(flag("batch-size", String(defaultBatchSize)));
const batchSize = Number.isInteger(batchSizeRaw) && batchSizeRaw >= 1 ? batchSizeRaw : defaultBatchSize;
const maxBatchSecondsRaw = Number(flag("max-batch-seconds", "180"));
const maxBatchSeconds = Number.isFinite(maxBatchSecondsRaw) && maxBatchSecondsRaw >= 15 ? maxBatchSecondsRaw : 180;
const maxRequestsArg = flag("max-requests", null);
const maxRequests =
  maxRequestsArg !== null && Number.isInteger(Number(maxRequestsArg)) && Number(maxRequestsArg) >= 1
    ? Number(maxRequestsArg)
    : Infinity;

const force = has("force");
const dryRun = has("dry-run");
const updateMd = has("update-md");
const clipsFilter = flag("clips", null)?.split(",").map((s) => s.trim()).filter(Boolean) || null;
const slidesFilter = flag("slides", null)?.split(",").map((s) => Number(s.trim())).filter(Number.isFinite) || null;

const rawMd = readFileSync(inputPath, "utf8").replace(/^\uFEFF/, "");
const mdMatch = rawMd.match(/^(\s*```aula-narrada\r?\n)([\s\S]*?)(\r?\n```\s*)$/);
if (!mdMatch) throw new Error("Bloco ```aula-narrada não encontrado no arquivo de entrada.");
const lesson = JSON.parse(mdMatch[2]);
if (!Array.isArray(lesson.slides)) throw new Error("JSON inválido: campo slides[] ausente.");

const lessonDir = dirname(inputPath);
const audioSubdir = lesson.config?.audioSubdir ?? "";
if (typeof audioSubdir !== "string" || (audioSubdir && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(audioSubdir))) {
  throw new Error("config.audioSubdir deve conter apenas letras, números e hífens.");
}
const audioDir = join(lessonDir, "audio", audioSubdir);
const audioPrefix = `audio/${audioSubdir ? `${audioSubdir}/` : ""}`;

function estimateSeconds(clip) {
  const explicit = Number(clip?.durationSeconds);
  if (Number.isFinite(explicit) && explicit > 0) return explicit;
  const chars = String(clip?.speech || "").trim().length;
  return Math.max(3, Math.ceil(chars / 14.5) + 1);
}

// Coleta todos os clipes com referência direta ao objeto do slide/clipe
const targets = [];
lesson.slides.forEach((slide, sIdx) => {
  const slideNum = sIdx + 1;
  const sTag = String(slideNum).padStart(2, "0");
  const clips = Array.isArray(slide.clips) && slide.clips.length ? slide.clips : [{ speech: slide.speech }];
  clips.forEach((clip, cIdx) => {
    const id = `s${sTag}-c${cIdx + 1}`;
    if (clipsFilter && !clipsFilter.includes(id)) return;
    if (slidesFilter && !slidesFilter.includes(slideNum)) return;
    if (!clip?.speech || !String(clip.speech).trim()) return;
    const mp3Path = join(audioDir, `${id}.mp3`);
    const wordsPath = join(audioDir, `${id}.words.json`);
    const cached = !force && existsSync(mp3Path) && existsSync(wordsPath);
    targets.push({
      id,
      slideNum,
      slide,
      clip,
      mp3Path,
      wordsPath,
      cached,
      estSeconds: estimateSeconds(clip),
    });
  });
});

if (!targets.length) {
  console.log("Nenhum clipe selecionado.");
  process.exit(0);
}

function buildBatches(items, maxCount, maxSec) {
  const batches = [];
  let current = [];
  let currentSec = 0;
  for (const item of items) {
    const wouldExceedCount = current.length >= maxCount;
    const wouldExceedSec = current.length > 0 && currentSec + item.estSeconds > maxSec;
    if (wouldExceedCount || wouldExceedSec) {
      batches.push({ items: current, estSeconds: currentSec });
      current = [];
      currentSec = 0;
    }
    current.push(item);
    currentSec += item.estSeconds;
  }
  if (current.length) batches.push({ items: current, estSeconds: currentSec });
  return batches;
}

const pending = targets.filter((t) => !t.cached);
const batches = buildBatches(pending, batchSize, maxBatchSeconds);

console.log(
  JSON.stringify(
    {
      input: inputPath,
      provider,
      bitrate,
      batchSize,
      maxBatchSeconds,
      maxRequests: Number.isFinite(maxRequests) ? maxRequests : null,
      totalMatched: targets.length,
      toGenerate: pending.map((t) => t.id),
      cachedSkipped: targets.filter((t) => t.cached).map((t) => t.id),
      batches: batches.map((b, i) => ({
        batch: i + 1,
        estSeconds: b.estSeconds,
        clips: b.items.map((x) => x.id),
      })),
    },
    null,
    2,
  ),
);

if (dryRun) process.exit(0);

// Carrega variáveis de ambiente de .env sem sobrescrever variáveis já definidas no shell
const env = { ...process.env };
const nodeDir = dirname(process.execPath);
const sep = process.platform === "win32" ? ";" : ":";
const currentPath = env.PATH || env.Path || "";
if (!currentPath.includes(nodeDir)) {
  const nextPath = `${nodeDir}${sep}${currentPath}`;
  if (process.platform === "win32") env.Path = nextPath;
  env.PATH = nextPath;
}

const envCandidates = [
  join(ROOT, ".env"),
  join(REPO_ROOT, ".env"),
  resolve(SCRIPT_DIR, "..", ".env"),
];
for (const dotenvPath of envCandidates) {
  if (!existsSync(dotenvPath)) continue;
  for (const rawLine of readFileSync(dotenvPath, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const m = line.match(/^([^=]+)=(.*)$/);
    if (!m) continue;
    const key = m[1].trim();
    let val = m[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!env[key]) env[key] = val;
  }
}

function resolveHyperframesInvocation() {
  if (env.HYPERFRAMES_CLI_ENTRY && existsSync(env.HYPERFRAMES_CLI_ENTRY)) {
    return { cmd: process.execPath, prefixArgs: [env.HYPERFRAMES_CLI_ENTRY], shell: false };
  }

  const localCandidates = [
    join(nodeDir, "node_modules", "hyperframes", "bin", "hyperframes.mjs"),
    join(nodeDir, "..", "node_modules", "hyperframes", "bin", "hyperframes.mjs"),
    ...(env.APPDATA ? [join(env.APPDATA, "npm", "node_modules", "hyperframes", "bin", "hyperframes.mjs")] : []),
  ];
  for (const candidate of localCandidates) {
    if (existsSync(candidate)) {
      return { cmd: process.execPath, prefixArgs: [candidate], shell: false };
    }
  }

  const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
  const npmRoot = spawnSync(npmCmd, ["root", "-g"], {
    encoding: "utf8",
    env,
    shell: process.platform === "win32",
  });
  if (npmRoot.status === 0 && npmRoot.stdout) {
    const globalEntry = join(npmRoot.stdout.trim(), "hyperframes", "bin", "hyperframes.mjs");
    if (existsSync(globalEntry)) {
      return { cmd: process.execPath, prefixArgs: [globalEntry], shell: false };
    }
  }

  return {
    cmd: process.platform === "win32" ? "hyperframes.cmd" : "hyperframes",
    prefixArgs: [],
    shell: process.platform === "win32",
  };
}

function resolvePythonCommand() {
  const candidates = process.platform === "win32" ? ["python"] : ["python3", "python"];
  for (const cmd of candidates) {
    const res = spawnSync(cmd, ["--version"], { stdio: "ignore", env });
    if (res.status === 0) return cmd;
  }
  throw new Error("Python 3.12+ não encontrado no PATH. Instale Python e edge-tts antes de usar --provider edge.");
}

const hfCli = resolveHyperframesInvocation();

function ffprobeDuration(filePath) {
  const out = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", filePath],
    { encoding: "utf8", env },
  );
  return Number(Number(out.trim()).toFixed(3));
}

function wavToMp3(wavPath, mp3Path) {
  execFileSync(
    "ffmpeg",
    ["-y", "-i", wavPath, "-codec:a", "libmp3lame", "-b:a", bitrate, "-ar", "48000", "-ac", "1", mp3Path],
    { stdio: "ignore", env },
  );
}

function sliceWavToMp3(wavPath, startT, endT, mp3Path) {
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      wavPath,
      "-ss",
      startT.toFixed(3),
      "-to",
      endT.toFixed(3),
      "-codec:a",
      "libmp3lame",
      "-b:a",
      bitrate,
      "-ar",
      "48000",
      "-ac",
      "1",
      mp3Path,
    ],
    { stdio: "ignore", env },
  );
}

function transcribeParakeet(wavPath) {
  const res = spawnSync(
    hfCli.cmd,
    [...hfCli.prefixArgs, "transcribe", wavPath, "-e", "parakeet", "-l", "pt", "--json"],
    {
      encoding: "utf8",
      env,
      shell: hfCli.shell,
      maxBuffer: 10 * 1024 * 1024,
    },
  );
  if (res.status !== 0) {
    throw new Error(
      `Parakeet falhou (${res.status}). Verifique se o modelo foi instalado com 'hyperframes models install parakeet': ${res.stderr || res.stdout}`,
    );
  }
  const combined = `${res.stdout || ""}\n${res.stderr || ""}`;
  for (const line of combined.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("{")) continue;
    try {
      const obj = JSON.parse(trimmed);
      if (obj.type === "words" && Array.isArray(obj.words)) {
        return obj.words.map((w) => ({
          text: w.text ?? w.word ?? "",
          start: Number(Number(w.start).toFixed(3)),
          end: Number(Number(w.end).toFixed(3)),
        }));
      }
    } catch { /* ignora linhas não JSON */ }
  }
  throw new Error(`Não foi possível extrair words do Parakeet para ${wavPath}`);
}

function normWord(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function tokenizeSpeech(text) {
  return String(text || "")
    .split(/\s+/)
    .map(normWord)
    .filter(Boolean);
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function wordSim(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1.0;
  if (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a))) return 0.75;
  const maxLen = Math.max(a.length, b.length);
  const sim = 1 - levenshtein(a, b) / maxLen;
  return sim >= 0.65 ? sim : 0;
}

function sliceBatch(batchItems, batchWavPath, rawBatchWords) {
  const batchTotalDur = ffprobeDuration(batchWavPath);
  const validWords = (rawBatchWords || []).filter((w) => normWord(w.text).length > 0);
  const normBatch = validWords.map((w) => normWord(w.text));
  const totalWords = validWords.length;

  if (batchItems.length === 1) {
    const item = batchItems[0];
    wavToMp3(batchWavPath, item.mp3Path);
    const dur = ffprobeDuration(item.mp3Path);
    const words = validWords.map((w) => ({
      text: w.text,
      start: Number(Math.max(0, w.start).toFixed(3)),
      end: Number(Math.min(dur, w.end).toFixed(3)),
    }));
    writeFileSync(item.wordsPath, JSON.stringify({ duration_s: dur, words }) + "\n", "utf8");
    return [{ item, dur, wordCount: words.length }];
  }

  const expectedWords = batchItems.map((it) => tokenizeSpeech(it.clip.speech));
  const charLengths = batchItems.map((it) => Math.max(1, String(it.clip.speech).trim().length));
  const totalChars = charLengths.reduce((a, b) => a + b, 0);

  const weights = [3.0, 2.2, 1.6, 1.0, 0.8, 0.6];
  const splits = [0];
  let cumChars = 0;

  for (let b = 0; b < batchItems.length - 1; b++) {
    cumChars += charLengths[b];
    const prevSplit = splits[splits.length - 1];
    const expTail = expectedWords[b];
    const expHead = expectedWords[b + 1];

    const minHere = Math.min(3, Math.max(1, expTail.length));
    const minRem = batchItems
      .slice(b + 1)
      .reduce((sum, _, idx) => sum + Math.min(2, Math.max(1, expectedWords[b + 1 + idx].length)), 0);

    const minK = prevSplit + minHere;
    const maxK = totalWords - minRem;
    if (maxK < minK) {
      throw new Error(
        `Transcrição insuficiente no lote (${batchItems.map((x) => x.id).join(",")}): ${totalWords} palavras detectadas.`,
      );
    }

    const estIdx = Math.round((totalWords * cumChars) / totalChars);
    const radius = Math.max(25, Math.floor((0.40 * totalWords) / batchItems.length));
    const lo = Math.max(minK, estIdx - radius);
    const hi = Math.min(maxK, estIdx + radius);

    let bestK = Math.min(maxK, Math.max(minK, estIdx));
    let bestScore = -Infinity;

    for (let k = lo; k <= hi; k++) {
      let score = 0;

      const tailWindow = Math.min(6, expTail.length, k - prevSplit);
      for (let d = 0; d < tailWindow; d++) {
        const expTok = expTail[expTail.length - 1 - d];
        let bestW = wordSim(expTok, normBatch[k - 1 - d]);
        if (bestW < 1 && k - 2 - d >= prevSplit) {
          bestW = Math.max(bestW, wordSim(expTok, normBatch[k - 2 - d]) * 0.6);
        }
        score += bestW * weights[d];
      }

      const headWindow = Math.min(6, expHead.length, totalWords - k);
      for (let d = 0; d < headWindow; d++) {
        const expTok = expHead[d];
        let bestW = wordSim(expTok, normBatch[k + d]);
        if (bestW < 1 && k + d + 1 < totalWords) {
          bestW = Math.max(bestW, wordSim(expTok, normBatch[k + d + 1]) * 0.6);
        }
        score += bestW * weights[d];
      }

      const gap = validWords[k].start - validWords[k - 1].end;
      if (gap > 0.12) {
        score += Math.min(gap, 1.5) * 2.5;
      }
      score -= 0.015 * Math.abs(k - estIdx);

      if (score > bestScore) {
        bestScore = score;
        bestK = k;
      }
    }
    splits.push(bestK);
  }
  splits.push(totalWords);

  // Calcula tempos exatos de corte para cada clipe
  const ranges = [];
  for (let i = 0; i < batchItems.length; i++) {
    const startIdx = splits[i];
    const endIdx = splits[i + 1];
    let startT;
    if (i === 0) {
      startT = totalWords > 0 ? Math.max(0, validWords[0].start - 0.08) : 0;
    } else {
      const prevW = validWords[startIdx - 1];
      const nextW = validWords[startIdx];
      const gap = Math.max(0, nextW.start - prevW.end);
      startT = Math.max(prevW.end + 0.01, nextW.start - Math.min(0.10, gap * 0.45));
    }

    let endT;
    if (i === batchItems.length - 1) {
      endT = batchTotalDur;
    } else {
      const prevW = validWords[endIdx - 1];
      const nextW = validWords[endIdx];
      const gap = Math.max(0, nextW.start - prevW.end);
      endT = prevW.end + Math.min(0.20, gap * 0.50);
    }

    const sliceWordCount = endIdx - startIdx;
    const minExpected = Math.max(2, Math.floor(expectedWords[i].length * 0.45));
    if (endT - startT < 1.5 || sliceWordCount < minExpected) {
      throw new Error(
        `Validação de corte falhou em ${batchItems[i].id}: duração=${(endT - startT).toFixed(2)}s, palavras=${sliceWordCount}/${expectedWords[i].length}`,
      );
    }

    ranges.push({ item: batchItems[i], startIdx, endIdx, startT, endT });
  }

  const results = [];
  for (const r of ranges) {
    sliceWavToMp3(batchWavPath, r.startT, r.endT, r.item.mp3Path);
    const dur = ffprobeDuration(r.item.mp3Path);
    const words = validWords.slice(r.startIdx, r.endIdx).map((w) => {
      const s = Math.max(0, w.start - r.startT);
      const e = Math.min(dur, Math.max(s, w.end - r.startT));
      return {
        text: w.text,
        start: Number(s.toFixed(3)),
        end: Number(e.toFixed(3)),
      };
    });
    writeFileSync(r.item.wordsPath, JSON.stringify({ duration_s: dur, words }) + "\n", "utf8");
    results.push({ item: r.item, dur, wordCount: words.length });
  }
  return results;
}

const BASE_GEMINI_STYLE = "Tom acolhedor, energético e didático de professor brasileiro, ritmo natural e claro.";
const QUOTA_REGEX = /429|RESOURCE_EXHAUSTED|quota|rate.?limit/i;

class QuotaExhaustedError extends Error {
  constructor(message) {
    super(message);
    this.name = "QuotaExhaustedError";
  }
}

async function synthesizeGeminiBatch({ apiKey, text, style, wavPath }) {
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    signal: AbortSignal.timeout(120_000),
    body: JSON.stringify({
      model: "gemini-3.8-flash-tts",
      input: [
        {
          type: "user_input",
          content: [
            {
              type: "text",
              text,
              annotations: [{ type: "speech_metadata", style }],
            },
          ],
        },
      ],
      response_format: { type: "audio", mime_type: "audio/wav" },
      generation_config: { speech_config: [{ voice: "Charon" }] },
      store: false,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    const combined = `Gemini TTS HTTP ${response.status}: ${detail}`;
    if (response.status === 429 || QUOTA_REGEX.test(combined)) {
      throw new QuotaExhaustedError(combined);
    }
    throw new Error(combined);
  }

  const payload = await response.json();
  if (payload.status !== "completed") {
    throw new Error(`Gemini TTS não concluiu (${payload.status ?? "status ausente"})`);
  }

  const audioParts = (payload.steps ?? [])
    .filter((step) => step.type === "model_output")
    .flatMap((step) => step.content ?? [])
    .filter((part) => part.type === "audio");

  if (audioParts.length !== 1 || !audioParts[0].data) {
    throw new Error("Gemini TTS não retornou um bloco único de áudio.");
  }

  const mimeType = audioParts[0].mime_type ?? "";
  if (mimeType && mimeType !== "audio/wav") {
    throw new Error(`Formato de áudio inesperado do Gemini TTS: ${mimeType}`);
  }

  const bytes = Buffer.from(audioParts[0].data, "base64");
  if (bytes.length <= 44 || bytes.toString("ascii", 0, 4) !== "RIFF" || bytes.toString("ascii", 8, 12) !== "WAVE") {
    throw new Error("WAV inválido retornado pelo Gemini TTS.");
  }

  writeFileSync(wavPath, bytes);
}

async function main() {
  mkdirSync(audioDir, { recursive: true });
  const tmpDir = join(audioDir, ".tmp-live");
  if (pending.length) mkdirSync(tmpDir, { recursive: true });

  let requestsUsed = 0;
  let quotaExhausted = false;
  let hitMaxRequests = false;
  const generatedIds = [];

  try {
    if (pending.length && provider === "gemini") {
      const apiKey = env.GEMINI_API_KEY || env.GOOGLE_API_KEY;
      if (!apiKey || apiKey === "COLE_SUA_CHAVE_GEMINI_AQUI") {
        throw new Error(
          "GEMINI_API_KEY não configurada. Copie 'Instruções Geração de Videos/.env.example' para '.env' na raiz do repositório e informe sua chave do Google AI Studio.",
        );
      }

      for (let bIdx = 0; bIdx < batches.length; bIdx++) {
        if (requestsUsed >= maxRequests) {
          hitMaxRequests = true;
          console.log(`⏸ Limite --max-requests (${maxRequests}) atingido. Progresso preservado para retomada.`);
          break;
        }

        const batch = batches[bIdx].items;
        const isMulti = batch.length > 1;
        const tag = isMulti ? `batch-${bIdx + 1}` : batch[0].id;
        const wavPath = join(tmpDir, `${tag}.wav`);
        const joinedText = isMulti
          ? batch.map((it) => String(it.clip.speech).trim()).join("\n\n")
          : String(batch[0].clip.speech).trim();
        const style = isMulti
          ? `${BASE_GEMINI_STYLE} Faça uma pausa natural de cerca de um segundo entre cada parágrafo.`
          : BASE_GEMINI_STYLE;

        requestsUsed += 1;
        try {
          await synthesizeGeminiBatch({ apiKey, text: joinedText, style, wavPath });
        } catch (err) {
          if (err instanceof QuotaExhaustedError || QUOTA_REGEX.test(String(err?.message || err))) {
            quotaExhausted = true;
            console.warn(
              `⚠ Cota do Gemini atingida (429) no lote ${bIdx + 1} (${batch.map((x) => x.id).join(", ")}). Progresso salvo; execute novamente após o reset para retomar.`,
            );
            break;
          }
          throw err;
        }

        const words = transcribeParakeet(wavPath);
        const sliced = sliceBatch(batch, wavPath, words);
        for (const s of sliced) {
          generatedIds.push(s.item.id);
          console.log(
            `✓ ${s.item.id} (Charon${isMulti ? ` · lote ${bIdx + 1}` : ""}): ${s.dur}s, ${s.wordCount} palavras`,
          );
        }
      }
    } else if (pending.length && provider === "edge") {
      const pyCmd = resolvePythonCommand();
      for (let bIdx = 0; bIdx < batches.length; bIdx++) {
        if (requestsUsed >= maxRequests) {
          hitMaxRequests = true;
          console.log(`⏸ Limite --max-requests (${maxRequests}) atingido. Progresso preservado para retomada.`);
          break;
        }

        const batch = batches[bIdx].items;
        const isMulti = batch.length > 1;
        const tag = isMulti ? `batch-${bIdx + 1}` : batch[0].id;
        const rawMp3 = join(tmpDir, `${tag}.raw.mp3`);
        const wavPath = join(tmpDir, `${tag}.wav`);
        const joinedText = isMulti
          ? batch.map((it) => String(it.clip.speech).trim()).join("\n\n")
          : String(batch[0].clip.speech).trim();

        execFileSync(
          pyCmd,
          ["-m", "edge_tts", "--voice", "pt-BR-AntonioNeural", "--text", joinedText, "--write-media", rawMp3],
          { stdio: "inherit", env },
        );
        requestsUsed += 1;

        execFileSync(
          "ffmpeg",
          ["-y", "-i", rawMp3, "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", wavPath],
          { stdio: "ignore", env },
        );
        const words = transcribeParakeet(wavPath);
        const sliced = sliceBatch(batch, wavPath, words);
        for (const s of sliced) {
          generatedIds.push(s.item.id);
          console.log(
            `✓ ${s.item.id} (Edge${isMulti ? ` · lote ${bIdx + 1}` : ""}): ${s.dur}s, ${s.wordCount} palavras`,
          );
        }
      }
    }
  } finally {
    if (existsSync(tmpDir)) rmSync(tmpDir, { recursive: true, force: true });
  }

  if (updateMd) {
    let updatedClips = 0;
    for (const t of targets) {
      if (!existsSync(t.mp3Path) || !existsSync(t.wordsPath)) continue;
      const wordsMeta = JSON.parse(readFileSync(t.wordsPath, "utf8").replace(/^\uFEFF/, ""));
      const sec = Math.round(wordsMeta.duration_s || ffprobeDuration(t.mp3Path));
      if (!Array.isArray(t.slide.clips) || !t.slide.clips.length) {
        t.slide.clips = [{ speech: t.slide.speech }];
        t.clip = t.slide.clips[0];
      }
      t.clip.avatarLive = true;
      t.clip.audio = `${audioPrefix}${t.id}.mp3`;
      t.clip.words = `${audioPrefix}${t.id}.words.json`;
      t.clip.durationSeconds = sec;
      updatedClips += 1;
    }
    lesson.slides.forEach((s) => {
      if (Array.isArray(s.clips) && s.clips.every((c) => Number.isFinite(c.durationSeconds))) {
        s.durationSeconds = s.clips.reduce((acc, c) => acc + c.durationSeconds, 0);
      }
    });
    const nextMd = `${mdMatch[1]}${JSON.stringify(lesson, null, 2)}${mdMatch[3]}`;
    writeFileSync(inputPath, nextMd, "utf8");
    console.log(`✓ Atualizado ${inputPath} (${updatedClips} clipes com áudio vinculado)`);
  }

  const generatedSet = new Set(generatedIds);
  const remainingIds = pending.filter((t) => !generatedSet.has(t.id)).map((t) => t.id);
  const status = quotaExhausted
    ? "partial_quota_exhausted"
    : hitMaxRequests && remainingIds.length > 0
      ? "partial_max_requests"
      : "ok";

  console.log(
    JSON.stringify(
      {
        status,
        provider,
        requestsUsed,
        generatedIds,
        cachedIds: targets.filter((t) => t.cached).map((t) => t.id),
        remainingIds,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(`✗ ${err?.message || err}`);
  process.exit(1);
});
