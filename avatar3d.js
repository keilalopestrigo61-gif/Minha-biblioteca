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
 // CABEÇA TOTALMENTE RECONSTRUÍDA: novo volume facial e cabelo em mechas esculpidas.
 const head=new T.Group();character.add(head);
 head.scale.set(1.08,1.08,1.08);
 const faceMat=material(s.skin||'#f2c6a5',.78);
 const hairMat=material(s.hairColor||'#30211f',.38);
 const hairShade=material(s.hairColor||'#30211f',.52);
 const strandMat=material(s.hairColor||'#30211f',.3);
 const highlightMat=new T.MeshStandardMaterial({color:'#ffffff',roughness:.48,transparent:true,opacity:.18});
 // Formato de rosto oval com testa ampla e queixo arredondado, sem a antiga placa angular.
 sphere(head,0,1.13,0,.79,.98,.59,faceMat,72);
 sphere(head,0,.55,.09,.51,.43,.47,faceMat,64);
 // Volume posterior do cabelo e coroa arredondada.
 sphere(head,0,1.94,-.17,.91,.72,.68,hairMat,72);
 // Mechas afuniladas construídas em malha, não tubos cilíndricos.
 const lock=(parent,points,radius,mat,spread=1)=>{
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  const steps=36, sides=12, frames=path.computeFrenetFrames(steps,false),verts=[],faces=[];
  for(let i=0;i<=steps;i++){
   const t=i/steps,p=path.getPointAt(t), taper=Math.pow(Math.sin(Math.PI*(.08+.84*t)),.48);
   const r=radius*(.24+.76*taper);
   for(let j=0;j<=sides;j++){
    const a=j/sides*Math.PI*2;
    const v=p.clone().addScaledVector(frames.normals[i],Math.cos(a)*r).addScaledVector(frames.binormals[i],Math.sin(a)*r*spread);
    verts.push(v.x,v.y,v.z);
   }
  }
  for(let i=0;i<steps;i++)for(let j=0;j<sides;j++){
   const n=i*(sides+1)+j;
   faces.push(n,n+1,n+sides+1,n+1,n+sides+2,n+sides+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(faces);g.computeVertexNormals();
  const m=new T.Mesh(g,mat);m.castShadow=true;parent.add(m);return m;
 };
 // Franja lateral em camadas, com curvas suaves sobre a testa.
 lock(head,[[-.04,2.35,.25],[-.28,2.23,.48],[-.55,2.02,.56],[-.65,1.77,.57],[-.59,1.57,.54]],.19,hairMat,.72);
 lock(head,[[.04,2.35,.25],[.28,2.23,.48],[.55,2.02,.56],[.65,1.77,.57],[.59,1.57,.54]],.19,hairMat,.72);
 lock(head,[[-.15,2.33,.2],[-.4,2.2,.45],[-.68,1.98,.49],[-.73,1.72,.43]],.105,hairShade,.8);
 lock(head,[[.15,2.33,.2],[.4,2.2,.45],[.68,1.98,.49],[.73,1.72,.43]],.105,hairShade,.8);
 // Comprimento do cabelo: camadas laterais com pontas finas e movimento.
 const style=s.hairStyle||'longo';
 const length=style==='curto'?1.05:style==='bob'?1.42:style==='coque'?1.55:2.05;
 for(const side of [-1,1]){
  for(let j=0;j<4;j++){
   const x=side*(.55+j*.075),z=.03-j*.035;
   const sway=(j%2?-.08:.08)*side;
   lock(head,[[x*.78,1.92,z],[x,1.52,z+.12],[x+sway,1.02,z+.18],[x+sway*1.2,.55-length*.2,z+.12],[x+sway,.18-(length-1.4)*.25,z]],.105-j*.012,j%2?hairMat:hairShade,.75);
  }
 }
 if(style==='ondas'){
  for(const side of [-1,1]){
   for(let j=0;j<3;j++){
    const x=side*(.68+j*.055);
    lock(head,[[x,1.8,.08],[x+side*.12,1.35,.18],[x-side*.08,.95,.18],[x+side*.12,.55,.15],[x-side*.04,.15,.08]],.095,hairMat,.82);
   }
  }
 }
 if(style==='coque'){
  sphere(head,0,2.52,-.24,.38,.34,.36,hairMat,48);
  lock(head,[[-.2,2.4,-.05],[0,2.58,.05],[.2,2.4,-.05]],.1,hairShade);
 }
 if(style==='bob'||style==='curto'){
  for(const side of [-1,1])sphere(head,side*.7,.9,-.02,.2,.62,.25,hairMat,48);
 }
 // Orelhas delicadas, parcialmente escondidas pelo cabelo.
 for(const side of [-1,1]){
  sphere(head,side*.73,.96,.02,.13,.19,.11,faceMat,36);
  sphere(head,side*.77,.96,.105,.052,.105,.018,material('#d99b8a'),28);
 }
 // Olhos grandes e ovais com íris em degradê simulado por anéis sobrepostos.
 const white=material('#fffdfb',.16),irisMat=material(s.eyes||'#38251f',.18),irisOuter=material('#24191b',.22),pupilMat=material('#100e13',.12);
 for(const x of [-.34,.34]){
  sphere(head,x,1.16,.535,.285,.355,.12,white,64);
  sphere(head,x,1.15,.635,.218,.285,.09,irisOuter,56);
  sphere(head,x,1.15,.685,.188,.255,.075,irisMat,56);
  sphere(head,x,1.135,.737,.123,.19,.045,pupilMat,48);
  sphere(head,x-.075,1.27,.775,.071,.092,.022,shine,28);
  sphere(head,x+.075,1.055,.775,.032,.045,.014,shine,20);
  // Delineado superior e cílios individuais mais longos nos cantos externos.
  curve(head,[[x-.27,1.19,.62],[x-.22,1.39,.66],[x,1.49,.67],[x+.22,1.39,.66],[x+.27,1.19,.62]],.025,pupilMat);
  for(let k=0;k<5;k++){
   const side=k<2?-1:1,dx=.13+(k%3)*.045,bx=x+side*dx;
   lock(head,[[bx,1.36,.68],[bx+side*.045,1.45,.67],[bx+side*.095,1.53-(k%2)*.035,.63]],.026,pupilMat,.45);
  }
  curve(head,[[x-.18,1.57,.49],[x,1.63,.53],[x+.18,1.57,.49]],.026,hairShade);
 }
 // Sobrancelhas finas, blush suave e nariz quase imperceptível.
 for(const side of [-1,1])curve(head,[[side*.18,1.65,.48],[side*.34,1.71,.5],[side*.49,1.66,.45]],.018,hairShade);
 const blushMat=new T.MeshBasicMaterial({color:'#ee829a',transparent:true,opacity:.2,depthWrite:false});
 for(const side of [-1,1]){
  const patch=sphere(head,side*.52,.82,.535,.2,.105,.012,blushMat,40);patch.renderOrder=3;
 }
 sphere(head,0,.91,.58,.034,.045,.025,material('#df9a87'),28);
 curve(head,[[-.09,.68,.555],[-.045,.65,.58],[0,.648,.585],[.045,.65,.58],[.09,.68,.555]],.014,mouth);
 // Óculos pertencem apenas à cabeça nova.
 if(s.glasses&&s.glasses!=='nenhum'){
  const frame=material('#765d53',.26,.16),torus=s.glasses==='quadrados';
  for(const x of [-.34,.34]){
   const ring=new T.Mesh(torus?new T.TorusGeometry(.27,.018,12,4):new T.TorusGeometry(.29,.018,12,64),frame);
   ring.scale.set(torus?1.04:1.0,torus?1.12:1.08,1);ring.position.set(x,1.16,.72);head.add(ring);
  }
  curve(head,[[-.06,1.17,.73],[0,1.2,.75],[.06,1.17,.73]],.016,frame);
  curve(head,[[-.63,1.18,.61],[-.76,1.2,.48]],.018,frame);
  curve(head,[[.63,1.18,.61],[.76,1.2,.48]],.018,frame);
 }
 if(s.accessory==='brincos')for(const x of [-.8,.8])sphere(head,x,.72,.07,.035,.055,.03,gold,24);
 if(s.accessory==='laço'){
  const bow=material('#d58fb5');sphere(head,.62,2.18,.2,.15,.11,.07,bow);sphere(head,.82,2.18,.2,.15,.11,.07,bow);sphere(head,.72,2.18,.24,.045,.055,.035,gold);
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