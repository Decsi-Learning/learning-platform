(() => {
  const groups = [
    ['Recursividade','AEDS I','simuladores-recursividade/',[
      ['Fatorial','simulador-fatorial','recursividade','fundamentos-recursividade'],['Recursão aninhada','simulador-recursao-aninhada','recursividade','recursao-aninhada'],['Recursão de cauda','simulador-recursao-cauda','recursividade','recursao-cauda'],['Fibonacci','simulador-fibonacci','recursividade','recursao-excessiva'],['Recursão indireta','simulador-recursao-indireta','recursividade','recursao-indireta'],['Backtracking','simulador-backtracking','recursividade','backtracking']]],
    ['Análise de complexidade','AEDS I','simuladores-complexidade/',[
      ['Fundamentos','simulador-fundamentos','analise-de-complexidade','fundamentos-analise-complexidade'],['Tempo e espaço','simulador-tempo-espaco','analise-de-complexidade','medidas-tempo-espaco'],['Análise assintótica','simulador-assintotica','analise-de-complexidade','analise-assintotica'],['Hierarquia de funções','simulador-hierarquia','analise-de-complexidade','hierarquia-funcoes-classes']]],
    ['Tipos abstratos de dados','AEDS I','simuladores-tads/',[
      ['Pilha, fila, lista e conjunto','simulador-estruturas','tipos-abstratos-de-dados','tads-pilha-fila-lista-conjunto'],['Implementação e complexidade','simulador-custos','tipos-abstratos-de-dados','implementacao-e-complexidade-tads']]],
    ['Estruturas de árvores','AEDS I','simuladores-arvores/',[
      ['Árvore binária de busca (ABB)','abb/simulador-abb','estruturas-dados-hierarquicas','arvores-binarias'],['Árvore rubro-negra','arvore-vermelho-preto/simulador-rubro-negra','estruturas-dados-hierarquicas','arvores-vermelho-preto'],['Heap binário','heap/simulador-heap','estruturas-dados-hierarquicas','heaps'],['Árvore AVL','avl/simulador-avl','estruturas-dados-hierarquicas','arvores-avl']]],
    ['Árvores avançadas','AEDS II','simuladores-arvores/',[
      ['Trie','trie/simulador-trie','arvores-avancadas','arvore-trie'],['Radix','radix/simulador-radix','arvores-avancadas','arvore-radix'],['Patricia','patricia/simulador-patricia','arvores-avancadas','arvore-patricia'],['Segment Tree','segment/simulador-segment','arvores-avancadas','segment-tree'],['QuadTree e Octree','quadtree-octree/simulador-quadtree-octree','arvores-avancadas','quadtree-octree']]],
    ['Indexação de dados em disco','AEDS II','simuladores-arvores/arvores-b/',[
      ['Árvore B','simulador-arvore-b','indexacao-arquivos','arvore-b'],['Árvore B+','simulador-arvore-b-plus','indexacao-arquivos','arvore-b-plus'],['Árvore B*','simulador-arvore-b-estrela','indexacao-arquivos','arvore-b-star']]]
  ];
  const $ = id => document.getElementById(id);
  const frame = $('lab-frame'), player = $('lab-player'), library = $('library');
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  let previous, selection = 0;
  function illustration(path, category){
    const key=path.split('/').pop().replace('simulador-','');
    const palette=['#147d78','#528bc4','#9673bd','#d59b43','#d65b60'];
    let c=palette[0], art='';
    const line=(x,y,X,Y)=>`<path d="M${x} ${y} L${X} ${Y}" stroke="${c}" stroke-width="2.5" opacity=".65" fill="none"/>`;
    const node=(x,y,color=c)=>`<circle cx="${x}" cy="${y}" r="12" fill="${color}"/><circle cx="${x-4}" cy="${y-3}" r="1.5" fill="white"/><circle cx="${x+4}" cy="${y-3}" r="1.5" fill="white"/><path d="M${x-4} ${y+3} q4 5 8 0" stroke="white" stroke-width="1.5" fill="none"/>`;
    const rect=(x,y,w,h,color=c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${color}"/>`;
    const txt=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="white" font-size="11" font-weight="600">${t}</text>`;
    if(category==='Recursividade'){
      c=palette[2];
      if(key==='fibonacci'){art=line(70,20,38,48)+line(70,20,102,48)+line(38,48,20,76)+line(38,48,56,76)+node(70,20)+node(38,48)+node(102,48)+node(20,76)+node(56,76);}
      else if(key==='backtracking'){for(let i=0;i<9;i++)art+=rect(35+i%3*24,10+Math.floor(i/3)*24,20,20,[0,3,4,5,8].includes(i)?c:'#a0a8b5');art+='<path d="M45 20 V44 H93 V68" stroke="white" stroke-width="3" fill="none"/>';}
      else if(key==='recursao-indireta'){art=rect(20,27,40,35)+rect(80,27,40,35,palette[1])+txt(40,49,'A')+txt(100,49,'B')+`<path d="M40 20 Q70 0 100 20 l-8 -1 M100 70 Q70 90 40 70 l8 1" stroke="${c}" stroke-width="3" fill="none"/>`;}
      else {const labels=key==='fatorial'?['4!','3!','2!']:key==='recursao-cauda'?['f(4,1)','f(3,4)','f(2,12)']:['f(f(x))','f(x)','x']; for(let i=0;i<3;i++)art+=rect(27+i*13,9+i*23,66,25)+txt(60+i*13,25+i*23,labels[i]);}
    } else if(category==='Análise de complexidade'){
      c=palette[3];art='<path d="M22 12 V78 H122" stroke="currentColor" opacity=".5" stroke-width="2" fill="none"/>';
      if(key==='simulador-tempo-espaco'||key==='tempo-espaco'){art+=rect(36,35,25,43)+rect(77,16,25,62,palette[1]);}
      else if(key==='fundamentos'){[16,30,45,60].forEach((h,i)=>art+=rect(32+i*21,78-h,14,h));}
      else {art+=`<path d="M22 78 Q85 75 115 12" stroke="${palette[4]}" stroke-width="3" fill="none"/><path d="M22 78 L115 35" stroke="${c}" stroke-width="3" fill="none"/><path d="M22 78 Q40 48 115 48" stroke="${palette[0]}" stroke-width="3" fill="none"/>`;if(key==='hierarquia')art+=`<path d="M22 65 H115" stroke="${palette[1]}" stroke-width="3"/>`;}
    } else if(category==='Tipos abstratos de dados'){
      c=palette[1];for(let i=0;i<3;i++)art+=rect(20,14+i*23,42,19)+txt(41,27+i*23,`${i+1}`);for(let i=0;i<3;i++)art+=rect(70+i*18,40,15,23,key==='custos'?palette[3]:palette[0]);
    } else if(key==='quadtree-octree'){
      art='<rect x="12" y="15" width="58" height="58" rx="4" fill="none" stroke="#147d78" stroke-width="3"/><path d="M41 15 V73 M12 44 H70 M41 29 H70 M55 15 V44" stroke="#147d78" stroke-width="2"/><path d="M85 30 L105 18 L125 30 V59 L105 72 L85 59 Z M85 30 L105 42 L125 30 M105 42 V72" fill="none" stroke="#528bc4" stroke-width="2.5"/>';
    } else if(key.startsWith('arvore-b')){
      c=palette[0];art=line(70,26,30,65)+line(70,26,70,65)+line(70,26,110,65)+rect(43,12,54,24)+txt(70,28,key==='arvore-b-estrela'?'B*':key==='arvore-b-plus'?'B+':'B');[30,70,110].forEach(x=>art+=rect(x-16,55,32,20));if(key==='arvore-b-plus')art+=line(46,65,54,65)+line(86,65,94,65);
    } else {
      c=key==='avl'?palette[1]:['trie','radix','patricia'].includes(key)?palette[2]:key==='heap'?palette[3]:palette[0];
      art=line(70,23,37,62)+line(70,23,103,62);
      if(['trie','radix','patricia','segment'].includes(key)){art+=rect(53,10,34,24)+rect(20,50,34,24)+rect(86,50,34,24)+txt(70,26,key==='segment'?'Σ':'•')+txt(37,66,key==='segment'?'8':key==='radix'?'ca':key==='patricia'?'01':'a')+txt(103,66,key==='segment'?'5':key==='radix'?'bo':key==='patricia'?'10':'b');}
      else {art+=node(70,23,key==='rubro-negra'?'#303840':c)+node(37,62,key==='rubro-negra'?palette[4]:c)+node(103,62,key==='rubro-negra'?palette[4]:c);if(key==='avl')art+=`<path d="M96 12 Q120 15 119 40 l-7 -7 M119 40 l7 -7" stroke="${c}" stroke-width="2.5" fill="none"/>`;if(key==='heap')art+=line(37,62,16,82)+node(16,82);}
    }
    const el=document.createElement('div');el.className='lab-illustration';el.style.setProperty('--illustration-color',c);el.setAttribute('aria-hidden','true');el.innerHTML=`<svg viewBox="0 0 140 96" focusable="false">${art}</svg>`;return el;
  }
  function render(){
    const query = normalize($('lab-search').value.trim()), course = $('lab-course').value;
    const catalog = $('lab-catalog'); catalog.replaceChildren(); let count=0;
    for(const [category,discipline,base,items] of groups){
      if(course && course!==discipline) continue;
      const matches=items.filter(([name])=>normalize(`${name} ${category} ${discipline}`).includes(query));
      if(!matches.length) continue;
      const section=document.createElement('section'); section.className='lab-group';
      const heading=document.createElement('h2'); heading.textContent=`${category} · ${discipline}`; section.append(heading);
      const grid=document.createElement('div'); grid.className='lab-grid'; section.append(grid);
      for(const [name,path,topic,page] of matches){
        const url = "../topico.html?" + new URLSearchParams({trilha:discipline === "AEDS I" ? "aeds-i" : "aeds-ii",id:topic,pagina:page});
        const button=document.createElement('button'); button.type='button'; button.className='lab-card';
        const title=document.createElement('strong'); title.textContent=name;
        const label=document.createElement('small'); label.textContent=discipline;
        const action=document.createElement('span'); action.textContent='Explorar simulador →';
        button.append(illustration(path,category),label,title,action); button.addEventListener('click',()=>open(name,'../'+base+path+'.html',button,url));
        grid.append(button); count++;
      } catalog.append(section);
    } $('lab-count').textContent=count?`${count} simuladores encontrados`:'Nenhum simulador encontrado.';
  }
  function syncTheme(){try{const root=frame.contentDocument?.documentElement;if(root){root.dataset.theme=document.documentElement.dataset.theme;root.style.colorScheme=root.dataset.theme;}}catch{}}
  async function open(name,path,button,url){
    $('lab-theory').href=url;
    const token=++selection; previous=button; library.hidden=true; player.hidden=false; frame.hidden=true;
    $('lab-title').textContent=name; $('lab-error').hidden=false; $('lab-error').textContent='Carregando simulador…'; $('lab-back').focus();
    try{const response=await fetch(path,{cache:'no-cache'});if(!response.ok)throw Error('missing');const html=await response.text();if(!/<html[\s>]/i.test(html))throw Error('invalid');if(token!==selection)return;frame.hidden=false;
      frame.onload=()=>{if(token!==selection)return;syncTheme();try{if(!frame.contentDocument?.body?.children.length)throw Error('empty');$('lab-error').hidden=true;frame.contentWindow.dispatchEvent(new Event('resize'));}catch{$('lab-error').hidden=false;$('lab-error').textContent='Não foi possível exibir o simulador. Abra o arquivo diretamente para verificar.';}};
      frame.src=new URL(path,document.baseURI).href;}
    catch{if(token===selection)$('lab-error').textContent='Este simulador ainda não está disponível nesta versão da plataforma.';}
  }
  $('lab-back').addEventListener('click',()=>{selection++;frame.onload=null;if(document.fullscreenElement===player)document.exitFullscreen();frame.removeAttribute('src');frame.hidden=true;player.hidden=true;library.hidden=false;previous?.focus();});
  $('lab-expand').addEventListener('click',async()=>{try{if(document.fullscreenElement===player)await document.exitFullscreen();else await player.requestFullscreen();}catch{$('lab-error').hidden=false;$('lab-error').textContent='O navegador não permitiu o modo expandido.';}});
  document.addEventListener('fullscreenchange',()=>{$('lab-expand').textContent=document.fullscreenElement===player?'Sair da tela cheia':'Expandir';});
  frame.addEventListener('load',syncTheme);new MutationObserver(syncTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  $('lab-search').addEventListener('input',render);$('lab-course').addEventListener('change',render);render();
})();
