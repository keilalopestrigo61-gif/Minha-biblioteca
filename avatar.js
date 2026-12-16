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
const masc=state.character==='masculino',neutral=state.character==='neutro';
let back='',fringe='';
if(state.hair==='cacheado'||state.hair==='crespo'){
 back='<path d="M48 101C21 91 24 63 36 52C19 28 43 9 61 23C73 -1 101 4 108 24C133 8 157 31 142 53C163 73 146 99 130 103L123 75L62 78Z"/>';
 fringe='<path d="M43 58C27 40 44 22 59 31C54 10 77 6 86 27C96 7 117 17 114 36C132 21 148 41 132 56C145 67 128 82 117 77C106 59 94 58 87 68C75 54 62 61 59 73C50 65 47 67 43 58Z"/>';
}else if(state.hair==='coque'){
 back='<circle cx="100" cy="18" r="24"/><path d="M43 107C28 57 54 10 99 10C145 10 169 56 155 109L138 139L129 75L65 77L56 139Z"/>';
 fringe='<path d="M45 61C42 25 67 12 98 13C129 13 151 34 155 65Q130 57 117 34Q91 63 45 61Z"/>';
}else if(state.hair==='curto'||masc){
 back='<path d="M43 102C28 58 51 11 99 10C146 10 169 53 157 103L143 133L132 76L65 77L55 133Z"/>';
 fringe='<path d="M44 58C47 23 67 12 99 13C128 12 150 32 155 59Q127 51 117 32Q90 57 44 58Z"/>';
}else{
 back='<path d="M42 112C23 58 48 9 99 9C150 8 173 56 157 112L145 151L132 76L65 77L54 151Z"/>';
 fringe='<path d="M43 61C39 28 65 10 91 13C124 7 151 29 157 62Q138 61 125 47Q111 27 98 37Q75 63 43 61Z"/>';
}
let accessory='';
if(state.accessory==='óculos')accessory='<g fill="none" stroke="#59434a" stroke-width="3"><rect x="54" y="66" width="39" height="29" rx="12"/><rect x="107" y="66" width="39" height="29" rx="12"/><path d="M93 76Q100 71 107 76"/></g>';
if(state.accessory==='brincos')accessory='<g fill="#f5d58a" stroke="#b58c4e" stroke-width="1.5"><circle cx="43" cy="105" r="5"/><circle cx="157" cy="105" r="5"/><path d="M43 110Q35 121 43 125Q51 121 43 110M157 110Q149 121 157 125Q165 121 157 110Z"/></g>';
if(state.accessory==='laço')accessory='<path d="M137 19Q113 -1 113 22Q114 43 137 31Q160 46 166 23Q168 4 137 19Z" fill="#e69ab8" stroke="#a85f80" stroke-width="2.5"/><circle cx="138" cy="27" r="5" fill="#ffe4ed"/>';
if(state.accessory==='chapéu')accessory='<path d="M47 48Q56 8 100 8Q144 8 153 48Z" fill="#b48c72" stroke="#896c5b" stroke-width="3"/><path d="M35 51Q100 39 165 51" fill="none" stroke="#896c5b" stroke-width="9" stroke-linecap="round"/>';
if(state.accessory==='tiara')accessory='<path d="M47 59Q100 -10 153 59" fill="none" stroke="#e8c777" stroke-width="6" stroke-linecap="round"/><path d="M100 17L106 29L119 31L109 40L111 53L100 47L89 53L91 40L81 31L94 29Z" fill="#fff0b8"/>';
let clothes='';
if(state.outfit==='vestido')clothes='<path d="M73 157Q100 146 127 157L158 218H42Z" fill="url(#cloth)"/><path d="M73 157L100 178L127 157" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>';
else if(state.outfit==='jaqueta')clothes='<path d="M72 157L84 148H116L128 157L157 215H43Z" fill="url(#cloth)"/><path d="M84 149L100 177L116 149L110 215M84 149L100 177L90 215" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3"/>';
else if(state.outfit==='camisa')clothes='<path d="M72 157L84 148H116L128 157L157 215H43Z" fill="url(#cloth)"/><path d="M84 149L100 177L116 149L110 215H90Z" fill="#fff" fill-opacity=".65"/>';
else clothes='<path d="M72 157L84 148H116L128 157L157 215H43Z" fill="url(#cloth)"/><path d="M84 151Q100 180 116 151" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="4"/>';
return '<svg class="avatar-portrait" viewBox="0 0 200 240" role="img" aria-label="Personagem chibi personalizado"><defs><radialGradient id="bg3" cx="30%" cy="15%"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="'+bg+'"/></radialGradient><linearGradient id="skin3" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".8"/><stop offset=".28" stop-color="'+skin+'"/><stop offset=".72" stop-color="'+skin+'"/><stop offset="1" stop-color="#70463e" stop-opacity=".32"/></linearGradient><linearGradient id="hair3" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#fff" stop-opacity=".62"/><stop offset=".22" stop-color="'+hair+'"/><stop offset=".62" stop-color="'+hair+'"/><stop offset="1" stop-color="#211820"/></linearGradient><linearGradient id="cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".65"/><stop offset=".38" stop-color="'+shirt+'"/><stop offset="1" stop-color="#33283a" stop-opacity=".42"/></linearGradient><radialGradient id="eye3" cx="28%" cy="17%"><stop stop-color="#fff"/><stop offset=".18" stop-color="'+eyes+'"/><stop offset="1" stop-color="#211823"/></radialGradient><filter id="shadow3" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="4"/></filter></defs><ellipse cx="100" cy="228" rx="55" ry="8" fill="#30232d" opacity=".22" filter="url(#shadow3)"/><path d="M73 202L70 224Q83 232 96 224L96 199Z" fill="url(#skin3)"/><path d="M105 199L104 224Q117 232 130 224L127 202Z" fill="url(#skin3)"/><path d="M70 218Q60 218 57 229Q58 237 83 237Q95 236 94 229L88 219Z" fill="#f4e9e7" stroke="#bda9a8" stroke-opacity=".5"/><path d="M106 219Q100 229 107 235Q130 240 143 231Q142 220 129 218Z" fill="#f4e9e7" stroke="#bda9a8" stroke-opacity=".5"/><path d="M67 148Q51 150 46 170L34 194Q32 204 42 207Q51 209 55 198L73 174Z" fill="url(#skin3)" stroke="#a27469" stroke-opacity=".3"/><path d="M133 148Q149 150 154 170L166 194Q168 204 158 207Q149 209 145 198L127 174Z" fill="url(#skin3)" stroke="#a27469" stroke-opacity=".3"/><path d="M72 157L84 148H116L128 157L157 215H43Z" fill="url(#cloth)" opacity=".01"/>'+clothes+'<path d="M43 169Q36 190 42 203" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3"/><path d="M157 169Q164 190 158 203" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3"/><g fill="url(#hair3)" stroke="#493538" stroke-width="2">'+back+'</g><path d="M48 68C48 28 69 15 100 15C132 15 152 36 152 72L145 119Q139 148 100 151Q61 148 55 119Z" fill="url(#skin3)" stroke="#a27469" stroke-opacity=".48" stroke-width="1.5"/><ellipse cx="48" cy="99" rx="10" ry="15" fill="url(#skin3)"/><ellipse cx="152" cy="99" rx="10" ry="15" fill="url(#skin3)"/><ellipse cx="69" cy="118" rx="13" ry="7" fill="#ef899b" opacity=".28"/><ellipse cx="131" cy="118" rx="13" ry="7" fill="#ef899b" opacity=".28"/><path d="M63 79Q77 66 91 77M109 77Q123 66 137 79" fill="none" stroke="#49343a" stroke-width="'+(masc?'3.8':'2.8')+'" stroke-linecap="round"/><ellipse cx="79" cy="98" rx="14" ry="18" fill="#fff"/><ellipse cx="121" cy="98" rx="14" ry="18" fill="#fff"/><ellipse cx="80" cy="99" rx="10.5" ry="14.5" fill="url(#eye3)"/><ellipse cx="120" cy="99" rx="10.5" ry="14.5" fill="url(#eye3)"/><circle cx="76" cy="92" r="4.5" fill="#fff"/><circle cx="116" cy="92" r="4.5" fill="#fff"/><circle cx="86" cy="106" r="2" fill="#fff" opacity=".85"/><circle cx="126" cy="106" r="2" fill="#fff" opacity=".85"/><path d="M100 105Q94 116 100 117" fill="none" stroke="#b77b70" stroke-width="2" stroke-linecap="round"/><path d="M88 130Q100 140 112 130" fill="none" stroke="#a65363" stroke-width="2.8" stroke-linecap="round"/><path d="M57 53Q67 20 100 20Q133 20 144 53" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/><g fill="url(#hair3)" stroke="#493538" stroke-width="1.8">'+fringe+'</g>'+accessory+'<path d="M78 157Q100 169 122 157" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/></svg>';
}
function field(k,label){return '<label class="avatar-field"><span>'+label+'</span><select data-avatar-field="'+k+'">'+choices[k].map(v=>'<option value="'+esc(v[0])+'" '+(state[k]===v[0]?'selected':'')+'>'+v[1]+'</option>').join('')+'</select></label>'}
function labels(){return {character:'Estilo do personagem',skin:'Tom de pele',hair:'Cabelo e penteado',hairColor:'Cor do cabelo',eyes:'Cor dos olhos',outfit:'Roupa',outfitColor:'Cor da roupa',accessory:'Acessório',background:'Fundo'}}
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