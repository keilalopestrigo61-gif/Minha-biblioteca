(()=>{
'use strict';
const KEY='minha-biblioteca-avatar-v1';
const defaults={name:'Meu avatar',skin:'pêssego',hair:'ondulado',hairColor:'castanho',eyes:'castanhos',outfit:'suéter',outfitColor:'lavanda',accessory:'nenhum',background:'lavanda'};
const choices={
skin:[['claro','Claro'],['pêssego','Pêssego'],['médio','Médio'],['moreno','Moreno'],['escuro','Escuro'],['profundo','Profundo']],
hair:[['liso','Liso'],['ondulado','Ondulado'],['cacheado','Cacheado'],['crespo','Crespo'],['curto','Curto'],['coque','Coque']],
hairColor:[['preto','Preto'],['castanho','Castanho'],['chocolate','Chocolate'],['loiro','Loiro'],['ruivo','Ruivo'],['rosa','Rosa'],['azul','Azul'],['roxo','Roxo']],
eyes:[['castanhos','Castanhos'],['pretos','Pretos'],['verdes','Verdes'],['azuis','Azuis'],['mel','Mel']],
outfit:[['suéter','Suéter'],['camisa','Camisa'],['vestido','Vestido'],['jaqueta','Jaqueta'],['moletom','Moletom']],
outfitColor:[['lavanda','Lavanda'],['rosa','Rosa'],['azul','Azul'],['verde','Verde'],['amarelo','Amarelo'],['vermelho','Vermelho'],['preto','Preto'],['branco','Branco']],
accessory:[['nenhum','Nenhum'],['óculos','Óculos'],['brincos','Brincos'],['laço','Laço'],['chapéu','Chapéu'],['tiara','Tiara']],
background:[['lavanda','Lavanda'],['rosa','Rosa'],['azul','Azul'],['menta','Menta'],['noite','Noite'],['branco','Branco']]
};
const colors={skin:{claro:'#f8d9c4','pêssego':'#edbd9e','médio':'#d99a70',moreno:'#ad704f',escuro:'#805039',profundo:'#56352e'},hairColor:{preto:'#29252c',castanho:'#594034',chocolate:'#382923',loiro:'#d9b36d',ruivo:'#a94f32',rosa:'#d78cae',azul:'#627fae',roxo:'#8a70aa'},eyes:{castanhos:'#694333',pretos:'#29252c',verdes:'#66866a',azuis:'#648bb4',mel:'#a87936'},outfitColor:{lavanda:'#9a83bd',rosa:'#d68da9',azul:'#7197bd',verde:'#7e9e83',amarelo:'#d8b96d',vermelho:'#ad6670',preto:'#41414b',branco:'#e9e5e2'},background:{lavanda:'#e8def4',rosa:'#f5dfe7',azul:'#dceaf5',menta:'#dcece3',noite:'#34364d',branco:'#f2f0ed'}};
let state={...defaults},modal=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object')state={...defaults,...v}}catch(e){console.warn('Avatar salvo indisponível',e)}}
function svg(){
const skin=colors.skin[state.skin]||colors.skin['pêssego'];
const hair=colors.hairColor[state.hairColor]||colors.hairColor.castanho;
const eyes=colors.eyes[state.eyes]||colors.eyes.castanhos;
const shirt=colors.outfitColor[state.outfitColor]||colors.outfitColor.lavanda;
const bg=colors.background[state.background]||colors.background.lavanda;
const dark='#493b3c';
let hairBack='',hairFront='';
if(state.hair==='curto'){
hairBack='<path d="M30 94C18 69 20 34 43 19C60 7 91 9 111 25C132 42 132 76 119 99L108 76L45 77Z"/>';
hairFront='<path d="M31 61C28 29 47 13 73 14C99 12 119 31 119 57C108 49 100 39 91 34C77 48 57 52 31 61Z"/>';
}else if(state.hair==='coque'){
hairBack='<circle cx="78" cy="20" r="18"/><path d="M30 99C18 68 23 31 48 18C70 6 103 15 119 39C132 59 126 86 117 101L105 77L45 77Z"/>';
hairFront='<path d="M31 59C29 29 49 13 76 14C100 14 117 29 120 53C104 43 94 39 85 30C69 46 51 49 31 59Z"/>';
}else if(state.hair==='cacheado'||state.hair==='crespo'){
hairBack='<path d="M34 105C15 100 16 83 25 73C8 57 19 42 31 37C21 18 42 8 56 18C67 1 84 8 91 17C111 8 128 25 121 41C141 52 134 73 122 80C133 98 113 110 101 103L101 72L48 74Z"/>';
hairFront='<path d="M29 61C16 47 28 34 40 34C34 19 52 12 62 25C70 8 88 15 91 29C105 17 121 31 114 44C130 48 126 64 115 69C107 53 98 48 88 51C78 38 66 43 61 53C49 42 38 51 29 61Z"/>';
}else if(state.hair==='ondulado'){
hairBack='<path d="M31 103C17 80 19 45 34 25C51 5 94 8 113 27C134 49 130 82 117 104L105 75L46 77Z"/>';
hairFront='<path d="M30 61C23 37 34 16 57 14C72 6 85 17 94 18C111 18 123 37 119 58C109 48 104 42 94 44C82 28 70 42 62 39C49 35 42 48 30 61Z"/>';
}else{
hairBack='<path d="M31 103C18 73 20 38 39 21C57 5 94 8 114 29C131 49 130 82 117 103L106 76L45 77Z"/>';
hairFront='<path d="M30 61C24 34 39 14 64 14C88 7 113 23 120 49C105 44 96 37 88 33C72 48 51 49 30 61Z"/>';
}
let accessory='';
if(state.accessory==='óculos')accessory='<g fill="none" stroke="#59494b" stroke-width="2.5"><rect x="42" y="58" width="29" height="21" rx="9"/><rect x="83" y="58" width="29" height="21" rx="9"/><path d="M71 66Q77 62 83 66M42 65L34 62M112 65L120 62"/></g>';
if(state.accessory==='brincos')accessory='<g fill="#d9b875" stroke="#9d7849" stroke-width="1.3"><path d="M34 91Q27 100 34 106Q41 100 34 91ZM120 91Q113 100 120 106Q127 100 120 91Z"/></g>';
if(state.accessory==='laço')accessory='<path d="M102 24C88 7 77 14 82 29C88 38 98 33 102 29C112 39 126 33 126 22C122 12 111 15 102 24Z" fill="#d88eae" stroke="#9c617d" stroke-width="1.7"/><circle cx="103" cy="27" r="3.5" fill="#f5dce5"/>';
if(state.accessory==='chapéu')accessory='<path d="M31 39C36 12 54 5 78 7C103 8 118 20 124 40Z" fill="#b48c72" stroke="#896c5b" stroke-width="2"/><path d="M23 42Q77 34 132 42" fill="none" stroke="#896c5b" stroke-width="6" stroke-linecap="round"/>';
if(state.accessory==='tiara')accessory='<path d="M35 48Q77 -2 118 48" fill="none" stroke="#d6b36b" stroke-width="4.5" stroke-linecap="round"/><path d="M77 12L81 19L89 20L83 26L84 34L77 30L70 34L71 26L65 20L73 19Z" fill="#f2dca5"/>';
let clothes='';
if(state.outfit==='vestido')clothes='<path d="M49 128Q77 117 105 128L143 190H11Z" fill="url(#shirtShade)"/><path d="M49 128L77 151L105 128" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/>';
else if(state.outfit==='camisa')clothes='<path d="M48 127L60 119H94L106 127L141 190H13Z" fill="url(#shirtShade)"/><path d="M60 120L77 148L94 120L87 190H67Z" fill="#f6f0e9"/><path d="M77 148V190" stroke="#b7a9a0" stroke-width="1.2"/>';
else if(state.outfit==='jaqueta')clothes='<path d="M48 127L60 119H94L106 127L143 190H11Z" fill="url(#shirtShade)"/><path d="M60 120L77 150L67 190M94 120L77 150L88 190" fill="none" stroke="#f4eee8" stroke-opacity=".85" stroke-width="3"/><path d="M77 151V190" stroke="#493b3c" stroke-opacity=".25"/>';
else if(state.outfit==='moletom')clothes='<path d="M48 127L60 119H94L106 127L143 190H11Z" fill="url(#shirtShade)"/><path d="M58 122Q77 151 96 122" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4"/><path d="M68 151V163M86 151V163" stroke="#fff" stroke-opacity=".65" stroke-width="1.8"/>';
else clothes='<path d="M48 127L60 119H94L106 127L143 190H11Z" fill="url(#shirtShade)"/><path d="M58 121Q77 151 96 121" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3"/>';
return '<svg class="avatar-portrait" viewBox="0 0 154 190" role="img" aria-label="Avatar ilustrado personalizado">'+
'<defs><linearGradient id="shirtShade" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#342b3b" stop-opacity=".22"/></linearGradient><radialGradient id="portraitBg" cx="35%" cy="22%"><stop stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="'+bg+'"/></radialGradient></defs>'+
'<circle cx="77" cy="91" r="75" fill="url(#portraitBg)"/><circle cx="77" cy="91" r="69" fill="none" stroke="#fff" stroke-opacity=".55"/>'+
'<path d="M16 190C23 151 43 137 59 132L77 145L95 132C115 137 132 153 138 190Z" fill="'+shirt+'" opacity=".16"/>'+
'<g fill="'+hair+'" stroke="'+dark+'" stroke-width="2" stroke-linejoin="round">'+hairBack+'</g>'+
'<path d="M62 104V132Q77 144 92 132V104Z" fill="'+skin+'" stroke="'+dark+'" stroke-width="1.4"/>'+
'<path d="M42 57C43 33 57 25 77 25C99 25 112 39 112 61L108 91C105 116 91 128 77 128C62 128 48 115 45 91Z" fill="'+skin+'" stroke="'+dark+'" stroke-width="1.8"/>'+
'<path d="M42 81Q33 76 33 88Q34 100 46 103M112 81Q121 76 121 88Q120 100 108 103" fill="'+skin+'" stroke="'+dark+'" stroke-width="1.5"/>'+
'<path d="M51 74Q60 67 69 72M85 72Q95 67 103 74" fill="none" stroke="'+dark+'" stroke-width="2.5" stroke-linecap="round"/>'+
'<ellipse cx="60" cy="85" rx="4.1" ry="5.1" fill="'+eyes+'"/><ellipse cx="94" cy="85" rx="4.1" ry="5.1" fill="'+eyes+'"/><circle cx="61" cy="83" r="1.45" fill="#fff"/><circle cx="95" cy="83" r="1.45" fill="#fff"/>'+
'<path d="M77 87Q72 97 77 99" fill="none" stroke="#a86f65" stroke-width="1.7" stroke-linecap="round"/><path d="M68 108Q77 114 86 108" fill="none" stroke="#98575e" stroke-width="2.3" stroke-linecap="round"/>'+
'<ellipse cx="55" cy="99" rx="8" ry="4" fill="#d77f83" opacity=".22"/><ellipse cx="99" cy="99" rx="8" ry="4" fill="#d77f83" opacity=".22"/>'+
'<g fill="'+hair+'" stroke="'+dark+'" stroke-width="1.8" stroke-linejoin="round">'+hairFront+'</g>'+clothes+
'<path d="M15 190C24 151 43 139 58 135L77 151L96 135C113 139 131 153 139 190" fill="none" stroke="'+dark+'" stroke-opacity=".32" stroke-width="1.4"/>'+accessory+'</svg>';
}
function field(k,label){return '<label class="avatar-field"><span>'+label+'</span><select data-avatar-field="'+k+'">'+choices[k].map(v=>'<option value="'+esc(v[0])+'" '+(state[k]===v[0]?'selected':'')+'>'+v[1]+'</option>').join('')+'</select></label>'}
function labels(){return {skin:'Tom de pele',hair:'Cabelo e penteado',hairColor:'Cor do cabelo',eyes:'Cor dos olhos',outfit:'Roupa',outfitColor:'Cor da roupa',accessory:'Acessório',background:'Fundo'}}
function render(){const p=document.getElementById('avatarPreview');if(p)p.innerHTML=svg()}
function renderFields(){if(!modal)return;modal.querySelector('.avatar-fields').innerHTML=Object.keys(choices).map(k=>field(k,labels()[k])).join('');modal.querySelector('#avatarName').value=state.name||'';render()}
function close(){if(modal)modal.classList.remove('open');document.body.classList.remove('avatar-editor-open')}
function updateButton(){const b=document.getElementById('avatarOpen');if(b)b.innerHTML=svg()+'<span><strong>'+esc(state.name||'Meu avatar')+'</strong><small>Personalizar avatar</small></span>'}
function open(){
if(!modal){modal=document.createElement('section');modal.className='avatar-modal';modal.id='avatarModal';modal.innerHTML='<div class="avatar-editor" role="dialog" aria-modal="true" aria-labelledby="avatarTitle"><header class="avatar-editor-head"><div><span class="eyebrow">SUA IDENTIDADE LITERÁRIA</span><h2 id="avatarTitle">Crie seu avatar</h2><p>Monte um personagem com a sua personalidade.</p></div><button type="button" class="avatar-close" aria-label="Fechar">×</button></header><div class="avatar-editor-body"><div class="avatar-preview-wrap"><div id="avatarPreview">'+svg()+'</div><label class="avatar-name-field"><span>Nome do personagem</span><input id="avatarName" maxlength="24" placeholder="Meu avatar"></label></div><div class="avatar-fields"></div></div><footer class="avatar-editor-actions"><button type="button" class="avatar-reset">Recomeçar</button><button type="button" class="avatar-save">Salvar avatar</button></footer></div>';document.body.appendChild(modal);
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.avatar-close'))close();const s=e.target.closest('[data-avatar-field]');if(s){state[s.dataset.avatarField]=s.value;render()}if(e.target.closest('.avatar-reset')){state={...defaults};renderFields()}if(e.target.closest('.avatar-save')){state.name=(document.getElementById('avatarName').value||'Meu avatar').trim().slice(0,24);try{localStorage.setItem(KEY,JSON.stringify(state));updateButton();close();if(typeof window.toast==='function')window.toast('Avatar salvo!')}catch(err){alert('Não foi possível salvar o avatar neste aparelho.')}}});modal.addEventListener('input',e=>{if(e.target.id==='avatarName')state.name=e.target.value});}
renderFields();modal.classList.add('open');document.body.classList.add('avatar-editor-open');
}
function init(){
 load();
 let button=document.getElementById('avatarOpen');
 if(!button){
  button=document.createElement('button');
  button.type='button';button.id='avatarOpen';button.className='avatar-open avatar-open-floating';
  button.setAttribute('aria-label','Personalizar avatar');
  button.innerHTML='<span class="avatar-placeholder" aria-hidden="true">✿</span><span><strong>Meu avatar</strong><small>Personalizar avatar</small></span>';
  document.body.appendChild(button);
 }
 button.classList.add('avatar-open-floating');
 button.style.cssText='position:fixed!important;z-index:999!important;right:14px!important;bottom:calc(92px + env(safe-area-inset-bottom))!important;top:auto!important;display:flex!important;visibility:visible!important;opacity:1!important;max-width:220px!important;box-shadow:0 5px 18px #0005!important';
 if(!button.dataset.avatarBound){button.addEventListener('click',open);button.dataset.avatarBound='1'}
 try{updateButton()}catch(error){console.warn('Prévia do avatar indisponível',error)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();