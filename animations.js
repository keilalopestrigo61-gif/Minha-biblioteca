(() => {
  'use strict';
  const root = document.documentElement;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.querySelector('main.main');
  if (!main || reducedMotion) return;
  const isEnabled = () => root.dataset.motion !== 'off';
  const intensity = () => Number(root.dataset.motionIntensity || 2);
  const duration = () => ({1:260,2:430,3:680})[intensity()] || 430;
  const selector = '.book,.group,.stat,.hero,.goal,.year-summary-item,.achievement-card,.home-achievement-item,.reading-history-milestone,.reading-emotion-summary,.purchase-page,.shelf-status-section';
  let observer;
  const reveal = element => {
    if (!isEnabled() || !(element instanceof Element) || element.dataset.magicSeen === 'true') return;
    element.dataset.magicSeen = 'true';
    element.classList.add('magic-rise');
    element.style.setProperty('--magic-duration', duration() + 'ms');
    element.addEventListener('animationend', () => element.classList.remove('magic-rise'), {once:true});
  };
  const scan = node => {
    if (!(node instanceof Element)) return;
    if (node.matches(selector)) reveal(node);
    node.querySelectorAll(selector).forEach(reveal);
  };
  scan(main);
  observer = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(scan)));
  observer.observe(main,{childList:true,subtree:true});
  const burst = (x,y,count=8) => {
    if (!isEnabled() || document.hidden) return;
    const layer=document.createElement('div');
    layer.className='magic-particle-layer';
    layer.setAttribute('aria-hidden','true');
    const theme=root.dataset.literaryTheme||(main&&main.dataset.literaryTheme)||'';const themeSymbols={romance:['❀','✿','❦','·','❀','✿','❦','·'],fantasia:['✦','✧','⋆','✴','✧','✦','⋆','✧'],ficcao:['⌬','◎','◉','·','⌬','◎','◉','·'],suspense:['◈','⌕','◆','·','◈','⌕','◆','·'],terror:['☾','✧','♜','·','☽','✧','♜','·'],distopia:['▥','⌁','▦','·','▥','⌁','▦','·'],classico:['❧','✧','❦','·','❧','✧','❦','·'],minimalista:['○','◌','·','○','◌','·']};const symbols=themeSymbols[theme]||['✦','✧','⋆','·','✧','✦','⋆','✧'];layer.dataset.theme=theme;
    for(let i=0;i<count;i++){
      const particle=document.createElement('span');
      particle.className='magic-particle';
      particle.textContent=symbols[i%symbols.length];
      const angle=(Math.PI*2*i)/count;
      const distance=34+(i%3)*17;
      particle.style.left=x+'px';particle.style.top=y+'px';
      particle.style.setProperty('--magic-x',Math.cos(angle)*distance+'px');
      particle.style.setProperty('--magic-y',Math.sin(angle)*distance+'px');
      particle.style.animationDuration=(duration()+260)+'ms';
      layer.appendChild(particle);
    }
    document.body.appendChild(layer);
    window.setTimeout(()=>layer.remove(),duration()+350);
  };
  let lastCover=null,coverTimer=null;
  document.addEventListener('click',event=>{
    const target=event.target instanceof Element?event.target:event.target.parentElement;
    if(!target||!isEnabled())return;
    const cover=target.closest('.book');
    if(cover){
      if(lastCover&&lastCover!==cover)lastCover.classList.remove('magic-cover-glow');
      cover.classList.remove('magic-cover-glow');
      void cover.offsetWidth;
      cover.classList.add('magic-cover-glow');
      lastCover=cover;
      window.clearTimeout(coverTimer);
      coverTimer=window.setTimeout(()=>{cover.classList.remove('magic-cover-glow');if(lastCover===cover)lastCover=null},duration()+500);
      const rect=cover.getBoundingClientRect();
      burst(rect.left+rect.width*.72,rect.top+rect.height*.25,10);
    }
    const control=target.closest('.bottom-nav [data-page],#shelfCategories button,#metasCategories button,.shelf-categories button');
    if(control){
      main.classList.remove('magic-page-enter');void main.offsetWidth;main.classList.add('magic-page-enter');
      main.addEventListener('animationend',()=>main.classList.remove('magic-page-enter'),{once:true});
    }
    const action=target.closest('#progressSave,#journalSave,#bookForm button[type="submit"],.fav');
    if(action){
      action.classList.remove('magic-interaction');void action.offsetWidth;action.classList.add('magic-interaction');
      const rect=action.getBoundingClientRect();burst(rect.left+rect.width/2,rect.top+rect.height/2,12);
      action.addEventListener('animationend',()=>action.classList.remove('magic-interaction'),{once:true});
    }
  });
  document.addEventListener('submit',event=>{
    if(event.target&&event.target.id==='bookForm'){
      const status=event.target.elements.status;
      if(status&&status.value==='Lido'){
        const rect=main.getBoundingClientRect();burst(rect.left+rect.width/2,Math.max(70,rect.top+90),16);
      }
    }
  },true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&lastCover){lastCover.classList.remove('magic-cover-glow');lastCover=null}});
})();