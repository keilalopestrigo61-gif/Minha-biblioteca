(()=>{
'use strict';
const KEY='minha-biblioteca-avatar-v1';
const ART='./avatar-library-hero.webp';
let state={name:'Meu avatar'},modal=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function load(){
 try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object')state={...v,name:typeof v.name==='string'?v.name:'Meu avatar'}}catch(e){console.warn('Avatar salvo indisponível',e)}
}
function art(className){
 return '<img class="'+className+'" src="'+ART+'" alt="Personagem ilustrada de cabelo castanho lendo ao lado de um gatinho em uma biblioteca mágica">';
}
function updateButton(){
 const b=document.getElementById('avatarOpen');if(!b)return;
 b.innerHTML=art('avatar-scene-image')+'<span class="avatar-scene-caption"><strong>'+esc(state.name||'Meu avatar')+'</strong><small>Sua personagem e seu companheiro de leitura</small></span><span class="avatar-home-action">Personalizar ›</span>';
 b.setAttribute('aria-label','Personalizar personagem e gatinho');
 b.style.setProperty('display','block','important');
 b.style.setProperty('visibility','visible','important');
}
function renderEditor(){
 if(!modal)return;
 const p=modal.querySelector('#avatarPreview');
 if(p)p.innerHTML=art('avatar-editor-art');
 const n=modal.querySelector('#avatarName');if(n)n.value=state.name||'Meu avatar';
}
function close(){if(modal)modal.classList.remove('open');document.body.classList.remove('avatar-editor-open')}
function open(){
 if(!modal){
  modal=document.createElement('section');modal.className='avatar-modal';modal.id='avatarModal';
  modal.innerHTML='<div class="avatar-editor" role="dialog" aria-modal="true" aria-labelledby="avatarTitle"><header class="avatar-editor-head"><div><span class="eyebrow">SUA IDENTIDADE LITERÁRIA</span><h2 id="avatarTitle">Seu avatar</h2><p>A personagem da sua biblioteca, acompanhada do seu gatinho.</p></div><button type="button" class="avatar-close" aria-label="Fechar">×</button></header><div class="avatar-editor-body avatar-reference-body"><div class="avatar-reference-preview"><div id="avatarPreview"></div><label class="avatar-name-field"><span>Nome da personagem</span><input id="avatarName" maxlength="24" placeholder="Meu avatar"></label></div></div><footer class="avatar-editor-actions"><button type="button" class="avatar-save">Salvar</button></footer></div>';
  document.body.appendChild(modal);
  modal.addEventListener('click',e=>{
   if(e.target===modal||e.target.closest('.avatar-close'))close();
   if(e.target.closest('.avatar-save')){
    state.name=(modal.querySelector('#avatarName').value||'Meu avatar').trim().slice(0,24);
    try{const old=JSON.parse(localStorage.getItem(KEY)||'{}');localStorage.setItem(KEY,JSON.stringify({...old,name:state.name}));updateButton();close();if(typeof window.toast==='function')window.toast('Avatar salvo!')}catch(err){alert('Não foi possível salvar o avatar neste aparelho.')}
   }
  });
  modal.addEventListener('input',e=>{if(e.target.id==='avatarName')state.name=e.target.value});
 }
 renderEditor();modal.classList.add('open');document.body.classList.add('avatar-editor-open');
}
function init(){
 load();
 const home=document.getElementById('homeRedesign');
 let button=document.getElementById('avatarOpen');
 if(!button){button=document.createElement('button');button.type='button';button.id='avatarOpen';button.className='avatar-open avatar-home-card';}
 button.classList.add('avatar-home-card');
 if(home&&home.firstElementChild!==button)home.insertBefore(button,home.firstElementChild);
 if(!button.dataset.avatarBound){button.addEventListener('click',open);button.dataset.avatarBound='1'}
 updateButton();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();