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
 // CABEÇA NOVA: grupo independente. A geometria facial antiga foi removida.
 const head=new T.Group();character.add(head);
 const faceMat=material(s.skin||'#f2c6a5',.72);
 const hairMat=material(s.hairColor||'#30211f',.42);
 const hairHighlight=material('#76564d',.55);
 const faceProfile=[
  [0.04,.03],[.12,.32],[.28,.57],[.52,.73],[.82,.83],[1.12,.86],
  [1.42,.85],[1.72,.78],[1.98,.62],[2.16,.34],[2.22,.02]
 ];
 const faceGeo=new T.BufferGeometry(),verts=[],indices=[];
 const rings=48,segments=72;
 for(let i=0;i<=rings;i++){
  const y=.04+(2.18*i/rings);
  let j=0;while(j<faceProfile.length-2&&y>faceProfile[j+1][0])j++;
  const a=faceProfile[j],b=faceProfile[j+1],q=(y-a[0])/(b[0]-a[0]);
  const rx=a[1]+(b[1]-a[1])*q;
  for(let k=0;k<=segments;k++){
   const t=k/segments*Math.PI*2;
   verts.push(Math.cos(t)*rx,y,Math.sin(t)*rx*.69);
  }
 }
 for(let i=0;i<rings;i++)for(let k=0;k<segments;k++){
  const n=i*(segments+1)+k;
  indices.push(n,n+1,n+segments+1,n+1,n+segments+2,n+segments+1);
 }
 faceGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 faceGeo.setIndex(indices);faceGeo.computeVertexNormals();
 const faceMesh=new T.Mesh(faceGeo,faceMat);faceMesh.position.set(0,.02,0);faceMesh.castShadow=true;head.add(faceMesh);
 // Orelhas pequenas e internas.
 for(const side of [-1,1]){
  sphere(head,side*.82,.93,.005,.16,.22,.12,faceMat,40);
  sphere(head,side*.88,.94,.095,.07,.115,.025,material('#dc9c89'),32);
 }
 // Cabelo longo com touca traseira e laterais caindo até os ombros.
 const style=s.hairStyle||'longo';
 sphere(head,0,1.94,-.18,.91,.76,.67,hairMat,64);
 for(const side of [-1,1]){
  const panel=sphere(head,side*.78,.88,-.045,.24,1.02,.29,hairMat,56);
  panel.rotation.z=side*.025;
  sphere(head,side*.79,.08,-.035,.22,.25,.25,hairMat,40);
  for(let j=0;j<5;j++){
   const x=side*(.63+j*.065);
   curve(head,[[x,1.72,.18],[x+side*.035,1.2,.23],[x+side*.025,.65,.23],[x+side*.06,.12,.17]],.009,hairHighlight);
  }
 }
 // Risca central e duas mechas frontais curvas que emolduram o rosto.
 sphere(head,0,2.12,.12,.12,.13,.12,hairMat,32);
 for(const side of [-1,1]){
  curve(head,[[0,2.18,.28],[side*.22,2.02,.48],[side*.48,1.77,.55],[side*.69,1.43,.48],[side*.76,1.08,.34]],.085,hairMat);
  curve(head,[[side*.12,2.14,.33],[side*.34,1.95,.54],[side*.55,1.7,.56]],.018,hairHighlight);
 }
 if(style==='bob'||style==='curto'){
  for(const side of [-1,1]){
   sphere(head,side*.82,.85,-.02,.22,.72,.27,hairMat);
   if(style==='curto')sphere(head,side*.8,.48,.04,.18,.3,.2,hairMat);
  }
 }else if(style==='coque'){
  sphere(head,0,2.55,-.22,.34,.3,.32,hairMat);
 }
 // Olhos novos: formato amendoado arredondado, íris profundas e reflexos.
 const white=material('#fffaf7',.2),irisMat=material(s.eyes||'#38251f',.22),pupilMat=material('#130f12',.14);
 for(const x of [-.37,.37]){
  sphere(head,x,1.13,.565,.285,.345,.115,white,64);
  sphere(head,x,1.115,.665,.205,.265,.075,irisMat,56);
  sphere(head,x,1.105,.72,.132,.19,.048,pupilMat,48);
  sphere(head,x-.065,1.235,.765,.066,.082,.022,shine,28);
  sphere(head,x+.065,1.045,.77,.028,.037,.014,shine,20);
  // Linha superior e cílios longos destacados.
  curve(head,[[x-.27,1.18,.63],[x-.2,1.39,.67],[x,1.445,.68],[x+.2,1.39,.67],[x+.27,1.18,.63]],.022,pupilMat);
  for(let k=0;k<4;k++){
   const side=k<2?-1:1,dx=.12+(k%2)*.07,bx=x+side*dx;
   curve(head,[[bx,1.34,.68],[bx+side*.035,1.43,.67],[bx+side*.075,1.49-(k%2)*.025,.64]],.014,pupilMat);
  }
  for(let k=0;k<3;k++){
   const side=k<2?-1:1,bx=x+side*(.17+k*.025);
   curve(head,[[bx,1.0,.64],[bx+side*.03,.965,.63]],.009,pupilMat);
  }
  curve(head,[[x-.2,1.55,.52],[x,1.61,.57],[x+.2,1.55,.52]],.025,hairMat);
 }
 // Bochechas rosadas difusas, nariz pequeno e boca delicada.
 const blushMat=new T.MeshBasicMaterial({color:'#ed899c',transparent:true,opacity:.25,depthWrite:false});
 for(const side of [-1,1]){
  const patch=sphere(head,side*.56,.78,.55,.24,.13,.012,blushMat,40);
  patch.renderOrder=3;
  sphere(head,side*.54,.78,.555,.13,.07,.009,material('#efa0a9',.95),32);
 }
 sphere(head,0,.91,.59,.045,.052,.035,material('#e9a18f'),32);
 sphere(head,-.014,.925,.62,.012,.012,.009,shine,16);
 curve(head,[[-.105,.68,.565],[-.05,.65,.59],[0,.648,.595],[.055,.65,.59],[.105,.68,.565]],.017,mouth);
 // Óculos e brincos integrados à nova cabeça.
 if(s.glasses&&s.glasses!=='nenhum'){
  const frame=material('#c8c2bc',.28,.28);
  for(const x of [-.37,.37]){
   const ring=new T.Mesh(new T.TorusGeometry(.31,.014,12,64),frame);
   ring.scale.set(1.04,1.08,1);ring.position.set(x,1.13,.69);head.add(ring);
  }
  curve(head,[[-.07,1.14,.7],[0,1.17,.72],[.07,1.14,.7]],.014,frame);
  curve(head,[[-.68,1.16,.58],[-.8,1.18,.48]],.018,frame);
  curve(head,[[.68,1.16,.58],[.8,1.18,.48]],.018,frame);
 }
 if(s.accessory==='brincos')for(const x of [-.88,.88])sphere(head,x,.69,.07,.045,.07,.04,gold,24);
 if(s.accessory==='laço'){
  const bow=material('#d58fb5');sphere(head,.65,2.17,.12,.17,.12,.08,bow);sphere(head,.85,2.17,.12,.17,.12,.08,bow);sphere(head,.75,2.17,.17,.05,.06,.04,gold);
 }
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