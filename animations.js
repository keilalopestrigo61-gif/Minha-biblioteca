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
      const distance=48+(i%3)*22;
      particle.style.left=x+'px';particle.style.top=y+'px';
      particle.style.setProperty('--magic-x',Math.cos(angle)*distance+'px');
      particle.style.setProperty('--magic-y',Math.sin(angle)*distance+'px');
      particle.style.fontSize=(22+(i%3)*5)+'px';particle.style.animationDuration=(duration()+420)+'ms';
      layer.appendChild(particle);
    }
    document.body.appendChild(layer);
    window.setTimeout(()=>layer.remove(),duration()+350);
  };

  const ambientLayer=document.createElement('div');
  ambientLayer.className='magic-ambient-layer';
  ambientLayer.setAttribute('aria-hidden','true');
  document.body.appendChild(ambientLayer);
  let ambientCount=0;
  const addAmbientSparkle=()=>{
    if(!isEnabled()||document.hidden||ambientCount>=7)return;
    const sparkle=document.createElement('span');
    sparkle.className='magic-ambient-particle';
    sparkle.textContent=['✦','✧','⋆','✴'][Math.floor(Math.random()*4)];
    sparkle.style.left=(5+Math.random()*90)+'%';
    sparkle.style.setProperty('--magic-drift',(-45-Math.random()*75)+'px');
    sparkle.style.setProperty('--magic-delay',(Math.random()*.7)+'s');
    sparkle.style.fontSize=(15+Math.random()*13)+'px';
    ambientLayer.appendChild(sparkle);ambientCount++;
    sparkle.addEventListener('animationend',()=>{sparkle.remove();ambientCount=Math.max(0,ambientCount-1)},{once:true});
  };
  const ambientTimer=window.setInterval(addAmbientSparkle,1750);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)ambientLayer.replaceChildren()});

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
      burst(rect.left+rect.width*.72,rect.top+rect.height*.25,16);
    }
    const control=target.closest('.bottom-nav [data-page],#shelfCategories button,#metasCategories button,.shelf-categories button');
    if(control){
      main.classList.remove('magic-page-enter');void main.offsetWidth;main.classList.add('magic-page-enter');
      main.addEventListener('animationend',()=>main.classList.remove('magic-page-enter'),{once:true});
    }
    const action=target.closest('#progressSave,#journalSave,#bookForm button[type="submit"],.fav');
    if(action){
      action.classList.remove('magic-interaction');void action.offsetWidth;action.classList.add('magic-interaction');
      const rect=action.getBoundingClientRect();burst(rect.left+rect.width/2,rect.top+rect.height/2,18);
      action.addEventListener('animationend',()=>action.classList.remove('magic-interaction'),{once:true});
    }
  });
  document.addEventListener('submit',event=>{
    if(event.target&&event.target.id==='bookForm'){
      const status=event.target.elements.status;
      if(status&&status.value==='Lido'){
        const rect=main.getBoundingClientRect();burst(rect.left+rect.width/2,Math.max(70,rect.top+90),24);
      }
    }
  },true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&lastCover){lastCover.classList.remove('magic-cover-glow');lastCover=null}});
})();