(() => {
const KEY='minha-biblioteca-conquistas-v1';
const M=[1,5,10,25,50,100], BOOKS=[1,5,10,15,25,50,75,100,150,200,300,500,750,1000], PAGES=[100,500,1000,5000,10000,25000,50000,100000,250000,500000], STREAK=[2,7,15,30,60,100,180,365];
const G=[
['Romance','Ordem das Letras','Pacto das Letras|Laço de Palavras|Aliança Literária|Arquivo dos Sentimentos|Legado das Histórias|Ordem dos Eternos'],
['Fantasia','Ordem Arcana','Iniciado da Ordem Arcana|Aprendiz das Artes Arcanas|Portador do Grimório|Mestre das Runas|Arquimago dos Sete Reinos|Soberano da Ordem Arcana'],
['Ficção científica','Ordem das Letras','Sinal de Origem|Código Estelar|Rota Interestelar|Arquivo Cósmico|Conselho Galáctico|Legado Universal'],
['Suspense','A Arte da Investigação','O Primeiro Caso|Rastros de uma Verdade Oculta|A Revelação das Pistas|O Desvendamento do Mistério|A Desmascaração do Culpado|Mestre da Investigação'],
['Terror','O Reino dos Pesadelos','O Primeiro Pesadelo|Ecos da Escuridão|O Despertar do Medo|O Encontro com o Sobrenatural|Sobrevivente do Horror|Mestre dos Pesadelos'],
['Distopia','A Queda do Sistema','O Início da Resistência|A Descoberta da Verdade|O Despertar da Rebelião|A Queda do Sistema|A Voz dos Oprimidos|A Liberdade Reconquistada'],
['Aventura','A Grande Expedição','O Chamado da Aventura|A Partida para o Desconhecido|A Travessia dos Perigos|A Descoberta de Territórios Inexplorados|A Conquista do Tesouro Perdido|A Grande Expedição'],
['Biografia e autobiografia','Vidas que Inspiram','O Registro de uma Vida|Ecos de uma História Real|Os Capítulos de uma Trajetória|A Marca de uma Geração|O Legado de uma Existência|Uma Vida que Entrou para a História'],
['Desenvolvimento pessoal','Jornada de Evolução','O Primeiro Passo da Mudança|O Despertar do Autoconhecimento|A Descoberta do Próprio Potencial|A Superação dos Limites|A Conquista da Melhor Versão|A Plenitude da Evolução'],
['Autoajuda','O Caminho Interior','O Primeiro Ato de Coragem|A Reconquista da Confiança|O Encontro com a Própria Força|A Arte de Recomeçar|A Conquista da Serenidade|A Paz com o Próprio Caminho'],
['Ensaios e crônicas','A Arte das Palavras','O Olhar sobre o Cotidiano|A Arte da Observação|Fragmentos da Existência|Reflexões sobre o Mundo|A Palavra que Eterniza|A Crônica de uma Época'],
['Livros técnicos e acadêmicos','Mérito do Saber','O Primeiro Conhecimento|A Busca pelo Saber|A Exploração do Conhecimento|O Domínio dos Fundamentos|A Maestria do Conhecimento|A Consagração Intelectual'],
['Religioso e espiritualidade','Caminhos da Fé','O Despertar da Fé|A Busca pela Luz|O Caminho da Devoção|A Revelação do Sagrado|A Sabedoria Espiritual|A Plenitude da Fé']
].map(x=>({name:x[0],theme:x[1],honors:x[2].split('|')}));
const S=[
['monthly-3','Leitor de Maratona','Concluir 3 livros em um mesmo mês'],
['monthly-5','Fôlego Literário','Concluir 5 livros em um mesmo mês'],
['genres-5','Explorador de Gêneros','Ler livros de 5 gêneros diferentes'],
['genres-10','Espírito Versátil','Ler livros de 10 gêneros diferentes'],
['annual-goal','Meta Cumprida','Alcançar a meta anual de leitura'],
['annual-over','Além das Expectativas','Ultrapassar a meta anual de leitura'],
['new-year-reading','Primeira Leitura do Ano','Registrar atividade de leitura em 1º de janeiro'],
['year-end-finish','Última Página do Ano','Concluir um livro em 31 de dezembro']
];
const SECRET=[
['secret-worlds','Entre Mundos','Ler 5 gêneros diferentes no mesmo mês'],
['secret-saga','Lealdade à Saga','Concluir 3 livros de uma mesma série'],
['secret-night','Leitor das Madrugadas','Registrar leituras em horários diferentes do dia'],
['secret-unbroken','Nenhuma História Abandonada','Concluir 5 livros consecutivos sem abandonar nenhum']
];
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const genres=s=>String(s||'').split(/[,;|/]+/).map(x=>x.trim()).filter(Boolean);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={};try{state=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{}
let tab='geral';
const buildRows=()=>{
const done=()=>books.filter(b=>b.status==='Lido');
const dates=new Set(),times=[];
books.forEach(b=>{
 (b.progressHistory||[]).forEach(e=>{if(e.date)dates.add(e.date);if(Number(e.createdAt)>0)times.push(new Date(Number(e.createdAt)))});
 (b.readingJournal||[]).forEach(e=>{if(e.date)dates.add(e.date);if(Number(e.createdAt)>0)times.push(new Date(Number(e.createdAt)))});
});
const complete=done(), total=complete.length;
const pages=books.reduce((n,b)=>n+(b.progressHistory||[]).reduce((v,e)=>v+Math.max(0,Number(e.pagesRead)||0),0),0);
const genreCount=new Set(complete.flatMap(b=>genres(b.genre).map(norm))).size;
const year=new Date().getFullYear(),yearCount=complete.filter(b=>Number(b.yearRead)===year||String(b.finishDate||'').startsWith(String(year))).length;
const monthBooks={};const monthGenres={};const series={};
complete.forEach(b=>{const d=String(b.finishDate||'');const m=/^\d{4}-\d{2}-\d{2}$/.test(d)?d.slice(0,7):'';if(m)monthBooks[m]=(monthBooks[m]||0)+1;
 genres(b.genre).forEach(g=>{if(m){monthGenres[m]=monthGenres[m]||new Set();monthGenres[m].add(norm(g))}});
 if(b.series?.trim())series[norm(b.series)]=(series[norm(b.series)]||0)+1;
});
const streakNow=()=>{const today=new Date(),fmt=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');let cursor=dates.has(fmt(today))?fmt(today):'';if(!cursor){today.setDate(today.getDate()-1);cursor=dates.has(fmt(today))?fmt(today):''}let n=0;while(cursor&&dates.has(cursor)){n++;const d=new Date(cursor+'T12:00:00');d.setDate(d.getDate()-1);cursor=fmt(d)}return n};
const bestStreak=()=>{let best=0,n=0,prior=0;[...dates].sort().forEach(k=>{const t=new Date(k+'T12:00:00').getTime();n=prior&&t-prior===86400000?n+1:1;best=Math.max(best,n);prior=t});return best};
const rows=[];
BOOKS.concat([1500,2000,3000,5000,7500,10000]).forEach(n=>rows.push({id:'books-'+n,tab:'geral',name:n.toLocaleString('pt-BR')+' livros concluídos',desc:'Concluir '+n.toLocaleString('pt-BR')+' livros',value:total,target:n}));
PAGES.forEach(n=>rows.push({id:'pages-'+n,tab:'paginas',name:n.toLocaleString('pt-BR')+' páginas',desc:'Páginas efetivamente registradas como lidas',value:pages,target:n}));
STREAK.forEach(n=>rows.push({id:'streak-'+n,tab:'sequencias',name:n+' dias consecutivos',desc:'Registrar atividade de leitura em dias consecutivos',value:bestStreak(),target:n}));
G.forEach(g=>{const count=complete.filter(b=>genres(b.genre).some(x=>norm(x)===norm(g.name))).length;g.honors.forEach((name,i)=>rows.push({id:'genre-'+norm(g.name)+'-'+i,tab:'generos',name,desc:g.theme+' · '+M[i]+' livros concluídos',value:count,target:M[i]}))});
S.forEach((s,i)=>{let unlocked=false;const monthly=Object.values(monthBooks);if(i===0)unlocked=monthly.some(n=>n>=3);if(i===1)unlocked=monthly.some(n=>n>=5);if(i===2)unlocked=genreCount>=5;if(i===3)unlocked=genreCount>=10;if(i===4)unlocked=yearCount>=(Number(goal)||12);if(i===5)unlocked=yearCount>(Number(goal)||12);if(i===6)unlocked=dates.has(year+'-01-01');if(i===7)unlocked=complete.some(b=>String(b.finishDate||'').slice(5)==='12-31');rows.push({id:s[0],tab:'especiais',name:s[1],desc:s[2],unlocked})});
SECRET.forEach((s,i)=>{let unlocked=false;if(i===0)unlocked=Object.values(monthGenres).some(set=>set.size>=5);if(i===1)unlocked=Object.values(series).some(n=>n>=3);if(i===2){const parts=new Set(times.filter(d=>Number.isFinite(d.getTime())).map(d=>d.getHours()<6?'madrugada':d.getHours()<12?'manhã':d.getHours()<18?'tarde':'noite'));unlocked=parts.size>=2}rows.push({id:s[0],tab:'secretas',name:s[1],desc:s[2],unlocked,unavailable:i===3})});
rows.forEach(r=>{r.unlocked=r.unlocked??(r.target?Number(r.value)>=r.target:false);if(r.unlocked&&!state[r.id])state[r.id]={recognizedAt:new Date().toISOString()}});
try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}

return rows;
};
let rows=buildRows();
const tabs=[['geral','Leitura geral'],['generos','Gêneros'],['paginas','Páginas'],['sequencias','Sequências'],['especiais','Desafios especiais'],['secretas','Secretas']];
const draw=()=>{
 const host=document.getElementById('books');if(!host)return;
 const unlocked=rows.filter(r=>r.unlocked).length,shown=rows.filter(r=>r.tab===tab);
 host.className='achievement-page';
 host.innerHTML='<section class="achievement-hero"><small>CONQUISTAS LITERÁRIAS</small><h2>Sua jornada de leitura</h2><p>Cada livro concluído deixa uma marca na sua trajetória.</p><strong>'+unlocked+' / '+rows.length+'</strong><div class="achievement-track"><i style="width:'+Math.round(unlocked/rows.length*100)+'%"></i></div></section><nav class="achievement-tabs">'+tabs.map(t=>'<button type="button" data-ach-tab="'+t[0]+'" class="'+(tab===t[0]?'active':'')+'">'+t[1]+'</button>').join('')+'</nav><section class="achievement-list">'+shown.map(r=>{const secret=r.tab==='secretas'&&!r.unlocked;const pct=r.target?Math.min(100,Math.round(r.value/r.target*100)):0;return '<article class="achievement-card '+(r.unlocked?'unlocked':'locked')+'"><span class="medal">'+(r.unlocked?'✦':'◇')+'</span><div><b>'+esc(secret?'Conquista secreta':r.name)+'</b><p>'+esc(secret?'Descubra o critério para desbloqueá-la.':r.desc)+'</p>'+(r.target?'<div class="achievement-progress"><i style="width:'+pct+'%"></i></div><small>'+Number(r.value).toLocaleString('pt-BR')+' / '+r.target.toLocaleString('pt-BR')+'</small>':'')+'</div><small class="achievement-status">'+(r.unlocked?'Desbloqueada':'Bloqueada')+'</small></article>'}).join('')+'</section><p class="achievement-note">A data de reconhecimento é registrada neste aparelho quando a conquista é identificada. Ela pode ser diferente da data histórica em que a meta foi alcançada.</p>';
 host.querySelectorAll('[data-ach-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.achTab;draw()});
};
const css=document.createElement('style');
css.textContent='.achievement-page{display:block!important}.achievement-hero{padding:24px;border:1px solid var(--line);border-radius:22px;background:var(--surface);margin:8px 0 18px}.achievement-hero small{color:var(--accent);font-weight:800;letter-spacing:2px}.achievement-hero h2{font-size:26px;margin:9px 0 5px}.achievement-hero p{font-size:13px;color:var(--muted);margin:0 0 16px}.achievement-hero strong{font-size:30px}.achievement-track,.achievement-progress{height:6px;border-radius:20px;background:var(--line);overflow:hidden}.achievement-track i,.achievement-progress i{display:block;height:100%;background:var(--accent)}.achievement-tabs{display:flex;gap:7px;overflow:auto;padding:4px 0 13px}.achievement-tabs button{flex:0 0 auto;border:1px solid var(--line);border-radius:30px;background:var(--surface);color:var(--muted);padding:9px 12px;font-size:12px}.achievement-tabs button.active{background:var(--accent);color:var(--accentText,var(--surface))}.achievement-list{display:grid;gap:9px}.achievement-card{display:grid;grid-template-columns:42px minmax(0,1fr) auto;align-items:center;gap:11px;padding:13px;border:1px solid var(--line);border-radius:16px;background:var(--surface)}.achievement-card.locked{opacity:.7}.achievement-card .medal{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:color-mix(in srgb,var(--accent) 15%,var(--surface));color:var(--accent);font-size:24px}.achievement-card b{font-size:13px}.achievement-card p{font-size:11px;color:var(--muted);margin:4px 0 7px}.achievement-card small{font-size:10px;color:var(--muted)}.achievement-progress{margin-bottom:4px}.achievement-status{white-space:nowrap}.achievement-note{font-size:11px;color:var(--muted);margin:15px 2px}@media(max-width:760px){.bottom-nav{grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:2px!important;padding-left:3px!important;padding-right:3px!important}.bottom-nav .nav-label{font-size:8px!important}.achievement-card{grid-template-columns:38px minmax(0,1fr);gap:9px}.achievement-card .medal{width:36px;height:36px}.achievement-status{grid-column:2}}';
document.head.appendChild(css);
const nav=document.querySelector('.bottom-nav');
if(nav&&!nav.querySelector('[data-page="conquistas"]')){const b=document.createElement('button');b.type='button';b.dataset.page='conquistas';b.title='Conquistas';b.innerHTML='<span class="nav-icon">🏆</span><span class="nav-label">Conquistas</span>';nav.appendChild(b);b.onclick=e=>{e.preventDefault();e.stopPropagation();navigateMainMenu('conquistas')}}
const originalAppRender=window.render;
const originalNavigate=window.navigateMainMenu;
window.render=function(){originalAppRender();if(page==='conquistas'){rows=buildRows();document.getElementById('pageTitle').textContent='Conquistas';document.getElementById('toolbar').classList.add('hidden');document.getElementById('shelfTools').classList.add('hidden');document.getElementById('shelfCategories').classList.add('hidden');document.getElementById('metasCategories').classList.add('hidden');document.getElementById('addBtn').classList.add('hidden');draw()}};
window.navigateMainMenu=function(next){if(next==='conquistas'){page='conquistas';activeGroup=null;activeCollectionId=null;window.render();window.scrollTo(0,0)}else originalNavigate(next)};
window.refreshReadingAchievements=()=>{window.render()};
window.readingAchievementCatalogue=G;
window.render();
})();