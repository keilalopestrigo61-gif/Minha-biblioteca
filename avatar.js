(()=>{'use strict';
const KEY='minha-biblioteca-avatar-v1',SRC='./avatar-chibi.webp';
let name='Meu avatar',modal=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v.name==='string')name=v.name}catch(e){}}
function art(extra=''){return '<div class="avatar-chibi-scene '+extra+'"><img class="avatar-chibi-art" src="'+SRC+'" alt="Garota leitora em estilo Chibi 3D com seu gatinho"/></div>'}
function updateButton(){const b=document.getElementById('avatarOpen');if(!b)return;b.innerHTML=art('avatar-chibi-home')+'<span class="avatar-scene-caption"><strong>'+esc(name)+'</strong><small>Sua companhia de leitura</small></span><span class="avatar-home-action">Personalizar ›</span>'}
function close(){if(modal)modal.classList.remove('open');document.body.classList.remove('avatar-editor-open')}
function open(){
 if(!modal){modal=document.createElement('section');modal.className='avatar-modal';modal.id='avatarModal';modal.innerHTML='<div class="avatar-editor" role="dialog" aria-modal="true" aria-labelledby="avatarTitle"><header class="avatar-editor-head"><div><span class="eyebrow">SUA IDENTIDADE LITERÁRIA</span><h2 id="avatarTitle">Sua personagem</h2><p>Sua personagem Chibi 3D e seu gatinho.</p></div><button type="button" class="avatar-close" aria-label="Fechar">×</button></header><div class="avatar-editor-body avatar-chibi-editor-body"><div class="avatar-preview-wrap"><div id="avatarPreview">'+art('avatar-chibi-preview')+'</div><label class="avatar-name-field"><span>Nome da personagem</span><input id="avatarName" maxlength="24" placeholder="Meu avatar"/></label></div></div><footer class="avatar-editor-actions"><button type="button" class="avatar-save">Salvar avatar</button></footer></div>';document.body.appendChild(modal);
 modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.avatar-close'))close();if(e.target.closest('.avatar-save')){name=(document.getElementById('avatarName').value||'Meu avatar').trim().slice(0,24);try{const old=JSON.parse(localStorage.getItem(KEY)||'{}');localStorage.setItem(KEY,JSON.stringify({...old,name}));updateButton();close();if(typeof window.toast==='function')window.toast('Avatar salvo!')}catch(err){alert('Não foi possível salvar o nome neste aparelho.')}}});
 }
 document.getElementById('avatarName').value=name;modal.classList.add('open');document.body.classList.add('avatar-editor-open');
}
function init(){load();let b=document.getElementById('avatarOpen');const home=document.getElementById('homeRedesign');if(!b){b=document.createElement('button');b.type='button';b.id='avatarOpen';b.className='avatar-open avatar-home-card';b.setAttribute('aria-label','Personalizar avatar');if(home)home.insertBefore(b,home.firstChild);else return}b.classList.remove('avatar-open-floating');if(!b.dataset.avatarBound){b.addEventListener('click',open);b.dataset.avatarBound='1'}updateButton()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();