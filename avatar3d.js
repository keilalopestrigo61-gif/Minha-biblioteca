(()=>{'use strict';
const T=window.THREE;if(!T)return;
const material=(color,roughness=.62,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function render(canvas,s={}){
 if(!canvas||canvas.dataset.ready==='1')return;
 canvas.dataset.ready='1';
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(25,1,.1,80);
 camera.position.set(0,.45,8.4);camera.lookAt(0,.35,0);
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
 scene.add(new T.HemisphereLight(0xffeee8,0x756477,2.0));
 const key=new T.DirectionalLight(0xffe4d5,2.7);key.position.set(-3,5,6);scene.add(key);
 const fill=new T.DirectionalLight(0xdce8ff,1.25);fill.position.set(4,1,4);scene.add(fill);
 const rim=new T.DirectionalLight(0xffc6d8,1.55);rim.position.set(1,4,-4);scene.add(rim);
 const root=new T.Group();scene.add(root);
 const skin=material(s.skin||'#f2c6a5',.76),hair=material(s.hairColor||'#633b32',.48),hairHi=material(s.hairColor||'#70483d',.53),cloth=material(s.outfitColor||'#243e7b',.78),trim=material('#eee6e1',.7),pants=material('#292832',.84),shoe=material('#faf7f3',.45),gold=material('#d5b477',.35,.22),black=material('#17131a',.22),white=new T.MeshBasicMaterial({color:'#fff'}),blush=new T.MeshBasicMaterial({color:'#e98c9d',transparent:true,opacity:.19,depthWrite:false}),lip=material('#a85d67',.55);
 const sphere=(p,x,y,z,sx,sy,sz,m,seg=64)=>{const o=new T.Mesh(new T.SphereGeometry(1,seg,48),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
 const curve=(p,pts,r,m)=>{const path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));const o=new T.Mesh(new T.TubeGeometry(path,48,r,12,false),m);o.castShadow=true;p.add(o);return o};
 const limb=(p,a,b,r1,r2,m)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);const o=new T.Mesh(new T.CapsuleGeometry((r1+r2)/2,Math.max(.01,d.length()-(r1+r2)),16,24),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());o.scale.set(r1/((r1+r2)/2),1,r2/((r1+r2)/2));o.castShadow=true;p.add(o);sphere(p,...a,r1,r2,r1,m,40);sphere(p,...b,r1,r2,r1,m,40)};
 const roundedBox=(p,x,y,z,w,h,d,m,r=.06)=>{const shape=new T.Shape();shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);const geo=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.018,bevelThickness:.018,curveSegments:12});const o=new T.Mesh(geo,m);o.position.set(x,y,z-d/2);o.castShadow=true;p.add(o);return o};
 // Silhueta contínua de boneca colecionável, com volumes arredondados.
 const body=new T.Group();body.position.y=-.48;body.scale.set(1.12,1.08,1.08);root.add(body);
 sphere(body,0,-.02,0,.48,.5,.34,cloth);
 sphere(body,0,.22,.015,.405,.22,.31,cloth);
 sphere(body,0,.39,.01,.205,.18,.2,skin,48);
 sphere(body,0,.33,.005,.255,.16,.22,cloth,48);
 curve(body,[[-.19,.31,.2],[0,.13,.34],[.19,.31,.2]],.025,trim);
 for(let i=0;i<3;i++)sphere(body,0,.06-i*.12,.337,.022,.022,.012,gold,24);
 limb(body,[-.36,.18,.02],[-.52,-.18,.13],.14,.14,cloth);
 limb(body,[.36,.18,.02],[.52,-.17,.13],.14,.14,cloth);
 sphere(body,-.52,-.2,.15,.105,.105,.105,skin,40);sphere(body,.52,-.19,.15,.105,.105,.105,skin,40);
 for(const side of [-1,1]){
  limb(body,[side*.19,-.34,.01],[side*.2,-.72,.035],.105,.105,pants);
  sphere(body,side*.2,-.76,.13,.17,.105,.23,shoe,48);
 }
 if(s.clothes==='vestido'){const skirt=new T.Mesh(new T.CylinderGeometry(.22,.53,.53,96,1),cloth);skirt.position.set(0,-.42,0);skirt.geometry.computeVertexNormals();body.add(skirt)}
 // Cabeça com contorno suave e cabelo em massas contínuas.
 const head=new T.Group();root.add(head);head.position.y=.02;head.scale.set(.84,.84,.84);
 sphere(head,0,1.04,0,.94,1.03,.73,skin,96);
 // volume posterior e topo do cabelo
 sphere(head,0,1.48,-.24,1.02,.88,.75,hair,96);
 sphere(head,0,1.91,-.2,.96,.52,.68,hair,96);
 // Franja em mechas largas e integradas, sem blocos angulosos.
 const bang1=sphere(head,-.28,1.69,.43,.54,.24,.22,hairHi,80);bang1.rotation.z=-.2;
 const bang2=sphere(head,.29,1.7,.43,.54,.24,.22,hair,80);bang2.rotation.z=.2;
 sphere(head,0,1.82,.45,.42,.17,.18,hair,80);
 const style=s.hairStyle||'longo';
 for(const side of [-1,1]){
  if(style==='longo'||style==='ondas'){
   sphere(head,side*.83,.95,-.005,.22,.88,.27,hair,80);
   sphere(head,side*.87,.3,.005,.2,.52,.24,hair,80);
   sphere(head,side*.91,-.04,.01,.18,.22,.21,hairHi,64);
   curve(head,[[side*.91,1.45,.16],[side*.98,1.02,.2],[side*.95,.55,.19],[side*.9,.08,.15]],.012,hairHi);
  }else{
   sphere(head,side*.84,1.02,0,.2,.55,.24,hair,72);
  }
 }
 if(style==='ondas')for(const side of [-1,1])for(let j=0;j<2;j++)curve(head,[[side*(.83+j*.07),1.1,.18],[side*(.98+j*.07),.8,.2],[side*(.84+j*.07),.52,.18],[side*(.97+j*.07),.27,.16]],.045,hairHi);
 if(style==='coque')sphere(head,0,2.22,-.32,.32,.28,.32,hair,64);
 if(style==='curto')sphere(head,0,1.53,-.3,.86,.43,.48,hair,80);
 // Orelhas, olhos com pálpebras suaves, brilho e cílios delicados.
 for(const side of [-1,1]){
  sphere(head,side*.9,.91,.015,.13,.17,.105,skin,48);
  sphere(head,side*.94,.91,.105,.042,.072,.018,material('#d99488'),32);
 }
 for(const x of [-.36,.36]){
  sphere(head,x,1.06,.645,.205,.265,.105,material('#fffaf7'),64);
  sphere(head,x,1.045,.735,.135,.19,.065,black,64);
  sphere(head,x-.035,1.145,.79,.047,.058,.018,white,32);
  sphere(head,x+.035,.98,.79,.019,.025,.012,white,24);
  curve(head,[[x-.16,1.23,.72],[x-.09,1.32,.71],[x,1.34,.71],[x+.1,1.3,.71],[x+.16,1.23,.7]],.012,black);
 }
 for(const side of [-1,1])curve(head,[[side*.18,1.39,.62],[side*.36,1.44,.64],[side*.53,1.4,.6]],.026,hair);
 for(const side of [-1,1])sphere(head,side*.59,.68,.59,.14,.07,.018,blush,48);
 sphere(head,0,.78,.69,.022,.027,.015,material('#d99488'),32);
 curve(head,[[-.065,.55,.66],[0,.525,.68],[.065,.55,.66]],.012,lip);
 // Óculos arredondados e finos.
 if(s.glasses&&s.glasses!=='nenhum'){
  const frame=material('#b9b9c2',.28,.48);
  for(const x of [-.36,.36]){const ring=new T.Mesh(new T.TorusGeometry(s.glasses==='quadrados'?.235:.255,.012,12,80),frame);ring.scale.y=1.13;ring.position.set(x,1.06,.79);head.add(ring)}
  curve(head,[[-.105,1.07,.79],[0,1.09,.81],[.105,1.07,.79]],.012,frame);
  curve(head,[[-.61,1.07,.65],[-.75,1.08,.52]],.012,frame);curve(head,[[.61,1.07,.65],[.75,1.08,.52]],.012,frame);
 }
 if(s.accessory==='brincos')for(const x of [-.99,.99])sphere(head,x,.66,.1,.026,.045,.024,gold,32);
 if(s.accessory==='laço'){const bow=material('#cf8bab');sphere(head,.68,1.95,.27,.14,.105,.07,bow);sphere(head,.87,1.95,.27,.14,.105,.07,bow);sphere(head,.78,1.95,.31,.045,.05,.035,gold,32)}
 // Livro com cantos arredondados, páginas e lombada.
 const book=new T.Group();book.position.set(.43,-.48,.62);book.rotation.z=-.28;root.add(book);
 roundedBox(book,0,0,0,.4,.52,.075,material('#76509b',.62),.07);
 roundedBox(book,0,0,.047,.34,.47,.018,material('#fff8ef',.8),.05);
 roundedBox(book,-.17,0,.015,.025,.5,.085,gold,.012);
 sphere(book,0,.015,.066,.045,.045,.012,material('#b77ac8'),32);
 const shadow=new T.Mesh(new T.CircleGeometry(.82,64),new T.MeshBasicMaterial({color:0x574a60,transparent:true,opacity:.13}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-1.62;root.add(shadow);
 const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};resize();
 let start=performance.now(),raf=0;const tick=n=>{raf=requestAnimationFrame(tick);root.position.y=Math.sin((n-start)*.0014)*.012;root.rotation.y=Math.sin((n-start)*.0005)*.012;renderer.render(scene,camera)};tick(start);
 canvas.__avatar3dRenderer=renderer;canvas.__avatar3dRaf=raf;
}
window.Avatar3D={render,dispose(canvas){if(canvas&&canvas.__avatar3dRenderer){if(canvas.__avatar3dRaf)cancelAnimationFrame(canvas.__avatar3dRaf);canvas.__avatar3dRenderer.dispose();canvas.__avatar3dRenderer.forceContextLoss();delete canvas.__avatar3dRenderer;delete canvas.__avatar3dRaf;canvas.dataset.ready='0'}}};
})();