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
 const skin=material(s.skin||'#f2c6a5',.82),hair=material(s.hairColor||'#4b2b27',.48),cloth=material(s.outfitColor||'#8b5bb4',.7),clothLight=material('#ffffff',.8),eyeWhite=material('#fffaf6',.18),iris=material(s.eyes||'#633b2b',.2),pupil=material('#211923',.16),shine=new T.MeshBasicMaterial({color:'#ffffff'}),blush=material('#e99aa8',.9),gold=material('#d6b36d',.3,.45),sole=material('#403747',.85),mouth=material('#a85d67',.65);
 const sphere=(parent,x,y,z,sx,sy,sz,mat,seg=40)=>{const o=new T.Mesh(new T.SphereGeometry(1,seg,32),mat);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o};
 const curve=(parent,points,r,mat)=>{const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const o=new T.Mesh(new T.TubeGeometry(path,40,r,12,false),mat);o.castShadow=true;parent.add(o);return o};
 const capsule=(parent,a,b,r,mat)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);const o=new T.Mesh(new T.CylinderGeometry(r*.82,r,d.length(),24,1),mat);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.castShadow=true;parent.add(o);sphere(parent,...a,r,r,r,mat);sphere(parent,...b,r,r,r,mat);return o};
 const roundedBox=(parent,x,y,z,w,h,d,r,mat)=>{const shape=new T.Shape();shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const geo=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.035,bevelThickness:.035});const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o};
 // Silhueta compacta: cabeça grande, tronco curto e membros pequenos.
 const body=new T.Group();body.position.y=-.24;body.scale.set(.82,.82,.86);character.add(body);
 sphere(body,0,-.42,0,.53,.66,.37,cloth);
 sphere(body,0,-.02,.015,.48,.22,.34,cloth);
 // Gola e acabamento frontal do suéter.
 sphere(body,0,.14,.31,.22,.13,.09,skin);
 curve(body,[[-.25,.08,.31],[0,-.04,.405],[.25,.08,.31]],.035,material('#f8e9e1'));
 for(let i=0;i<3;i++)sphere(body,0,-.25-i*.13,.375,.025,.025,.018,gold,20);
 // Pernas curtas, com sapatos arredondados.
 for(const side of [-1,1]){
  capsule(body,[side*.22,-.82,.02],[side*.23,-1.35,.035],.145,skin);
  sphere(body,side*.24,-1.42,.16,.22,.14,.31,sole);
  sphere(body,side*.24,-1.39,.19,.2,.105,.29,cloth);
 }
 // Mangas, braços e mãos em pose suave.
 capsule(body,[-.43,-.23,.02],[-.65,-.66,.17],.18,cloth);
 capsule(body,[.43,-.23,.02],[.65,-.66,.17],.18,cloth);
 sphere(body,-.65,-.7,.2,.15,.15,.14,skin);sphere(body,.65,-.7,.2,.15,.15,.14,skin);
 // Cabeça com bochechas arredondadas e queixo suave.
 sphere(character,0,1.12,0,1.13,1.22,.79,skin,64);
 sphere(character,-.58,.76,.47,.29,.23,.28,skin);
 sphere(character,.58,.76,.47,.29,.23,.28,skin);
 for(const side of [-1,1])sphere(character,side*.94,1.02,.01,.17,.23,.14,skin);
 // Orelhas internas delicadas.
 for(const side of [-1,1])sphere(character,side*.965,1.02,.125,.075,.12,.025,blush);
 // Cabelo: touca volumosa e mechas individuais com silhueta ondulada.
 sphere(character,0,1.72,-.19,1.19,.94,.75,hair,56);
 sphere(character,0,1.48,.34,1.04,.55,.53,hair,56);
 const style=s.hairStyle||'bob';
 if(style==='bob'||style==='curto'){
  sphere(character,-.91,1.02,-.02,.23,.68,.3,hair);
  sphere(character,.91,1.02,-.02,.23,.68,.3,hair);
  if(style==='bob')for(const side of [-1,1]){
   curve(character,[[side*.88,1.48,.12],[side*1.02,1.08,.2],[side*.91,.58,.23],[side*.66,.42,.2]],.115,hair);
   sphere(character,side*.83,.56,.08,.16,.22,.19,hair);
  }
 }else if(style==='coque'){
  sphere(character,0,2.42,-.25,.43,.4,.4,hair);
  for(const side of [-1,1])curve(character,[[side*.83,1.5,.06],[side*.98,1.08,.12],[side*.9,.54,.18]],.13,hair);
 }else{
  for(const side of [-1,1]){
   sphere(character,side*.96,1.03,-.02,.25,.92,.3,hair);
   for(let j=0;j<3;j++){
    const x=side*(.79+j*.09);
    curve(character,[[x,1.72,-.03],[x+side*.12,1.25,.04],[x-side*.04,.75,.13],[x+side*.12,.22,.1],[x,.02,.04]],.105-j*.012,hair);
   }
  }
 }
 // Franja em camadas, com volumes sobrepostos e pontas definidas.
 sphere(character,-.57,1.87,.53,.39,.31,.23,hair);
 sphere(character,-.2,1.98,.61,.4,.29,.22,hair);
 sphere(character,.2,1.96,.61,.4,.29,.22,hair);
 sphere(character,.56,1.84,.53,.39,.31,.23,hair);
 curve(character,[[-.82,1.9,.54],[-.64,1.66,.72],[-.38,1.7,.76]],.105,hair);
 curve(character,[[-.35,2.08,.58],[-.18,1.79,.76],[.03,1.74,.78]],.105,hair);
 curve(character,[[.12,2.08,.58],[.3,1.79,.76],[.49,1.72,.72]],.105,hair);
 curve(character,[[.55,1.94,.55],[.7,1.69,.7],[.84,1.65,.61]],.095,hair);
 // Olhos grandes com íris em camadas, brilho e pálpebras.
 for(const x of [-.405,.405]){
  sphere(character,x,1.12,.69,.245,.315,.13,eyeWhite,48);
  sphere(character,x,1.095,.805,.17,.235,.09,iris,48);
  sphere(character,x,1.075,.872,.098,.16,.052,pupil,40);
  sphere(character,x-.055,1.205,.918,.06,.075,.027,shine,24);
  sphere(character,x+.065,1.025,.922,.028,.036,.018,shine,20);
  curve(character,[[x-.22,1.3,.72],[x,1.43,.77],[x+.22,1.3,.72]],.027,hair);
  curve(character,[[x-.16,1.48,.61],[x,1.52,.66],[x+.16,1.48,.61]],.025,hair);
  sphere(character,x*1.55,.79,.66,.19,.075,.025,blush);
 }
 // Nariz, sorriso e sobrancelhas.
 sphere(character,0,.91,.78,.045,.055,.04,material('#d58d7e'),24);
 curve(character,[[-.105,.72,.73],[0,.675,.77],[.105,.72,.73]],.018,mouth);
 for(const side of [-1,1])curve(character,[[side*.25,1.52,.65],[side*.4,1.56,.68],[side*.55,1.51,.63]],.035,hair);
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
  for(const x of [-.405,.405]){const ring=new T.Mesh(new T.TorusGeometry(.25,.026,12,48),frame);ring.position.set(x,1.12,.77);character.add(ring)}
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