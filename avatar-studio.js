(()=>{
'use strict';
const KEY='minha-biblioteca-avatar-studio-v1';
const D={name:'Minha personagem',skin:0,hairColor:0,head:0,hair:0,eyes:0,expression:0,top:0,bottom:0,shoes:0,accessory:0,pet:true,book:true,glasses:false};
const skins=['#f7d0b5','#f0b993','#d99570','#bd805d','#92583f','#653d32','#f4c6a4','#dba18a'];
const hairs=['#38201d','#59352d','#21191b','#9a6246','#c69a67','#8b6db0','#bd6f79','#e0b98d'];
const tops=[['Suéter preto','#28232d'],['Tricô creme','#ead9c8'],['Blusa preta','#342c35'],['Cardigã roxo','#6e4b8a'],['Camisa romântica','#e9d8d1']];
const bottoms=[['Saia xadrez','#62446f'],['Saia preta','#302a34'],['Jeans','#63799b'],['Calça escura','#30252b'],['Shorts','#43323a']];
const shoes=[['Coturnos','#211c24'],['Tênis claro','#e7ddd3'],['Tênis preto','#29252d'],['Botas marrons','#49332d'],['Mary Jane','#30232d']];
const groups=[
['head','Cabeça',['Redonda','Suave','Bochechas','Delicada','Clássica']],
['hair','Cabelos',['Ondulado longo','Liso longo','Coque com mechas','Cacheado volumoso','Ondas suaves']],
['eyes','Olhos',['Grandes','Amendoados','Brilhantes','Delineados','Sonolentos']],
['expression','Boca e expressões',['Sorriso','Doce','Confiante','Surpresa','Sério']],
['top','Roupas (parte superior)',tops.map(x=>x[0])],
['bottom','Roupas (parte inferior)',bottoms.map(x=>x[0])],
['accessory','Acessórios',['Sem acessório','Laço','Fone','Tiara','Óculos','Brincos']],
['shoes','Calçados',shoes.map(x=>x[0])]
];
let s=Object.assign({},D);
const $=q=>document.querySelector(q);
function load(){try{s=Object.assign({},D,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}}
function svg(){
let skin=skins[s.skin]||skins[0],hair=hairs[s.hairColor]||hairs[0],top=tops[s.top][1],bottom=bottoms[s.bottom][1],shoe=shoes[s.shoes][1];
let topShape=[
'M164 300Q185 274 211 274H289Q315 274 336 300L369 411H131Z',
'M158 300Q184 270 211 274H289Q316 270 342 300L375 411H125Z',
'M170 296Q190 274 215 274H285Q310 274 330 296L352 390H148Z',
'M160 300Q183 273 211 274H289Q317 273 340 300L372 411H128Z',
'M164 300Q186 276 211 274H289Q314 276 336 300L366 411H134Z'
][s.top];
let bottomShape=[
'M143 395H357L337 511Q250 539 163 511Z',
'M151 395H349L328 514H172Z',
'M166 395H239L234 530H163L153 430Z M261 395H334L347 430L337 530H266Z',
'M169 395H239L232 532H166Z M261 395H331L334 532H268Z',
'M150 395H350L340 480H160Z'
][s.bottom];
let face=['M150 115Q250 40 350 115L365 215Q355 290 250 294Q145 290 135 215Z','M151 112Q250 45 349 112L361 220Q350 285 250 288Q150 285 139 220Z','M142 145Q150 67 250 65Q350 67 358 145L350 235Q330 294 250 294Q170 294 150 235Z','M151 110Q250 53 349 110Q365 160 350 245Q326 290 250 290Q174 290 150 245Q135 160 151 110Z','M150 115Q250 42 350 115L360 220Q350 285 250 290Q150 285 140 220Z'][s.head];
let back=[
'<path d="M130 190Q85 70 165 28Q250 -12 335 28Q415 72 378 210L390 405Q360 480 315 425L300 290H190L165 430Q110 475 90 400Z"/>',
'<path d="M135 190Q105 55 180 25Q250 -5 320 25Q395 60 370 190V420H130Z"/>',
'<path d="M140 150Q130 35 230 22Q330 12 360 115L345 370H155Z"/>',
'<path d="M120 190Q80 70 170 25Q250 -15 335 25Q420 70 380 215L395 390Q370 470 325 420L300 285H190L160 425Q100 470 80 390Z"/>',
'<path d="M135 185Q100 60 180 25Q255 -5 325 30Q400 65 370 190V420H130Z"/>'][s.hair];
let front=[
'<path d="M130 170Q120 60 210 35Q285 12 340 65Q375 100 368 170Q330 125 300 110Q260 140 210 122Q170 150 130 190Z"/>',
'<path d="M135 165Q125 45 215 30Q300 10 355 90L365 165Q320 120 280 110Q225 140 180 120Z"/>',
'<path d="M150 140Q145 40 245 25Q330 20 350 115Q310 80 285 100Q250 120 225 95Q190 130 150 140Z"/>',
'<path d="M125 180Q110 65 205 30Q290 -5 355 60Q390 100 368 180Q335 130 308 115Q275 150 235 120Q185 160 125 180Z"/>',
'<path d="M135 160Q125 50 215 30Q300 10 355 90L365 165Q320 125 285 110Q245 135 205 118Q170 145 135 160Z"/>'][s.hair];
let eye=s.eyes===4?'<path d="M178 185q27-18 52 0m40 0q27-18 52 0" fill="none" stroke="#38201d" stroke-width="8" stroke-linecap="round"/>':
'<g fill="#fff8f1"><ellipse cx="205" cy="184" rx="26" ry="30"/><ellipse cx="295" cy="184" rx="26" ry="30"/></g><g fill="#38201d"><ellipse cx="207" cy="185" rx="16" ry="22"/><ellipse cx="297" cy="185" rx="16" ry="22"/></g><g fill="#fff"><circle cx="201" cy="175" r="7"/><circle cx="291" cy="175" r="7"/></g>';
let mouth=['<path d="M235 237q15 16 30 0" fill="none" stroke="#a95f63" stroke-width="5" stroke-linecap="round"/>','<path d="M238 237q12 9 24 0" fill="none" stroke="#a95f63" stroke-width="5"/>','<path d="M236 238q14-9 28 0" fill="none" stroke="#a95f63" stroke-width="5"/>','<ellipse cx="250" cy="240" rx="9" ry="12" fill="#a95f63"/>','<path d="M238 241h24" stroke="#a95f63" stroke-width="5"/>'][s.expression];
let topDetail=[
'<path d="M220 333h60v34h-60z" fill="none" stroke="#bda5c9" stroke-width="5"/><path d="M237 340l13 12 13-12" fill="none" stroke="#eadff0" stroke-width="4"/>',
'<path d="M190 305q60 35 120 0m-105 20q45 25 90 0m-85 18q40 20 80 0" fill="none" stroke="#fff0df" stroke-width="5" opacity=".75"/>',
'<path d="M185 335h130v12H185z" fill="#17131a"/><path d="M215 280l35 24 35-24" fill="none" stroke="#17131a" stroke-width="7"/>',
'<path d="M220 280l30 30 30-30m-30 30v92" fill="none" stroke="#c8a7dc" stroke-width="7"/><circle cx="250" cy="344" r="5" fill="#e7d0f0"/><circle cx="250" cy="372" r="5" fill="#e7d0f0"/>',
'<path d="M220 278l30 35 30-35m-30 35v30" fill="none" stroke="#fff0e9" stroke-width="7"/><path d="M240 310l10 12 10-12" fill="#9a6a91"/>'
][s.top];
let bottomDetail=[
'<path d="M178 410l-8 92m43-92-5 108m42-108v113m42-113 7 108m29-108 12 92M163 444h174M158 470h184" stroke="#c9a5d9" stroke-width="5" opacity=".8"/>',
'<path d="M250 405v105m-72-75h144" stroke="#5c4b60" stroke-width="4"/><path d="M210 410l-8 88m88-88 8 88" stroke="#514657" stroke-width="4"/>',
'<path d="M250 405v105m-68-65h136" stroke="#b5c5dc" stroke-width="4"/><path d="M177 415l-15 90m161-90 15 90" stroke="#9cb0cc" stroke-width="4"/>',
'<path d="M210 408v104m80-104v104M170 442h160" stroke="#51404b" stroke-width="4"/>',
'<path d="M180 410h140m-130 28h120" stroke="#a98b9c" stroke-width="4"/>'
][s.bottom];
let shoeDetail=[
'<path d="M168 545h62m44 0h62M192 520l22 14 22-14m30 0 22 14 22-14" fill="none" stroke="#bdaec5" stroke-width="5"/>',
'<path d="M166 548h65m45 0h65" stroke="#fff8f1" stroke-width="6"/><path d="M194 515l25 20m87-20-25 20" stroke="#b5a6a0" stroke-width="4"/>',
'<path d="M166 548h65m45 0h65" stroke="#88818e" stroke-width="5"/><path d="M194 515l25 20m87-20-25 20" stroke="#aaa1ad" stroke-width="4"/>',
'<path d="M168 548h62m44 0h62" stroke="#c69a7e" stroke-width="5"/><path d="M188 525h35m54 0h35" stroke="#d9b9a2" stroke-width="4"/>',
'<path d="M168 548h62m44 0h62" stroke="#bdaec5" stroke-width="5"/><circle cx="208" cy="524" r="5" fill="#d7c1e2"/><circle cx="292" cy="524" r="5" fill="#d7c1e2"/>'
][s.shoes];
let topDetail=[
'<path d="M220 333h60v34h-60z" fill="none" stroke="#bda5c9" stroke-width="5"/><path d="M237 340l13 12 13-12" fill="none" stroke="#eadff0" stroke-width="4"/>',
'<path d="M190 305q60 35 120 0m-105 20q45 25 90 0m-85 18q40 20 80 0" fill="none" stroke="#fff0df" stroke-width="5" opacity=".75"/>',
'<path d="M185 335h130v12H185z" fill="#17131a"/><path d="M215 280l35 24 35-24" fill="none" stroke="#17131a" stroke-width="7"/>',
'<path d="M220 280l30 30 30-30m-30 30v92" fill="none" stroke="#c8a7dc" stroke-width="7"/><circle cx="250" cy="344" r="5" fill="#e7d0f0"/><circle cx="250" cy="372" r="5" fill="#e7d0f0"/>',
'<path d="M220 278l30 35 30-35m-30 35v30" fill="none" stroke="#fff0e9" stroke-width="7"/><path d="M240 310l10 12 10-12" fill="#9a6a91"/>'
][s.top];
let bottomDetail=[
'<path d="M178 410l-8 92m43-92-5 108m42-108v113m42-113 7 108m29-108 12 92M163 444h174M158 470h184" stroke="#c9a5d9" stroke-width="5" opacity=".8"/>',
'<path d="M250 405v105m-72-75h144" stroke="#5c4b60" stroke-width="4"/><path d="M210 410l-8 88m88-88 8 88" stroke="#514657" stroke-width="4"/>',
'<path d="M250 405v105m-68-65h136" stroke="#b5c5dc" stroke-width="4"/><path d="M177 415l-15 90m161-90 15 90" stroke="#9cb0cc" stroke-width="4"/>',
'<path d="M210 408v104m80-104v104M170 442h160" stroke="#51404b" stroke-width="4"/>',
'<path d="M180 410h140m-130 28h120" stroke="#a98b9c" stroke-width="4"/>'
][s.bottom];
let shoeDetail=[
'<path d="M168 545h62m44 0h62M192 520l22 14 22-14m30 0 22 14 22-14" fill="none" stroke="#bdaec5" stroke-width="5"/>',
'<path d="M166 548h65m45 0h65" stroke="#fff8f1" stroke-width="6"/><path d="M194 515l25 20m87-20-25 20" stroke="#b5a6a0" stroke-width="4"/>',
'<path d="M166 548h65m45 0h65" stroke="#88818e" stroke-width="5"/><path d="M194 515l25 20m87-20-25 20" stroke="#aaa1ad" stroke-width="4"/>',
'<path d="M168 548h62m44 0h62" stroke="#c69a7e" stroke-width="5"/><path d="M188 525h35m54 0h35" stroke="#d9b9a2" stroke-width="4"/>',
'<path d="M168 548h62m44 0h62" stroke="#bdaec5" stroke-width="5"/><circle cx="208" cy="524" r="5" fill="#d7c1e2"/><circle cx="292" cy="524" r="5" fill="#d7c1e2"/>'
][s.shoes];
let acc=['','<path d="M145 102Q250 3 355 102L340 120Q250 43 160 120Z" fill="#8b5ca8" stroke="#21171b" stroke-width="7"/><path d="M250 65l20 18-20 19-20-19z" fill="#e6c8f3"/>','<path d="M125 120Q118 75 150 69L165 180Q134 180 125 155ZM375 120Q382 75 350 69L335 180Q366 180 375 155Z" fill="#34283d" stroke="#17131a" stroke-width="7"/>','<path d="M145 102Q250 10 355 102" fill="none" stroke="#8b5ca8" stroke-width="13"/>','<g fill="none" stroke="#8b79a8" stroke-width="7"><rect x="171" y="157" width="68" height="57" rx="17"/><rect x="261" y="157" width="68" height="57" rx="17"/><path d="M239 175h22"/></g>','<g fill="#e8c7d6" stroke="#30212b" stroke-width="4"><circle cx="145" cy="228" r="7"/><circle cx="355" cy="228" r="7"/></g>'][s.accessory];
let pet=s.pet?'<g transform="translate(8 375)"><path d="M28 54L20 10Q22-4 43 20Q70 2 84 19L91 62Q88 102 58 108Q24 103 28 54Z" fill="#f0e7e0" stroke="#241b21" stroke-width="8"/><path d="M23 25L21 5L42 19M80 19L93 5L91 30" fill="#30242c" stroke="#241b21" stroke-width="7"/><ellipse cx="43" cy="58" rx="7" ry="9" fill="#241b21"/><ellipse cx="72" cy="58" rx="7" ry="9" fill="#241b21"/><path d="M52 72h12l-6 8z" fill="#d78f98"/></g>':'';
let book=s.book?'<g transform="translate(320 345) rotate(-12)"><path d="M0 0H75V123H0Q-10 61 0 0Z" fill="#513467" stroke="#211821" stroke-width="7"/><path d="M8 9H67V112H8Z" fill="#9b75b8"/><path d="M17 20H58V98H17Z" fill="#6c4c89"/><path d="M25 51l13-14 13 14-13 14z" fill="#e5c7ef"/></g>':'';
let glasses=(s.glasses||s.accessory===4)?'<g fill="none" stroke="#39272f" stroke-width="7"><rect x="171" y="157" width="68" height="57" rx="17"/><rect x="261" y="157" width="68" height="57" rx="17"/><path d="M239 175h22"/></g>':'';
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 590"><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="#d2b1e9"/><stop offset="1" stop-color="#8d65ae"/></linearGradient><linearGradient id="hair" x2="1" y2="1"><stop stop-color="'+hair+'"/><stop offset="1" stop-color="#21171b"/></linearGradient></defs><rect width="500" height="590" rx="35" fill="url(#bg)"/><g fill="#fff" opacity=".7"><path d="M65 90l8 20 20 8-20 8-8 20-8-20-20-8 20-8zM420 160l6 17 17 6-17 6-6 17-6-17-17-6 17-6z"/></g><ellipse cx="250" cy="560" rx="190" ry="18" fill="#5d3c78"/><g stroke="#21171b" stroke-width="9" stroke-linejoin="round"><path fill="url(#hair)" d="'+back+'"/><path fill="'+skin+'" d="'+face+'"/><path fill="'+top+'" d="'+topShape+'"/><path fill="'+bottom+'" d="'+bottomShape+'"/></g>'+topDetail+bottomDetail+'<g>'+eye+'</g><g fill="none" stroke="#38201d" stroke-width="7" stroke-linecap="round"><path d="M178 145q27-20 52-3M270 142q27-17 52 3"/></g><path d="M245 214l5 10 5-10" fill="none" stroke="#c17c6b" stroke-width="4"/>'+mouth+'<path d="'+front+'" fill="url(#hair)" stroke="#21171b" stroke-width="8" stroke-linejoin="round"/><g fill="none" stroke="#c18a72" stroke-width="5" opacity=".7"><path d="M150 108q-20 60 1 104m20-132q-16 56 3 88m151-58q28 42 17 91M339 140q20 53 4 95"/></g>'+glasses+(s.accessory===4?'':acc)+'<g stroke="#21171b" stroke-width="8"><path d="M194 505H235L230 552Q218 568 158 558L160 543Z M265 505H306L340 543L342 558Q282 568 270 552Z" fill="'+shoe+'"/></g><path d="M178 410l-8 92m43-92-5 108m42-108v113m42-113 7 108m29-108 12 92M163 444h174M158 470h184" stroke="#c9a5d9" stroke-width="5" opacity=".8"/>'+shoeDetail+book+pet+'</svg>';
}
function preview(){let data='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg());['#avatarStudioPreview','#homeAvatarStudioImage'].forEach(q=>{let el=$(q);if(el)el.src=data});let a=$('#homeAvatarStudioName');if(a)a.textContent=s.name||'Minha personagem';let b=$('#avatarStudioNamePreview');if(b)b.textContent=s.name||'Minha personagem'}
function options(g){return '<section class="studio-group"><h3>'+g[1]+'</h3><div class="studio-options">'+g[2].map((n,i)=>'<button type="button" class="studio-choice '+(s[g[0]]===i?'selected':'')+'" data-group="'+g[0]+'" data-value="'+i+'"><i>'+((g[0]==='hair')?'<b style="background:'+hairs[i]+'"></b>':(g[0]==='top')?'<b style="background:'+tops[i][1]+'"></b>':(g[0]==='bottom')?'<b style="background:'+bottoms[i][1]+'"></b>':(g[0]==='shoes')?'<b style="background:'+shoes[i][1]+'"></b>':'✧')+'</i><span>'+n+'</span></button>').join('')+'</div></section>'}
function modal(){let m=$('#avatarStudioModal');if(m)return m;m=document.createElement('div');m.id='avatarStudioModal';m.className='avatar-studio-modal';m.innerHTML='<section class="avatar-studio-dialog" role="dialog" aria-modal="true"><header class="studio-header"><div><small>MINHA BIBLIOTECA · ESTÚDIO</small><h2>Crie sua personagem</h2><p>Escolha os detalhes e acompanhe a prévia.</p></div><button class="studio-close">×</button></header><div class="studio-layout"><div class="studio-preview-panel"><img id="avatarStudioPreview"><strong id="avatarStudioNamePreview"></strong><div class="studio-toggles"><label><input type="checkbox" data-key="pet" '+(s.pet?'checked':'')+'> Gatinho</label><label><input type="checkbox" data-key="book" '+(s.book?'checked':'')+'> Livro</label><label><input type="checkbox" data-key="glasses" '+(s.glasses?'checked':'')+'> Óculos</label></div></div><div class="studio-editor"><label class="studio-name">Nome da personagem<input data-key="name" maxlength="24"></label><section class="studio-group"><h3>Tom de pele</h3><div class="studio-swatches">'+skins.map((v,i)=>'<button class="studio-swatch '+(s.skin===i?'selected':'')+'" style="--swatch:'+v+'" data-group="skin" data-value="'+i+'"></button>').join('')+'</div></section><section class="studio-group"><h3>Cores de cabelo</h3><div class="studio-swatches">'+hairs.map((v,i)=>'<button class="studio-swatch '+(s.hairColor===i?'selected':'')+'" style="--swatch:'+v+'" data-group="hairColor" data-value="'+i+'"></button>').join('')+'</div></section>'+groups.map(options).join('')+'</div></div><footer class="studio-footer"><button class="studio-reset">Restaurar padrão</button><button class="studio-save">Salvar personagem</button></footer></section>';document.body.appendChild(m);return m}
function open(){let m=modal();m.classList.add('visible');document.body.classList.add('avatar-studio-open');m.querySelector('[data-key="name"]').value=s.name;preview()}
function close(){let m=$('#avatarStudioModal');if(m)m.classList.remove('visible');document.body.classList.remove('avatar-studio-open')}
function update(k,v){s[k]=v;preview();let m=$('#avatarStudioModal');if(m)m.querySelectorAll('[data-group="'+k+'"]').forEach(el=>el.classList.toggle('selected',Number(el.dataset.value)===Number(v)))}
function init(){load();let section=$('#homeRedesign .home-avatar-section');if(section)section.innerHTML='<button type="button" class="avatar-studio-home" id="avatarStudioOpen"><span class="avatar-studio-home-art"><img id="homeAvatarStudioImage" alt="Sua personagem"></span><span><strong id="homeAvatarStudioName"></strong><small>Seu cantinho de criação</small><em>Personalizar personagem ✦</em></span></button>';preview()}
document.addEventListener('click',e=>{if(e.target.closest('#avatarStudioOpen'))open();else if(e.target.closest('.studio-close')||e.target.id==='avatarStudioModal')close();else if(e.target.closest('.studio-save')){localStorage.setItem(KEY,JSON.stringify(s));preview();close()}else if(e.target.closest('.studio-reset')){s=Object.assign({},D);let m=$('#avatarStudioModal');m.querySelectorAll('[data-key]').forEach(el=>{if(el.type==='checkbox')el.checked=!!s[el.dataset.key];else el.value=s[el.dataset.key]||''});m.querySelector('[data-key="name"]').value=s.name;m.querySelectorAll('[data-group]').forEach(el=>el.classList.toggle('selected',Number(el.dataset.value)===Number(s[el.dataset.group])));preview()}else{let b=e.target.closest('[data-group]');if(b)update(b.dataset.group,Number(b.dataset.value))}});
document.addEventListener('change',e=>{let el=e.target.closest('#avatarStudioModal [data-key]');if(el)update(el.dataset.key,el.type==='checkbox'?el.checked:el.value)});
document.addEventListener('input',e=>{let el=e.target.closest('#avatarStudioModal input[data-key="name"]');if(el)update('name',el.value)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();