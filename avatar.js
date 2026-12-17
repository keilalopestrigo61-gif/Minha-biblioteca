(()=>{'use strict';
const KEY='minha-biblioteca-avatar-v1';
const defaults={name:'Minha personagem',skin:'#f2c6a5',hair:'#4b2b27',hairStyle:'bob',eyes:'#633b2b',outfit:'#8b5bb4',clothes:'sueter',glasses:'nenhum',accessory:'brincos'};
const palettes={
 skin:{'Claro':'#f6d7bd','Pêssego':'#f2c6a5','Moreno':'#c98e69','Retinto':'#754832'},
 hair:{'Castanho escuro':'#4b2b27','Castanho':'#75452f','Preto':'#29232b','Chocolate':'#633b32','Ruivo':'#a94f32','Loiro':'#c99a50','Rosa':'#c77d9d','Lilás':'#8c72b9'},
 eyes:{'Castanhos':'#633b2b','Mel':'#a66b32','Verdes':'#66866b','Azuis':'#6389b5','Cinza':'#7c8194','Violetas':'#8863a8'},
 outfit:{'Lilás':'#8b5bb4','Roxo':'#68408e','Rosa':'#c77d9d','Azul':'#587fa8','Verde':'#688d79','Preto':'#393342','Creme':'#d5c6ad'}
};
let state={...defaults},modal=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object')state={...defaults,...v}}catch(e){}}
function selectField(key,label,options){return '<label class="avatar-choice"><span>'+label+'</span><select data-avatar-field="'+key+'">'+options.map(o=>'<option value="'+o[0]+'" '+(state[key]===o[0]?'selected':'')+'>'+o[1]+'</option>').join('')+'</select></label>'}
function options(key){return Object.entries(palettes[key]).map(([label,value])=>[value,label])}
function renderArt(){return '<div class="avatar-3d-wrap"><canvas class="avatar-3d-canvas" role="img" aria-label="Personagem Chibi tridimensional"></canvas></div>'}
function paint(root=document){if(!window.Avatar3D)return;root.querySelectorAll('.avatar-3d-canvas').forEach(canvas=>window.Avatar3D.render(canvas,{skin:state.skin,hairColor:state.hair,outfitColor:state.outfit,eyes:state.eyes,glasses:state.glasses,accessory:state.accessory,hairStyle:state.hairStyle,clothes:state.clothes}))}
function disposeCanvases(root){if(window.Avatar3D&&window.Avatar3D.dispose)root.querySelectorAll('.avatar-3d-canvas').forEach(c=>window.Avatar3D.dispose(c))}
function updateHome(){const b=document.getElementById('avatarOpen');if(!b)return;disposeCanvases(b);b.innerHTML=renderArt()+'<span class="avatar-scene-caption"><strong>'+esc(state.name||'Minha personagem')+'</strong><small>Sua personagem literária</small></span><span class="avatar-home-action">Personalizar ✦</span>';paint(b)}
function editor(){if(modal)return;modal=document.createElement('section');modal.className='avatar-modal avatar-custom-modal';modal.id='avatarModal';modal.innerHTML='<div class="avatar-editor" role="dialog" aria-modal="true" aria-labelledby="avatarTitle"><header class="avatar-editor-head"><div><span class="eyebrow">SEU UNIVERSO LITERÁRIO</span><h2 id="avatarTitle">Personalize sua personagem</h2><p>Escolha os detalhes e acompanhe cada mudança na prévia.</p></div><button type="button" class="avatar-close" aria-label="Fechar">×</button></header><div class="avatar-custom-layout"><div class="avatar-custom-preview" id="avatarPreview">'+renderArt()+'</div><div class="avatar-custom-fields"><label class="avatar-choice avatar-name-choice"><span>Nome da personagem</span><input data-avatar-field="name" maxlength="24" value="'+esc(state.name)+'"></label>'+selectField('skin','Tom de pele',options('skin'))+selectField('hair','Cor do cabelo',options('hair'))+selectField('hairStyle','Penteado',[['bob','Chanel'],['ondas','Ondulado longo'],['curto','Curto'],['coque','Coque']])+selectField('eyes','Cor dos olhos',options('eyes'))+selectField('outfit','Cor da roupa',options('outfit'))+selectField('clothes','Estilo da roupa',[['sueter','Suéter'],['vestido','Vestido']])+selectField('glasses','Óculos',[['redondos','Redondos'],['quadrados','Quadrados'],['nenhum','Sem óculos']])+selectField('accessory','Acessório',[['brincos','Brincos'],['laço','Laço'],['nenhum','Sem acessório']])+'</div></div><footer class="avatar-editor-actions"><button type="button" class="avatar-save">Salvar personagem</button></footer></div>';document.body.appendChild(modal);paint(modal);
 modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.avatar-close'))close();if(e.target.closest('.avatar-save'))save()});
 modal.addEventListener('input',change);modal.addEventListener('change',change);
}
function change(e){const el=e.target.closest('[data-avatar-field]');if(!el)return;state[el.dataset.avatarField]=el.value;const p=document.getElementById('avatarPreview');if(p){disposeCanvases(p);p.innerHTML=renderArt();paint(p)}updateHome()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));updateHome();close();if(typeof window.toast==='function')window.toast('Personagem salva!')}catch(e){alert('Não foi possível salvar neste aparelho.')}}
function close(){if(modal)modal.classList.remove('open');document.body.classList.remove('avatar-editor-open')}
function open(){editor();modal.classList.add('open');document.body.classList.add('avatar-editor-open')}
function init(){load();let b=document.getElementById('avatarOpen');const home=document.getElementById('homeRedesign');if(!b){b=document.createElement('button');b.type='button';b.id='avatarOpen';b.className='avatar-home-card';if(home)home.insertBefore(b,home.firstChild);else return}if(home&&b.parentElement!==home)home.insertBefore(b,home.firstChild);b.classList.add('avatar-home-card');if(!b.dataset.avatarBound){b.addEventListener('click',open);b.dataset.avatarBound='1'}updateHome()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();