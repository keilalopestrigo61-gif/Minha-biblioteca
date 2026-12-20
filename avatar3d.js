(()=>{'use strict';
const T=window.THREE;if(!T)return;
const mat=(c,r=.55,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function render(canvas,s={}){
 if(!canvas||canvas.dataset.ready==='1')return;canvas.dataset.ready='1';
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setSize(canvas.clientWidth||260,canvas.clientHeight||300,false);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(27,1,.1,80);camera.position.set(0,.5,8.7);camera.lookAt(0,.36,0);
 scene.add(new T.HemisphereLight(0xfff3ed,0x6b5a70,2.1));const key=new T.DirectionalLight(0xffe6d6,3.2);key.position.set(-3,5,6);scene.add(key);const fill=new T.DirectionalLight(0xdce8ff,1.15);fill.position.set(4,1,4);scene.add(fill);const rim=new T.DirectionalLight(0xffc6d8,1.8);rim.position.set(1,4,-4);scene.add(rim);
 const root=new T.Group();scene.add(root);
 const skin=mat(s.skin||'#f2c6a5',.72),hair=mat(s.hairColor||'#633b32',.3),hairLight=mat(s.hairColor||'#633b32',.4),cloth=mat(s.outfitColor||'#8b5bb4',.62),trim=mat('#f5e5e0',.58),pants=mat('#24232a',.82),shoe=mat('#fbf8f5',.34),sole=mat('#d8d4d2',.62),gold=mat('#d8b56e',.28,.35),black=mat('#09090d',.12),shine=new T.MeshBasicMaterial({color:'#fff'}),blush=new T.MeshBasicMaterial({color:'#e98c9d',transparent:true,opacity:.24,depthWrite:false}),mouth=mat('#a85d67',.5);
 const sphere=(p,x,y,z,sx,sy,sz,m,n=48)=>{const o=new T.Mesh(new T.SphereGeometry(1,n,32),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;p.add(o);return o};
 const tube=(p,pts,r,m)=>{const path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),o=new T.Mesh(new T.TubeGeometry(path,32,r,10,false),m);o.castShadow=true;p.add(o);return o};
 const capsule=(p,a,b,r,m)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),o=new T.Mesh(new T.CylinderGeometry(r*.88,r,d.length(),24),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());o.castShadow=true;p.add(o);sphere(p,...a,r,r,r,m,24);sphere(p,...b,r,r,r,m,24)};
 const box=(p,x,y,z,w,h,d,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
 // Corpo novo, compacto e arredondado, no estilo boneco colecionável.
 const body=new T.Group();body.position.y=-.83;root.add(body);
 sphere(body,0,-.05,0,.48,.48,.34,cloth,56);sphere(body,0,.19,.02,.43,.2,.32,cloth,48);\n // Capuz e lapelas claras da blusa azul-marinho.\n sphere(body,0,.31,-.12,.29,.18,.22,trim,40);tube(body,[[-.23,.29,.18],[-.12,.18,.31],[0,.14,.34],[.12,.18,.31],[.23,.29,.18]],.045,trim);
 sphere(body,0,.34,.25,.19,.1,.08,skin,32);tube(body,[[-.2,.29,.29],[0,.2,.37],[.2,.29,.29]],.035,trim);
 for(let n=0;n<3;n++)sphere(body,0,.02-n*.12,.345,.032,.032,.02,gold,24);\n tube(body,[[-.19,.22,.31],[-.18,-.12,.34]],.012,trim);tube(body,[[.19,.22,.31],[.18,-.12,.34]],.012,trim);
 capsule(body,[-.39,.12,.02],[-.53,-.18,.12],.13,cloth);capsule(body,[.39,.12,.02],[.52,-.17,.12],.13,cloth);
 sphere(body,-.53,-.2,.14,.12,.11,.12,skin,32);sphere(body,.52,-.19,.14,.12,.11,.12,skin,32);
 for(const side of [-1,1]){capsule(body,[side*.19,-.36,.02],[side*.2,-.72,.04],.105,pants);sphere(body,side*.2,-.75,.15,.19,.12,.25,sole,40);sphere(body,side*.2,-.72,.17,.18,.105,.24,shoe,40)}
 if(s.clothes==='vestido'){const skirt=new T.Mesh(new T.CylinderGeometry(.2,.57,.55,48),cloth);skirt.position.set(0,-.43,0);body.add(skirt)}else if(s.clothes==='sueter')sphere(body,0,-.04,.015,.5,.51,.36,cloth,56);
 // Cabeça e cabelo inteiramente novos. Silhueta Funko Pop.
 const head=new T.Group();root.add(head);head.position.y=.06;
 sphere(head,0,1.02,0,1.02,1.02,.76,skin,88);
 sphere(head,0,1.43,-.22,1.08,.91,.78,hair,80);sphere(head,0,1.92,-.19,1.02,.57,.72,hair,80);\n // Franja repartida e mechas volumosas sobre a testa.\n sphere(head,-.42,1.66,.49,.55,.25,.23,hairLight,64).rotation.z=-.28;sphere(head,.42,1.67,.49,.55,.25,.23,hair,64).rotation.z=.28; sphere(head,-.22,1.83,.45,.45,.18,.19,hair,56).rotation.z=-.22;sphere(head,.23,1.84,.45,.43,.18,.19,hairLight,56).rotation.z=.2;
 sphere(head,-.28,1.72,.49,.58,.24,.22,hairLight,64).rotation.z=-.12;sphere(head,.3,1.75,.48,.56,.22,.21,hair,64).rotation.z=.1;sphere(head,0,1.83,.5,.5,.18,.17,hair,64);
 const style=s.hairStyle||'longo',length=style==='curto'?.65:style==='bob'?1:style==='coque'?.85:1.55;
 for(const side of [-1,1]){sphere(head,side*.89,1.18,-.03,.2,.63,.25,hair,48);if(style==='longo'||style==='ondas'){for(let j=0;j<6;j++){const x=side*(.78+j*.065),z=.02-j*.025;capsule(head,[x,1.35,z],[x+side*.045,.15+(j%2)*.12,z+.04],.105-j*.008,j%2?hair:hairLight)}sphere(head,side*.9,.42,.015,.17,.24,.2,hair,40)}else sphere(head,side*.88,.9,.01,.19,.42,.22,hair,40)}\n // Reflexos finos nas mechas longas.\n for(const side of [-1,1])for(let j=0;j<3;j++)tube(head,[[side*(.91+j*.035),1.5,.19],[side*(.98+j*.035),1.05,.21],[side*(.93+j*.035),.65,.19],[side*(.98+j*.035),.3,.15]],.012,hairLight);
 if(style==='ondas')for(const side of [-1,1])tube(head,[[side*.9,1.12,.2],[side*1,.82,.22],[side*.86,.58,.2],[side*.95,.35,.16]],.065,hairLight);
 if(style==='coque')sphere(head,0,2.25,-.32,.34,.3,.34,hair,48);if(style==='curto')sphere(head,0,1.56,-.35,.9,.45,.52,hair,56);
 for(const side of [-1,1]){sphere(head,side*.96,.92,.03,.13,.18,.1,skin,32);sphere(head,side*.99,.92,.115,.05,.09,.018,mat('#d99488'),24)}
 // Olhos pretos grandes, sem a estrutura ocular antiga.
 for(const x of [-.39,.39]){sphere(head,x,1.06,.69,.255,.32,.105,black,64);sphere(head,x,1.19,.785,.078,.09,.027,shine,24);sphere(head,x+.09,.96,.78,.03,.038,.014,shine,16);for(let k=0;k<5;k++){const xx=x+(x<0?-1:1)*(.17+k*.025);tube(head,[[xx,1.25,.72],[xx+(x<0?-.035:.035),1.34-(k*.012),.7],[xx+(x<0?-.06:.06),1.37-(k*.014),.68]],.012,black);}}\n for(const side of [-1,1])tube(head,[[side*.2,1.43,.69],[side*.38,1.49,.7],[side*.57,1.44,.65]],.035,hair);
 for(const side of [-1,1])sphere(head,side*.61,.66,.62,.17,.085,.018,blush,36);
 sphere(head,0,.79,.735,.026,.03,.018,mat('#df9a87'),24);tube(head,[[-.075,.54,.69],[0,.515,.71],[.075,.54,.69]],.014,mouth);
 for(const side of [-1,1])tube(head,[[side*.22,1.43,.62],[side*.39,1.48,.64],[side*.55,1.43,.6]],.022,hair);
 if(s.glasses&&s.glasses!=='nenhum'){const frame=mat('#c7c9ce',.22,.72);for(const x of [-.39,.39]){const ring=new T.Mesh(new T.TorusGeometry(s.glasses==='quadrados'?.255:.285,.014,12,64),frame);ring.scale.y=1.18;ring.position.set(x,1.06,.805);head.add(ring)}tube(head,[[-.12,1.07,.8],[0,1.1,.82],[.12,1.07,.8]],.018,frame);tube(head,[[-.66,1.07,.65],[-.82,1.1,.5]],.018,frame);tube(head,[[.66,1.07,.65],[.82,1.1,.5]],.018,frame)}
 if(s.accessory==='brincos')for(const x of [-1.02,1.02])sphere(head,x,.68,.11,.035,.055,.03,gold,20);
 if(s.accessory==='laço'){const bow=mat('#cf8bab');sphere(head,.69,1.94,.32,.16,.12,.08,bow);sphere(head,.91,1.94,.32,.16,.12,.08,bow);sphere(head,.8,1.94,.37,.05,.06,.04,gold)}
 // Livro e detalhes de boneco colecionável.
 const book=new T.Group();book.position.set(.42,-.42,.55);book.rotation.z=-.16;root.add(book);box(book,0,0,0,.43,.55,.075,mat('#8052a0',.48));box(book,0,0,.047,.36,.48,.018,mat('#fff5e9',.68));box(book,-.18,0,.04,.025,.52,.09,gold);sphere(book,0,-.015,.066,.075,.065,.012,mat('#b77ac8',.48));\n const heartMat=mat('#bd82c9',.42);sphere(book,-.045,.04,.069,.055,.055,.012,heartMat,24).rotation.z=-.5;sphere(book,.045,.04,.069,.055,.055,.012,heartMat,24).rotation.z=.5;
 const shadow=new T.Mesh(new T.CircleGeometry(.88,48),new T.MeshBasicMaterial({color:0x574a60,transparent:true,opacity:.16}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-1.62;root.add(shadow);
 const resize=()=>{const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};resize();let start=performance.now(),raf=0;
 const tick=n=>{raf=requestAnimationFrame(tick);root.position.y=Math.sin((n-start)*.0015)*.018;root.rotation.y=Math.sin((n-start)*.00055)*.018;renderer.render(scene,camera)};tick(start);canvas.__avatar3dRenderer=renderer;canvas.__avatar3dRaf=raf;
}
window.Avatar3D={render,dispose(canvas){if(canvas&&canvas.__avatar3dRenderer){if(canvas.__avatar3dRaf)cancelAnimationFrame(canvas.__avatar3dRaf);canvas.__avatar3dRenderer.dispose();canvas.__avatar3dRenderer.forceContextLoss();delete canvas.__avatar3dRenderer;delete canvas.__avatar3dRaf;canvas.dataset.ready='0'}}};
})();