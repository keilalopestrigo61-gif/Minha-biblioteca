(()=>{
'use strict';
const KEY='minha-biblioteca-avatar-v1';
const defaults={name:'Meu avatar',character:'feminino',skin:'pêssego',hair:'ondulado',hairColor:'castanho',eyes:'castanhos',outfit:'suéter',outfitColor:'lavanda',accessory:'nenhum',background:'lavanda'};
const choices={
character:[['feminino','Feminino'],['masculino','Masculino'],['neutro','Neutro']],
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
const skin=colors.skin[state.skin]||colors.skin['pêssego'],hair=colors.hairColor[state.hairColor]||colors.hairColor.castanho,eyes=colors.eyes[state.eyes]||colors.eyes.castanhos,shirt=colors.outfitColor[state.outfitColor]||colors.outfitColor.lavanda,bg=colors.background[state.background]||colors.background.lavanda;
const masc=state.character==='masculino';
let hairBack='',hairFront='';
if(state.hair==='cacheado'||state.hair==='crespo'){
hairBack='<path d="M37 100C17 80 27 51 39 43C25 20 51 4 68 20C82 -1 108 3 115 22C139 8 160 29 148 50C168 71 151 99 135 108L126 75L58 78Z"/>';
hairFront='<path d="M39 62C25 43 43 23 60 33C55 12 78 8 88 29C98 8 119 18 116 39C135 22 151 42 135 58C148 70 132 84 119 78C108 60 96 60 88 70C76 55 63 63 59 76C49 66 44 69 39 62Z"/>';
}else if(state.hair==='coque'){
hairBack='<circle cx="101" cy="18" r="24"/><path d="M36 105C23 55 50 7 101 8C151 8 173 55 158 107L143 150L133 75L65 75L53 150Z"/>';
hairFront='<path d="M39 61C39 25 65 10 100 11C134 11 155 34 158 64Q130 57 117 34Q91 63 39 61Z"/>';
}else if(state.hair==='curto'||masc){
hairBack='<path d="M38 100C25 53 51 8 100 8C151 8 171 53 158 102L145 137L134 75L65 75L54 137Z"/>';
hairFront='<path d="M40 58C43 22 67 10 100 11C132 10 154 31 158 60Q129 53 117 32Q89 58 40 58Z"/>';
}else{
hairBack='<path d="M36 109C20 55 48 7 100 7C153 7 176 54 159 111L145 157L133 76L65 76L53 157Z"/>';
hairFront='<path d="M39 62C35 27 63 9 91 12C127 6 153 30 159 63Q139 63 125 47Q111 27 98 38Q73 65 39 62Z"/>';
}
let accessory='';
if(state.accessory==='óculos')accessory='<g fill="none" stroke="#57404a" stroke-width="3.2"><rect x="51" y="68" width="43" height="31" rx="14"/><rect x="106" y="68" width="43" height="31" rx="14"/><path d="M94 78Q100 74 106 78"/></g>';
if(state.accessory==='brincos')accessory='<g fill="#f6d98d" stroke="#c49b54" stroke-width="1.5"><circle cx="39" cy="109" r="5"/><circle cx="161" cy="109" r="5"/><path d="M39 114Q30 126 39 131Q48 126 39 114M161 114Q152 126 161 131Q170 126 161 114Z"/></g>';
if(state.accessory==='laço')accessory='<path d="M137 20Q111 -1 112 23Q114 44 137 32Q163 47 168 23Q169 3 137 20Z" fill="#e99fbd" stroke="#ad6987" stroke-width="2.5"/><circle cx="139" cy="27" r="5" fill="#ffeaf2"/>';
if(state.accessory==='chapéu')accessory='<path d="M45 48Q55 7 101 8Q147 8 157 48Z" fill="#b48c72" stroke="#896c5b" stroke-width="3"/><path d="M32 51Q101 39 170 51" fill="none" stroke="#896c5b" stroke-width="9" stroke-linecap="round"/>';
if(state.accessory==='tiara')accessory='<path d="M46 59Q101 -11 155 59" fill="none" stroke="#e8c777" stroke-width="6"/><path d="M101 17L107 29L120 31L110 40L112 53L101 47L90 53L92 40L82 31L95 29Z" fill="#fff0b8"/>';
let outfit='';
if(state.outfit==='vestido')outfit='<path d="M75 159Q100 148 125 159L157 221H43Z" fill="url(#cloth)"/><path d="M75 159L100 181L125 159" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>';
else if(state.outfit==='jaqueta')outfit='<path d="M72 158L85 148H115L128 158L157 218H43Z" fill="url(#cloth)"/><path d="M85 149L100 178L115 149L110 218M85 149L100 178L90 218" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3"/>';
else if(state.outfit==='camisa')outfit='<path d="M72 158L85 148H115L128 158L157 218H43Z" fill="url(#cloth)"/><path d="M85 149L100 178L115 149L110 218H90Z" fill="#fff" fill-opacity=".6"/>';
else outfit='<path d="M72 158L85 148H115L128 158L157 218H43Z" fill="url(#cloth)"/><path d="M85 152Q100 181 115 152" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="4"/>';
return '<svg class="avatar-portrait" viewBox="0 0 200 240" role="img" aria-label="Avatar chibi 3D personalizado"><defs><radialGradient id="avBg" cx="50%" cy="15%"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="'+bg+'"/></radialGradient><linearGradient id="avSkin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".86"/><stop offset=".22" stop-color="'+skin+'"/><stop offset=".68" stop-color="'+skin+'"/><stop offset="1" stop-color="#70463e" stop-opacity=".38"/></linearGradient><linearGradient id="avHair" x1=".1" y1="0" x2=".85" y2="1"><stop stop-color="#fff" stop-opacity=".78"/><stop offset=".16" stop-color="'+hair+'"/><stop offset=".48" stop-color="'+hair+'"/><stop offset="1" stop-color="#211820"/></linearGradient><linearGradient id="avCloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".78"/><stop offset=".3" stop-color="'+shirt+'"/><stop offset=".72" stop-color="'+shirt+'"/><stop offset="1" stop-color="#34283a" stop-opacity=".48"/></linearGradient><radialGradient id="avIris" cx="27%" cy="16%"><stop stop-color="#fff"/><stop offset=".12" stop-color="'+eyes+'"/><stop offset=".7" stop-color="'+eyes+'"/><stop offset="1" stop-color="#1d1520"/></radialGradient><radialGradient id="avCheek"><stop stop-color="#f18d9e" stop-opacity=".38"/><stop offset="1" stop-color="#f18d9e" stop-opacity="0"/></radialGradient><filter id="avShadow" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="4"/></filter><filter id="avSoft"><feGaussianBlur stdDeviation="1.2"/></filter></defs><ellipse cx="100" cy="229" rx="49" ry="7" fill="#30232d" opacity=".22" filter="url(#avShadow)"/><path d="M76 200L73 222Q85 230 97 223L97 198Z" fill="url(#avSkin)"/><path d="M103 198L103 223Q116 230 128 222L124 200Z" fill="url(#avSkin)"/><path d="M72 216Q58 216 58 229Q59 237 84 237Q98 236 94 226L88 216Z" fill="#f6e9e8" stroke="#c7adad" stroke-opacity=".65"/><path d="M106 226Q102 236 117 237Q142 237 143 229Q142 216 128 216Z" fill="#f6e9e8" stroke="#c7adad" stroke-opacity=".65"/><path d="M70 151Q51 150 47 171L36 195Q33 205 43 208Q53 209 57 198L76 176Z" fill="url(#avSkin)" stroke="#b78073" stroke-opacity=".5"/><path d="M130 151Q149 150 153 171L164 195Q167 205 157 208Q147 209 143 198L124 176Z" fill="url(#avSkin)" stroke="#b78073" stroke-opacity=".5"/><path d="M77 141L123 141L130 160Q100 179 70 160Z" fill="url(#avSkin)"/>'+outfit+'<path d="M53 171Q48 190 43 198M147 171Q152 190 157 198" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3"/><g fill="url(#avHair)" stroke="#493538" stroke-width="2.2" stroke-linejoin="round">'+hairBack+'</g><path d="M48 69C48 31 69 15 100 15C132 15 152 34 152 71L146 119Q140 150 100 153Q60 150 54 119Z" fill="url(#avSkin)" stroke="#b47f72" stroke-opacity=".5" stroke-width="1.5"/><ellipse cx="49" cy="103" rx="9" ry="14" fill="url(#avSkin)"/><ellipse cx="151" cy="103" rx="9" ry="14" fill="url(#avSkin)"/><ellipse cx="68" cy="119" rx="16" ry="10" fill="url(#avCheek)"/><ellipse cx="132" cy="119" rx="16" ry="10" fill="url(#avCheek)"/><path d="M61 78Q77 65 94 78M106 78Q123 65 139 78" fill="none" stroke="#49343a" stroke-width="'+(masc?'3.8':'3')+'" stroke-linecap="round"/><ellipse cx="79" cy="99" rx="15.5" ry="20" fill="#fff" stroke="#5c4141" stroke-width="1.2"/><ellipse cx="121" cy="99" rx="15.5" ry="20" fill="#fff" stroke="#5c4141" stroke-width="1.2"/><ellipse cx="80" cy="101" rx="11.8" ry="16.5" fill="url(#avIris)"/><ellipse cx="120" cy="101" rx="11.8" ry="16.5" fill="url(#avIris)"/><ellipse cx="80" cy="107" rx="6" ry="9" fill="#201822" opacity=".72"/><ellipse cx="120" cy="107" rx="6" ry="9" fill="#201822" opacity=".72"/><circle cx="75" cy="92" r="5.2" fill="#fff"/><circle cx="115" cy="92" r="5.2" fill="#fff"/><circle cx="86" cy="108" r="2.4" fill="#fff"/><circle cx="126" cy="108" r="2.4" fill="#fff"/><path d="M63 78Q77 70 92 79M108 79Q123 70 137 78" fill="none" stroke="#211820" stroke-width="2.3" stroke-linecap="round"/><path d="M100 108Q95 118 100 119" fill="none" stroke="#ad7169" stroke-width="2" stroke-linecap="round"/><path d="M89 132Q100 141 111 132" fill="none" stroke="#a65363" stroke-width="2.7" stroke-linecap="round"/><path d="M90 133Q100 137 110 133" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="1.2"/><path d="M58 48Q70 19 100 20Q130 19 142 49" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="7" stroke-linecap="round" filter="url(#avSoft)"/><g fill="url(#avHair)" stroke="#493538" stroke-width="1.8" stroke-linejoin="round">'+hairFront+'</g><path d="M58 49Q74 22 97 23" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="3.5" stroke-linecap="round"/><path d="M120 30Q138 40 143 59" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="2.5" stroke-linecap="round"/>'+accessory+'<path d="M84 153Q100 165 116 153" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><path d="M70 180Q100 190 130 180" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="2"/></svg>';
}
function field(k,label){return '<label class="avatar-field"><span>'+label+'</span><select data-avatar-field="'+k+'">'+choices[k].map(v=>'<option value="'+esc(v[0])+'" '+(state[k]===v[0]?'selected':'')+'>'+v[1]+'</option>').join('')+'</select></label>'}
function labels(){return {character:'Estilo do personagem',skin:'Tom de pele',hair:'Cabelo e penteado',hairColor:'Cor do cabelo',eyes:'Cor dos olhos',outfit:'Roupa',outfitColor:'Cor da roupa',accessory:'Acessório',background:'Fundo'}}
function scene(){return '<div class="avatar-3d-scene"><canvas class="avatar-3d-canvas" role="img" aria-label="Personagem 3D com livro e gatinho"></canvas></div>'}
function render(root){const p=root||document.getElementById('avatarPreview');if(p){if(!p.querySelector('.avatar-3d-canvas'))p.innerHTML=scene();const canvas=p.querySelector('.avatar-3d-canvas');if(canvas&&window.Avatar3D)window.Avatar3D.render(canvas,state)}}
function renderFields(){if(!modal)return;const fields=modal.querySelector('.avatar-fields');if(fields){fields.innerHTML=Object.keys(choices).map(k=>field(k,labels()[k])).join('');fields.hidden=false;fields.setAttribute('aria-hidden','false')}modal.querySelector('#avatarName').value=state.name||'';render()}
function close(){if(modal)modal.classList.remove('open');document.body.classList.remove('avatar-editor-open')}
function updateButton(){const b=document.getElementById('avatarOpen');if(b){b.innerHTML='<span class="avatar-scene-stage">'+scene()+'</span><span class="avatar-scene-caption"><strong>'+esc(state.name||'Meu avatar')+'</strong><small>Sua companhia de leitura</small></span><span class="avatar-home-action" aria-hidden="true">Personalizar ›</span>';requestAnimationFrame(()=>render(b.querySelector('.avatar-scene-stage')))}}
function open(){
if(!modal){modal=document.createElement('section');modal.className='avatar-modal';modal.id='avatarModal';modal.innerHTML='<div class="avatar-editor" role="dialog" aria-modal="true" aria-labelledby="avatarTitle"><header class="avatar-editor-head"><div><span class="eyebrow">SUA IDENTIDADE LITERÁRIA</span><h2 id="avatarTitle">Sua personagem</h2><p>A mesma personagem da referência, acompanhada do seu gatinho.</p></div><button type="button" class="avatar-close" aria-label="Fechar">×</button></header><div class="avatar-editor-body"><div class="avatar-preview-wrap"><div id="avatarPreview">'+svg()+'</div><label class="avatar-name-field"><span>Nome da personagem</span><input id="avatarName" maxlength="24" placeholder="Meu avatar"></label></div><div class="avatar-fields"></div></div><footer class="avatar-editor-actions"><button type="button" class="avatar-save">Salvar avatar</button></footer></div>';document.body.appendChild(modal);
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.avatar-close'))close();const s=e.target.closest('[data-avatar-field]');if(s){state[s.dataset.avatarField]=s.value;render()}if(e.target.closest('.avatar-reset')){state={...defaults};renderFields()}if(e.target.closest('.avatar-save')){state.name=(document.getElementById('avatarName').value||'Meu avatar').trim().slice(0,24);try{localStorage.setItem(KEY,JSON.stringify(state));updateButton();close();if(typeof window.toast==='function')window.toast('Avatar salvo!')}catch(err){alert('Não foi possível salvar o avatar neste aparelho.')}}});modal.addEventListener('input',e=>{if(e.target.id==='avatarName')state.name=e.target.value});}
renderFields();modal.classList.add('open');document.body.classList.add('avatar-editor-open');requestAnimationFrame(()=>render());
}
function init(){
 load();
 let button=document.getElementById('avatarOpen');
 const home=document.getElementById('homeRedesign');
 if(!button){
  button=document.createElement('button');
  button.type='button';button.id='avatarOpen';button.className='avatar-open avatar-home-card';
  button.setAttribute('aria-label','Personalizar avatar');
  if(home)home.insertBefore(button,home.firstChild);else document.body.appendChild(button);
 }
 button.classList.remove('avatar-open-floating');
 button.style.position='';button.style.right='';button.style.bottom='';button.style.top='';button.style.zIndex='';
 if(!button.dataset.avatarBound){button.addEventListener('click',open);button.dataset.avatarBound='1'}
 try{updateButton()}catch(error){console.warn('Prévia do avatar indisponível',error)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();