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
      ['Trie','trie/simulador-trie','arvore-trie','arvore-trie'],['Radix','radix/simulador-radix','arvore-radix','arvore-radix'],['Patricia','patricia/simulador-patricia','arvore-patricia','arvore-patricia'],['Segment Tree','segment/simulador-segment','segment-tree','segment-tree'],['QuadTree e Octree','quadtree-octree/simulador-quadtree-octree','quadtree-octree','quadtree-octree']]],
    ['Indexação de dados em disco','AEDS II','simuladores-arvores/arvores-b/',[
      ['Árvore B','simulador-arvore-b','indexacao-arquivos','arvore-b'],['Árvore B+','simulador-arvore-b-plus','indexacao-arquivos','arvore-b-plus'],['Árvore B*','simulador-arvore-b-estrela','indexacao-arquivos','arvore-b-star']]]
  ];
  const $ = id => document.getElementById(id);
  const frame = $('lab-frame'), player = $('lab-player'), library = $('library');
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  let previous, selection = 0;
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
        button.append(label,title,action); button.addEventListener('click',()=>open(name,'../'+base+path+'.html',button,url));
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
