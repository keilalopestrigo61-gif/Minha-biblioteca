(()=>{'use strict';
const T=window.THREE;if(!T)return;
const material=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function render(canvas,s={}){
 if(!canvas||canvas.dataset.ready==='1')return;
 canvas.dataset.ready='1';
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
 renderer.setSize(canvas.clientWidth||260,canvas.clientHeight||300,false);
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(27,1,.1,80);
 camera.position.set(0,.45,9.1);camera.lookAt(0,.38,0);
 scene.add(new T.HemisphereLight(0xfff3ec,0x76627b,2.0));
 const key=new T.DirectionalLight(0xffe4d2,3.4);key.position.set(-3,5,6);scene.add(key);
 const fill=new T.DirectionalLight(0xdce8ff,1.25);fill.position.set(4,1,4);scene.add(fill);
 const rim=new T.DirectionalLight(0xffc7dc,2.1);rim.position.set(1,4,-4);scene.add(rim);
 const character=new T.Group();scene.add(character);
 const skin=material(s.skin||'#f2c6a5',.82),hair=material(s.hairColor||'#30211f',.48),cloth=material(s.outfitColor||'#34466f',.7),pantsMat=material('#34343a',.88),clothLight=material('#ffffff',.8),eyeWhite=material('#fffaf6',.18),iris=material(s.eyes||'#38251f',.2),pupil=material('#171316',.16),shine=new T.MeshBasicMaterial({color:'#ffffff'}),blush=material('#e98f9c',.9),gold=material('#d6b36d',.3,.45),sole=material('#403747',.85),mouth=material('#a85d67',.65);
 const sphere=(parent,x,y,z,sx,sy,sz,mat,seg=40)=>{const o=new T.Mesh(new T.SphereGeometry(1,seg,32),mat);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o};
 const curve=(parent,points,r,mat)=>{const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const o=new T.Mesh(new T.TubeGeometry(path,40,r,12,false),mat);o.castShadow=true;parent.add(o);return o};
 const capsule=(parent,a,b,r,mat)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r*.82,r,d.length(),24,1),mat);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.castShadow=true;parent.add(o);sphere(parent,...a,r,r,r,mat);sphere(parent,...b,r,r,r,mat);return o};
 const roundedBox=(parent,x,y,z,w,h,d,r,mat)=>{const shape=new T.Shape();shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const geo=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.035,bevelThickness:.035});const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o};
 // Silhueta compacta: cabeça grande, tronco curto e membros pequenos.
 const body=new T.Group();body.position.y=-.24;body.scale.set(.82,.82,.86);character.add(body);
 sphere(body,0,-.42,0,.53,.66,.37,cloth);
 sphere(body,0,-.02,.015,.48,.22,.34,cloth);
 if(s.clothes==='casual'){
  // Calça ampla de cintura alta, com duas pernas modeladas separadamente.
  sphere(body,0,-.78,.015,.49,.2,.34,pantsMat);
  for(const side of [-1,1]){
   const leg=new T.Mesh(new T.CylinderGeometry(.205,.24,.83,40,1),pantsMat);
   leg.position.set(side*.235,-1.12,.025);leg.castShadow=true;body.add(leg);
   curve(body,[[side*.08,-.82,.32],[side*.08,-1.12,.29],[side*.08,-1.48,.27]],.012,material('#77747a',.7));
  }
 }
 // Gola e acabamento frontal do suéter.
 sphere(body,0,.14,.31,.22,.13,.09,skin);
 curve(body,[[-.25,.08,.31],[0,-.04,.405],[.25,.08,.31]],.035,material('#f8e9e1'));
 for(let i=0;i<3;i++)sphere(body,0,-.25-i*.13,.375,.025,.025,.018,gold,20);
 // Pernas curtas, com sapatos arredondados.
 for(const side of [-1,1]){
  if(s.clothes!=='casual')capsule(body,[side*.22,-.82,.02],[side*.23,-1.35,.035],.145,skin);
  sphere(body,side*.24,-1.42,.16,.22,.14,.31,sole);
  sphere(body,side*.24,-1.39,.19,.2,.105,.29,s.clothes==='casual'?clothLight:cloth);
 }
 // Mangas, braços e mãos em pose suave.
 capsule(body,[-.43,-.23,.02],[-.65,-.66,.17],.18,cloth);
 capsule(body,[.43,-.23,.02],[.65,-.66,.17],.18,cloth);
 sphere(body,-.65,-.7,.2,.15,.15,.14,skin);sphere(body,.65,-.7,.2,.15,.15,.14,skin);
 // Cabeça com contorno mais delicado e bochechas integradas ao rosto.
 sphere(character,0,1.12,0,1.08,1.2,.77,skin,64);
 sphere(character,-.58,.78,.47,.19,.13,.105,skin);
 sphere(character,.58,.78,.47,.19,.13,.105,skin);
 for(const side of [-1,1])sphere(character,side*.94,1.02,.01,.16,.21,.13,skin);
 for(const side of [-1,1])sphere(character,side*.965,1.02,.125,.065,.105,.022,blush);
 // Cabelo em mechas separadas, com volume suave e silhueta menos rígida.
 const style=s.hairStyle||'bob';
 sphere(character,0,1.78,-.2,1.12,.83,.72,hair,64);
 sphere(character,0,1.55,.31,.99,.38,.48,hair,56);
 // Mechas da franja: volumes menores e sobrepostos, sem efeito de faixa.
 const fringe=[
  [-.73,1.82,.52,.28,.22,.2,-.48],
  [-.48,1.94,.61,.3,.25,.2,-.28],
  [-.16,1.99,.66,.29,.24,.19,-.08],
  [.17,1.98,.66,.29,.24,.19,.08],
  [.49,1.91,.6,.3,.24,.2,.3],
  [.73,1.78,.5,.26,.22,.19,.48]
 ];
 fringe.forEach(([x,y,z,sx,sy,sz,rz])=>{const m=sphere(character,x,y,z,sx,sy,sz,hair,40);m.rotation.z=rz});
 // Fios finos dão leitura de cabelo modelado em 3D.
 for(const side of [-1,1]){
  curve(character,[[side*.78,1.9,.48],[side*.65,1.72,.69],[side*.42,1.68,.75]],.018,material('#805044',.6));
  curve(character,[[side*.38,2.02,.57],[side*.22,1.84,.76],[side*.04,1.78,.78]],.014,material('#805044',.6));
 }
 if(style==='bob'||style==='curto'){
  for(const side of [-1,1]){
   sphere(character,side*.91,1.14,-.02,.2,.58,.27,hair);
   const lock=sphere(character,side*.87,.62,.12,.18,.27,.2,hair);lock.rotation.z=side*.24;
   if(style==='bob')curve(character,[[side*.9,1.42,.1],[side*1.02,1.04,.17],[side*.88,.62,.2],[side*.68,.55,.17]],.075,hair);
  }
 }else if(style==='coque'){
  sphere(character,0,2.38,-.25,.38,.34,.35,hair);
  for(const side of [-1,1])curve(character,[[side*.82,1.48,.08],[side*.96,1.05,.14],[side*.88,.55,.18]],.095,hair);
 }else if(style==='longo'){
  // Cabelo longo, liso e repartido ao meio, com duas grandes quedas laterais.
  for(const side of [-1,1]){
   const panel=sphere(character,side*.84,.83,-.015,.29,1.12,.31,hair,56);
   panel.rotation.z=side*.035;
   sphere(character,side*.86,-.02,-.005,.25,.28,.27,hair,40);
   for(let j=0;j<4;j++){
    const x=side*(.65+j*.095);
    curve(character,[[x,1.78,.18],[x+side*.06,1.2,.25],[x+side*.035,.55,.25],[x+side*.08,-.08,.18]],.012,material('#76564d',.65));
   }
  }
  // Risca central e duas mechas frontais contornando o rosto.
  curve(character,[[0,2.48,.12],[0,2.2,.43],[0,1.98,.65]],.018,material('#92766b',.6));
  for(const side of [-1,1]){
   curve(character,[[side*.06,2.42,.28],[side*.34,2.12,.58],[side*.63,1.68,.66],[side*.72,1.2,.57]],.075,hair);
  }
 }else{
  for(const side of [-1,1]){
   sphere(character,side*.94,1.04,-.03,.2,.83,.25,hair);
   for(let j=0;j<4;j++){
    const x=side*(.76+j*.075);
    curve(character,[[x,1.68,-.02],[x+side*.1,1.23,.05],[x-side*.035,.78,.12],[x+side*.1,.34,.1],[x,.12,.04]],.075-j*.009,hair);
   }
  }
 }
 // Olhos expressivos, grandes e brilhantes, inspirados na referência.
 const softBlush=new T.MeshBasicMaterial({color:'#ef8e9d',transparent:true,opacity:.22,depthWrite:false});
 const irisRing=material('#a87959',.32);
 for(const x of [-.405,.405]){
  sphere(character,x,1.13,.69,.275,.355,.14,eyeWhite,56);
  sphere(character,x,1.105,.805,.19,.26,.1,iris,56);
  sphere(character,x,1.095,.872,.116,.178,.058,pupil,48);
  sphere(character,x,1.105,.925,.128,.19,.018,irisRing,48);
  sphere(character,x-.067,1.235,.934,.067,.082,.026,shine,28);
  sphere(character,x+.07,1.045,.937,.031,.042,.02,shine,24);
  sphere(character,x-.015,1.16,.94,.018,.022,.012,shine,16);
  // Cílios superiores curvados e pequenos cílios inferiores.
  curve(character,[[x-.255,1.25,.72],[x-.18,1.42,.77],[x,1.47,.79],[x+.18,1.42,.77],[x+.255,1.25,.72]],.025,pupil);
  for(let k=0;k<4;k++){
   const side=k<2?-1:1, offset=(k%2)*.075+.09;
   const bx=x+side*offset;
   curve(character,[[bx,1.36,.79],[bx+side*.045,1.43,.8],[bx+side*.075,1.49-(k%2)*.025,.77]],.014,pupil);
  }
  for(let k=0;k<3;k++){
   const side=k<2?-1:1,bx=x+side*(.16+k*.035);
   curve(character,[[bx,1.0,.79],[bx+side*.035,.96,.79]],.009,pupil);
  }
  // Sobrancelhas suaves.
  curve(character,[[x-.19,1.55,.63],[x,1.61,.68],[x+.19,1.55,.63]],.025,hair);
  const cheek=sphere(character,x*1.52,.79,.665,.23,.105,.018,softBlush,32);
  cheek.position.z=.667;
 }
 // Nariz pequeno e delicado, com ponta rosada e boca suave.
 sphere(character,0,.91,.79,.052,.047,.043,material('#e9a18f'),32);
 sphere(character,-.018,.925,.827,.018,.014,.012,shine,16);
 curve(character,[[-.105,.715,.755],[-.05,.685,.78],[0,.68,.785],[.055,.69,.78],[.105,.715,.755]],.018,mouth);
 sphere(character,0,.665,.772,.035,.012,.012,material('#d98289'),20);
  // Roupa alternativa com vestido de saia rodada.
 if(s.clothes==='vestido'){
  const skirt=new T.Mesh(new T.CylinderGeometry(.24,.68,.86,48,1,false),cloth);skirt.position.set(0,-.82,0);skirt.castShadow=true;body.add(skirt);
  curve(body,[[-.5,-.4,.05],[0,-.46,.12],[.5,-.4,.05]],.035,material('#f8e9e1'));
 }
 // Livro pequeno junto ao peito, como detalhe de personagem leitora.
 const bookGroup=new T.Group();bookGroup.position.set(.37,-.57,.52);bookGroup.rotation.z=-.2;character.add(bookGroup);
 roundedBox(bookGroup,0,0,0,.48,.58,.09,.035,material('#79539b'));
 roundedBox(bookGroup,0,0,.07,.405,.51,.025,.02,material('#fff2df'));
 curve(bookGroup,[[-.13,.13,.095],[0,.2,.105],[.13,.13,.095]],.012,gold);
 // Acessórios configuráveis.
 if(s.accessory==='brincos')for(const x of [-.96,.96])sphere(character,x,.69,.15,.055,.085,.05,gold,24);
 if(s.accessory==='laço'){
  const bow=material('#d58fb5');sphere(character,.72,2.25,.18,.2,.13,.09,bow);sphere(character,.96,2.25,.18,.2,.13,.09,bow);sphere(character,.84,2.25,.23,.065,.07,.05,gold);
 }
 if(s.glasses&&s.glasses!=='nenhum'){
  const frame=material('#705247',.34,.12);
  for(const x of [-.405,.405]){const ring=new T.Mesh(new T.TorusGeometry(.285,.018,12,56),frame);ring.scale.set(1.12,.88,1);ring.position.set(x,1.13,.79);character.add(ring)}
  curve(character,[[-.16,1.14,.79],[0,1.17,.82],[.16,1.14,.79]],.025,frame);
  curve(character,[[-.65,1.17,.68],[-.79,1.2,.6]],.023,frame);curve(character,[[.65,1.17,.68],[.79,1.2,.6]],.023,frame);
 }
 // Sombra suave no chão.
 const shadow=new T.Mesh(new T.CircleGeometry(1.05,48),new T.MeshBasicMaterial({color:0x655473,transparent:true,opacity:.14}));
 shadow.rotation.x=-Math.PI/2;shadow.position.y=-1.58;character.add(shadow);
 const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
 resize();
 let start=performance.now(),raf=0;
 const tick=n=>{raf=requestAnimationFrame(tick);character.position.y=Math.sin((n-start)*.0015)*.025;character.rotation.y=Math.sin((n-start)*.00065)*.025;renderer.render(scene,camera)};
 tick(start);canvas.__avatar3dRenderer=renderer;canvas.__avatar3dRaf=raf;
}
window.Avatar3D={render,dispose(canvas){if(canvas&&canvas.__avatar3dRenderer){if(canvas.__avatar3dRaf)cancelAnimationFrame(canvas.__avatar3dRaf);canvas.__avatar3dRenderer.dispose();canvas.__avatar3dRenderer.forceContextLoss();delete canvas.__avatar3dRenderer;delete canvas.__avatar3dRaf;canvas.dataset.ready='0'}}};
})();