/* Sincroniza as ambientações decorativas com os temas literários já salvos. */
(()=>{'use strict';
const GLOBAL='minha-biblioteca-literary-theme-v1',SECTIONS='minha-biblioteca-literary-sections-v1';
const valid=new Set(['romance','fantasia','ficcao','suspense','terror','distopia','classico','minimalista']);
function refresh(){
 let global='',map={};try{global=localStorage.getItem(GLOBAL)||'';map=JSON.parse(localStorage.getItem(SECTIONS)||'{}')||{}}catch(_){}
 const root=document.documentElement,main=document.querySelector('main.main');
 if(valid.has(global)){root.dataset.literaryTheme=global}else{delete root.dataset.literaryTheme}
 if(main){const key=map[document.body.dataset.currentPage||'']||main.dataset.literaryTheme||'';if(valid.has(key))main.dataset.literaryTheme=key;else if(!valid.has(global))delete main.dataset.literaryTheme}
}
document.addEventListener('click',e=>{
 if(e.target.closest('#applyLiteraryTheme')){requestAnimationFrame(refresh);setTimeout(refresh,80)}
 if(e.target.closest('.nav button,.bottom-nav button')){setTimeout(refresh,80)}
});
document.addEventListener('change',e=>{if(e.target.matches('#literaryThemeScope,#literaryThemeSection'))setTimeout(refresh,50)});
const root=document.documentElement;new MutationObserver(()=>{const key=localStorage.getItem(GLOBAL)||'';if(valid.has(key)&&root.dataset.literaryTheme!==key)root.dataset.literaryTheme=key}).observe(root,{attributes:true,attributeFilter:['data-literary-theme']});
refresh();
})();
