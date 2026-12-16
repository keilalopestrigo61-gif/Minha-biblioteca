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
const skin=colors.skin[state.skin]||colors.skin['pêssego'],hair=colors.hairColor[state.hairColor]||colors.hairColor.castanho,eyes=colors.eyes[state.eyes]||colors.eyes.castanhos,shirt=colors.outfitColor[state.outfitColor]||colors.outfitColor.lavanda,bg=colors.background[state.background]||colors.background.lavanda;
let back=state.hair==='curto'?'<path d="M30 95Q12 77 20 43Q25 12 64 15Q105 13 111 51Q117 80 96 96L91 57Q67 72 39 55Z"/>':state.hair==='coque'?'<circle cx="65" cy="24" r="18"/><path d="M24 92Q12 28 42 22Q69 4 94 24Q117 43 105 94L91 64Q67 80 39 63Z"/>':'<path d="M21 91Q10 25 43 17Q79 3 101 30Q117 53 105 103L91 64Q65 75 38 59Z"/>';
let front=state.hair==='liso'?'<path d="M24 56Q18 9 63 13Q106 10 105 56Q85 35 66 39Q43 40 24 56Z"/>':state.hair==='ondulado'?'<path d="M23 55Q13 26 37 16Q58 3 76 15Q102 9 108 43Q99 36 92 43Q83 29 72 38Q58 25 48 42Q36 34 23 55Z"/>':state.hair==='cacheado'||state.hair==='crespo'?'<path d="M23 57Q9 43 22 30Q15 15 35 15Q44 0 57 13Q72 1 82 16Q105 11 108 34Q119 48 103 60Q95 40 84 43Q73 28 62 43Q48 29 38 48Z"/>':'<path d="M23 58Q14 20 47 14Q84 6 104 37L98 65Q82 45 65 48Q42 43 23 58Z"/>';
let accessory='';
if(state.accessory==='óculos')accessory='<g fill="none" stroke="#4b4147" stroke-width="3"><circle cx="48" cy="55" r="11"/><circle cx="80" cy="55" r="11"/><path d="M59 55h10"/></g>';
if(state.accessory==='brincos')accessory='<g fill="#e6bd70"><circle cx="27" cy="77" r="3"/><circle cx="101" cy="77" r="3"/></g>';
if(state.accessory==='laço')accessory='<path d="M85 21Q70 8 67 22Q69 34 85 29Q101 35 104 22Q101 9 85 21Z" fill="#d88eae" stroke="#9c617d" stroke-width="1.5"/>';
if(state.accessory==='chapéu')accessory='<path d="M22 33Q27 8 65 9Q101 9 108 34Z" fill="#b48c72" stroke="#896c5b" stroke-width="2"/><path d="M18 35h99" stroke="#896c5b" stroke-width="5" stroke-linecap="round"/>';
if(state.accessory==='tiara')accessory='<path d="M28 39Q65 -2 101 39" fill="none" stroke="#d6b36b" stroke-width="5" stroke-linecap="round"/>';
let clothes=state.outfit==='vestido'?'<path d="M35 106Q65 88 95 106L111 155H19Z" fill="'+shirt+'"/>':state.outfit==='camisa'?'<path d="M36 105L48 98H82L94 105L109 153H21Z" fill="'+shirt+'"/><path d="M49 99L65 119L81 99" fill="#f4eee8" opacity=".85"/>':state.outfit==='jaqueta'?'<path d="M35 105L48 98H82L95 105L111 155H19Z" fill="'+shirt+'"/><path d="M49 100L65 151M81 100L65 151" stroke="#f1e7dd" stroke-width="3"/>':'<path d="M35 105L48 98H82L95 105L111 155H19Z" fill="'+shirt+'"/><path d="M48 99Q65 120 82 99" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="3"/>';
return '<svg class="avatar-portrait" viewBox="0 0 130 160" role="img" aria-label="Avatar ilustrado personalizado"><circle cx="65" cy="78" r="75" fill="'+bg+'"/>'+'<g fill="'+hair+'">'+back+'</g><path d="M51 83V103Q65 116 79 103V83Z" fill="'+skin+'"/><ellipse cx="65" cy="61" rx="34" ry="42" fill="'+skin+'"/><path d="M47 58q5-4 10 0M73 58q5-4 10 0" fill="none" stroke="#654b45" stroke-width="2" stroke-linecap="round"/><ellipse cx="52" cy="65" rx="3.2" ry="4" fill="'+eyes+'"/><ellipse cx="78" cy="65" rx="3.2" ry="4" fill="'+eyes+'"/><circle cx="53" cy="64" r="1" fill="#fff"/><circle cx="79" cy="64" r="1" fill="#fff"/><path d="M62 73q3 3 6 0" fill="none" stroke="#bf806e" stroke-width="1.8" stroke-linecap="round"/><path d="M56 86Q65 93 74 86" fill="none" stroke="#a85f67" stroke-width="2.3" stroke-linecap="round"/>'+'<g fill="'+hair+'">'+front+'</g>'+clothes+accessory+'</svg>';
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