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
let back='',front='';
if(state.hair==='cacheado'||state.hair==='crespo'){back='<path d="M27 111C8 91 17 66 24 57C12 34 34 13 51 24C62 2 86 5 95 22C119 8 139 31 126 51C145 70 130 92 120 99L108 74L45 75Z"/>';front='<path d="M27 62C14 45 31 29 44 35C39 14 59 9 69 26C78 6 98 15 98 32C115 19 131 37 119 52C134 60 123 73 112 72C102 55 92 49 82 54C72 40 58 47 54 57C43 48 36 57 27 62Z"/>'}
else if(state.hair==='coque'){back='<circle cx="78" cy="17" r="19"/><path d="M25 91C15 49 31 8 76 8C120 7 138 47 128 91L116 116L106 73L47 74L37 113Z"/>';front='<path d="M28 61C23 31 39 10 64 10C91 5 117 23 125 54Q111 51 102 42Q91 29 82 32Q61 52 28 61Z"/>'}
else if(state.hair==='curto'||masc){back='<path d="M25 85C16 46 31 8 76 7C119 6 137 43 128 86L116 112L106 73L47 74L37 111Z"/>';front='<path d="M29 58C30 22 48 9 77 10C101 9 120 26 124 53Q104 48 92 29Q72 48 29 58Z"/>'}
else{back='<path d="M25 91C15 49 31 8 76 8C120 7 138 47 128 91L116 116L106 73L47 74L37 113Z"/>';front='<path d="M28 61C23 31 39 10 64 10C91 5 117 23 125 54Q111 51 102 42Q91 29 82 32Q61 52 28 61Z"/>'}
let accessory='';
if(state.accessory==='óculos')accessory='<g fill="none" stroke="#55454a" stroke-width="2.7"><rect x="37" y="61" width="34" height="23" rx="10"/><rect x="83" y="61" width="34" height="23" rx="10"/><path d="M71 69Q77 65 83 69"/></g>';
if(state.accessory==='brincos')accessory='<g fill="#f3d58c"><circle cx="34" cy="99" r="4"/><circle cx="120" cy="99" r="4"/></g>';
if(state.accessory==='laço')accessory='<path d="M105 20Q83 3 83 22Q84 38 103 29Q122 42 128 25Q130 8 105 20Z" fill="#e69ab8" stroke="#a85f80" stroke-width="2"/><circle cx="105" cy="25" r="4" fill="#ffe4ed"/>';
if(state.accessory==='chapéu')accessory='<path d="M31 39Q39 5 78 7Q116 7 124 40Z" fill="#b48c72" stroke="#896c5b" stroke-width="2.5"/><path d="M22 42Q77 33 132 42" fill="none" stroke="#896c5b" stroke-width="7"/>';
if(state.accessory==='tiara')accessory='<path d="M34 53Q77 -7 120 53" fill="none" stroke="#e8c777" stroke-width="5"/><path d="M77 14L82 23L92 24L84 31L86 41L77 36L68 41L70 31L62 24L72 23Z" fill="#fff0b8"/>';
return '<svg class="avatar-portrait" viewBox="0 0 154 190" role="img" aria-label="Avatar estilo chibi 3D"><defs><radialGradient id="abg" cx="30%" cy="15%"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="'+bg+'"/></radialGradient><linearGradient id="askin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".65"/><stop offset=".35" stop-color="'+skin+'"/><stop offset="1" stop-color="#81544d" stop-opacity=".3"/></linearGradient><linearGradient id="ahair" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#fff" stop-opacity=".45"/><stop offset=".3" stop-color="'+hair+'"/><stop offset="1" stop-color="#211820"/></linearGradient><linearGradient id="acloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="'+shirt+'"/><stop offset="1" stop-color="#33283a" stop-opacity=".4"/></linearGradient><radialGradient id="aeye" cx="25%" cy="18%"><stop stop-color="#fff"/><stop offset=".23" stop-color="'+eyes+'"/><stop offset="1" stop-color="#201823"/></radialGradient><filter id="ashadow"><feGaussianBlur stdDeviation="3"/></filter></defs><circle cx="77" cy="94" r="75" fill="url(#abg)"/><ellipse cx="77" cy="180" rx="43" ry="5" fill="#332532" opacity=".22" filter="url(#ashadow)"/><path d="M14 190Q20 146 48 135Q77 121 106 135Q134 148 140 190Z" fill="url(#acloth)"/><path d="M62 112V139Q77 151 92 139V112Z" fill="url(#askin)"/><g fill="url(#ahair)" stroke="#493538" stroke-width="1.8">'+back+'</g><path d="M40 62C40 30 55 20 77 20C100 20 114 34 114 64L109 101Q105 126 77 130Q49 126 45 101Z" fill="url(#askin)" stroke="#a27469" stroke-opacity=".55"/><ellipse cx="35" cy="87" rx="7" ry="11" fill="url(#askin)"/><ellipse cx="119" cy="87" rx="7" ry="11" fill="url(#askin)"/><ellipse cx="55" cy="101" rx="10" ry="5" fill="#ed8793" opacity=".3"/><ellipse cx="99" cy="101" rx="10" ry="5" fill="#ed8793" opacity=".3"/><path d="M45 69Q57 59 70 66M84 66Q98 59 109 69" fill="none" stroke="#49343a" stroke-width="'+(masc?'3.2':'2.3')+'" stroke-linecap="round"/><ellipse cx="59" cy="83" rx="11" ry="14" fill="#fff"/><ellipse cx="95" cy="83" rx="11" ry="14" fill="#fff"/><ellipse cx="60" cy="84" rx="8.2" ry="11.3" fill="url(#aeye)"/><ellipse cx="94" cy="84" rx="8.2" ry="11.3" fill="url(#aeye)"/><circle cx="57" cy="79" r="3.5" fill="#fff"/><circle cx="91" cy="79" r="3.5" fill="#fff"/><circle cx="64" cy="89" r="1.5" fill="#fff"/><circle cx="98" cy="89" r="1.5" fill="#fff"/><path d="M77 89Q72 99 77 100M68 109Q77 116 86 109" fill="none" stroke="#a85f68" stroke-width="1.8" stroke-linecap="round"/><path d="M43 47Q49 23 76 22Q101 20 111 48" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="4"/><g fill="url(#ahair)" stroke="#493538" stroke-width="1.5">'+front+'</g><path d="M47 129L59 120H95L107 129L145 190H9Z" fill="url(#acloth)"/><path d="M58 122Q77 153 96 122" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3.5"/>'+accessory+'</svg>';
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