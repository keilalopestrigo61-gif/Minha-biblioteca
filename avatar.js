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
const outline='#493c3c';
let back='';
if(state.hair==='curto') back='<path d="M39 94Q22 81 25 53Q23 19 57 15Q99 8 119 42Q129 68 111 101L105 74Q83 89 51 77Z"/>';
else if(state.hair==='coque') back='<circle cx="82" cy="24" r="19"/><path d="M36 103Q20 54 37 31Q55 10 84 17Q117 15 126 52Q132 77 113 107L104 76Q78 89 49 77Z"/>';
else if(state.hair==='cacheado'||state.hair==='crespo') back='<path d="M36 100Q17 92 22 71Q9 57 24 43Q16 22 40 21Q53 4 69 17Q86 1 101 19Q126 14 130 43Q145 59 126 78Q132 98 110 107L103 72Q78 91 48 75Z"/>';
else back='<path d="M35 104Q17 68 25 39Q34 9 72 13Q112 9 127 43Q137 74 115 108L105 74Q81 91 49 76Z"/>';
let fringe='';
if(state.hair==='liso') fringe='<path d="M34 58Q27 14 72 13Q118 12 119 59Q99 39 79 42Q53 42 34 58Z"/>';
else if(state.hair==='ondulado') fringe='<path d="M32 58Q22 32 43 19Q62 4 79 17Q106 8 121 39Q125 51 116 59Q104 39 94 46Q81 29 68 43Q51 30 43 52Z"/>';
else if(state.hair==='cacheado'||state.hair==='crespo') fringe='<path d="M31 60Q18 48 31 34Q23 17 44 17Q52 2 67 16Q81 2 94 18Q117 11 123 35Q135 49 117 64Q109 43 96 48Q83 30 70 46Q53 31 43 53Z"/>';
else fringe='<path d="M33 61Q26 23 56 15Q97 5 119 39L114 66Q96 47 77 49Q51 43 33 61Z"/>';
let accessory='';
if(state.accessory==='óculos') accessory='<g fill="none" stroke="#51464a" stroke-width="3.2"><rect x="43" y="58" width="27" height="19" rx="8"/><rect x="79" y="58" width="27" height="19" rx="8"/><path d="M70 66Q75 62 79 66M42 64L35 61M106 64L113 61"/></g>';
if(state.accessory==='brincos') accessory='<g fill="#d6b36b" stroke="#9d7849" stroke-width="1"><circle cx="31" cy="88" r="3.5"/><circle cx="119" cy="88" r="3.5"/></g>';
if(state.accessory==='laço') accessory='<path d="M100 24Q82 8 78 24Q79 39 99 33Q119 40 124 24Q119 9 100 24Z" fill="#d88eae" stroke="#9c617d" stroke-width="1.8"/><circle cx="101" cy="27" r="4" fill="#f3d6df"/>';
if(state.accessory==='chapéu') accessory='<path d="M29 39Q35 8 79 9Q118 10 126 40Z" fill="#b48c72" stroke="#896c5b" stroke-width="2"/><path d="M23 42Q77 35 132 42" fill="none" stroke="#896c5b" stroke-width="6" stroke-linecap="round"/>';
if(state.accessory==='tiara') accessory='<path d="M35 48Q77 -2 118 48" fill="none" stroke="#d6b36b" stroke-width="5" stroke-linecap="round"/><circle cx="77" cy="18" r="4" fill="#f4dfad"/>';
let clothes='';
if(state.outfit==='vestido') clothes='<path d="M48 126Q77 110 106 126L139 190H17Z" fill="'+shirt+'"/><path d="M48 126L77 151L106 126" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>';
else if(state.outfit==='camisa') clothes='<path d="M48 126L59 119H95L106 126L137 190H19Z" fill="'+shirt+'"/><path d="M59 120L77 146L95 120L87 190H67Z" fill="#f4eee8" opacity=".9"/><path d="M77 147V190" stroke="#b7a9a0" stroke-width="1.4"/>';
else if(state.outfit==='jaqueta') clothes='<path d="M48 126L59 119H95L106 126L139 190H15Z" fill="'+shirt+'"/><path d="M59 120L77 150L67 190M95 120L77 150L88 190" fill="none" stroke="#f4eee8" stroke-opacity=".8" stroke-width="3"/><circle cx="82" cy="162" r="2" fill="#f4eee8"/>';
else if(state.outfit==='moletom') clothes='<path d="M48 126L59 119H95L106 126L139 190H15Z" fill="'+shirt+'"/><path d="M58 122Q77 151 96 122" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4"/><path d="M69 151V164M85 151V164" stroke="#fff" stroke-opacity=".65" stroke-width="1.8"/>';
else clothes='<path d="M48 126L59 119H95L106 126L139 190H15Z" fill="'+shirt+'"/><path d="M58 121Q77 151 96 121" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3"/>';
return '<svg class="avatar-portrait" viewBox="0 0 154 190" role="img" aria-label="Avatar ilustrado personalizado">'+
'<circle cx="77" cy="89" r="75" fill="'+bg+'"/>'+
'<circle cx="77" cy="89" r="69" fill="none" stroke="#ffffff" stroke-opacity=".42" stroke-width="1.2"/>'+
'<path d="M19 190Q25 145 58 132L77 145L96 132Q130 145 135 190Z" fill="'+shirt+'" opacity=".16"/>'+
'<g fill="'+hair+'" stroke="'+outline+'" stroke-width="1.8" stroke-linejoin="round">'+back+'</g>'+
'<path d="M63 105V130Q77 143 91 130V105Z" fill="'+skin+'" stroke="'+outline+'" stroke-width="1.4"/>'+
'<path d="M43 52Q44 31 77 30Q110 31 111 57L108 91Q104 119 77 124Q50 119 46 91Z" fill="'+skin+'" stroke="'+outline+'" stroke-width="1.8" stroke-linejoin="round"/>'+
'<path d="M49 84Q42 79 39 86Q39 98 49 101M105 84Q112 79 115 86Q115 98 105 101" fill="'+skin+'" stroke="'+outline+'" stroke-width="1.5"/>'+
'<ellipse cx="61" cy="82" rx="3.7" ry="4.8" fill="'+eyes+'"/><ellipse cx="93" cy="82" rx="3.7" ry="4.8" fill="'+eyes+'"/>'+
'<circle cx="62" cy="80" r="1.2" fill="#fff"/><circle cx="94" cy="80" r="1.2" fill="#fff"/>'+
'<path d="M53 72Q60 67 67 71M87 71Q94 67 101 72" fill="none" stroke="'+outline+'" stroke-width="2.1" stroke-linecap="round"/>'+
'<path d="M77 84Q73 94 77 96" fill="none" stroke="#b77d70" stroke-width="1.7" stroke-linecap="round"/>'+
'<path d="M67 105Q77 112 87 105" fill="none" stroke="#a85f67" stroke-width="2.2" stroke-linecap="round"/>'+
'<ellipse cx="54" cy="96" rx="7" ry="3.5" fill="#d98f8e" opacity=".2"/><ellipse cx="100" cy="96" rx="7" ry="3.5" fill="#d98f8e" opacity=".2"/>'+
'<g fill="'+hair+'" stroke="'+outline+'" stroke-width="1.8" stroke-linejoin="round">'+fringe+'</g>'+
clothes+
'<path d="M15 190Q24 151 52 137L77 154L102 137Q130 151 139 190" fill="none" stroke="'+outline+'" stroke-opacity=".28" stroke-width="1.5"/>'+
accessory+
'</svg>';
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