(()=>{'use strict';const T=window.THREE;if(!T)return;
const mat=(c,r=.7,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function render(canvas,s={}){if(!canvas||canvas.dataset.ready==='1')return;canvas.dataset.ready='1';
const R=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(canvas.clientWidth||260,canvas.clientHeight||300,false);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.2;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.1,80);camera.position.set(0,1.0,9.3);camera.lookAt(0,.48,0);
scene.add(new T.HemisphereLight(0xfff1e8,0x756078,2.2));const light=new T.DirectionalLight(0xffe4d3,3.2);light.position.set(-4,6,7);scene.add(light);const fill=new T.DirectionalLight(0xdce6ff,1.4);fill.position.set(4,2,4);scene.add(fill);const rim=new T.DirectionalLight(0xffc9dc,2);rim.position.set(1,5,-4);scene.add(rim);
const g=new T.Group();scene.add(g);const skin=mat(s.skin||'#f2c6a5',.82),hair=mat(s.hairColor||'#4b2b27',.55),cloth=mat(s.outfitColor||'#8b5bb4',.78),iris=mat(s.eyes||'#633b2b',.22),white=mat('#fffaf5',.2),dark=mat('#30242a',.35),blush=mat('#e99aa8'),gold=mat('#d6b36d',.3,.55),cream=mat('#f5e9df');
const sph=(p,x,y,z,a,b,c,m)=>{let o=new T.Mesh(new T.SphereGeometry(1,40,28),m);o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;p.add(o);return o};
const tube=(p,pts,r,m)=>{let q=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));let o=new T.Mesh(new T.TubeGeometry(q,36,r,10,false),m);o.castShadow=true;p.add(o);return o};
const box=(p,x,y,z,w,h,d,m)=>{let o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
// Corpo menor para proporção Chibi: cabeça dominante e silhueta compacta
const body=new T.Group();g.add(body);body.scale.set(.68,.64,.82);body.position.y=-.25;
// corpo e roupa
sph(body,0,-.43,0,.48,.7,.34,cloth);sph(body,-.22,-1.08,.02,.16,.48,.17,skin);sph(body,.22,-1.08,.02,.16,.48,.17,skin);
sph(body,-.23,-1.5,.15,.27,.15,.34,dark);sph(body,.23,-1.5,.15,.27,.15,.34,dark);
sph(body,-.7,-.35,.02,.19,.53,.2,cloth);sph(body,.7,-.35,.02,.19,.53,.2,cloth);sph(body,-.76,-.76,.12,.16,.16,.15,skin);sph(body,.76,-.76,.12,.16,.16,.15,skin);
if(s.clothes==='vestido'){let d=new T.Mesh(new T.ConeGeometry(.76,1.08,48),cloth);d.position.y=-.48;g.add(d);sph(body,0,.04,.02,.49,.2,.34,cream)}else{sph(body,0,-.12,.03,.55,.26,.37,cloth);tube(body,[[-.22,.0,.34],[0,-.14,.4],[.22,0,.34]],.04,cream);tube(body,[[-.35,-.8,.3],[0,-.86,.35],[.35,-.8,.3]],.02,cream)}
sph(body,0,.25,.02,.18,.24,.17,skin);
// cabeça, orelhas e cabelo
sph(g,-.86,1.02,0,.17,.23,.14,skin);sph(g,.86,1.02,0,.17,.23,.14,skin);sph(g,0,1.13,0,1.12,1.22,.78,skin);
sph(g,0,1.66,-.25,1.17,.98,.72,hair);
const style=s.hairStyle||'ondas';
if(style==='bob'){sph(g,0,.78,-.04,1.02,.43,.63,hair);sph(g,-.9,1.0,0,.19,.72,.23,hair);sph(g,.9,1.0,0,.19,.72,.23,hair);for(const side of [-1,1])tube(g,[[side*.78,1.45,.05],[side*.91,1.05,.13],[side*.78,.52,.16],[side*.58,.38,.12]],.085,hair)}else if(style==='curto'){sph(g,0,.78,-.04,1.02,.43,.63,hair);sph(g,-.91,1.03,0,.18,.52,.22,hair);sph(g,.91,1.03,0,.18,.52,.22,hair)}
else if(style==='coque'){sph(g,0,2.36,-.22,.43,.4,.4,hair);sph(g,-.9,1.05,0,.2,.76,.24,hair);sph(g,.9,1.05,0,.2,.76,.24,hair)}
else{for(const side of [-1,1]){sph(g,side*.93,1.05,-.02,.22,.91,.27,hair);for(let k=0;k<3;k++){let x=side*(.82+k*.05);tube(g,[[x,1.7,-.02],[x+side*.13,1.2,.02],[x-side*.04,.6,.04],[x+side*.1,.05,.06],[x,-.25,.05]],.09-k*.01,hair)}}}
sph(g,-.48,1.93,.48,.43,.3,.27,hair);sph(g,.02,1.99,.48,.43,.3,.27,hair);sph(g,.48,1.91,.43,.35,.28,.24,hair);
tube(g,[[-.77,1.95,.52],[-.57,1.73,.68],[-.3,1.78,.7]],.07,hair);tube(g,[[0,2.12,.53],[.18,1.83,.68],[.42,1.8,.66]],.07,hair);
// olhos grandes e expressivos
for(const x of [-.39,.39]){sph(g,x,1.12,.72,.235,.30,.105,white);sph(g,x,1.1,.82,.157,.225,.085,iris);sph(g,x,1.08,.88,.087,.15,.045,dark);sph(g,x-.045,1.205,.925,.057,.067,.028,white);sph(g,x+.055,1.035,.925,.025,.032,.016,white);tube(g,[[x-.19,1.28,.72],[x,1.39,.76],[x+.19,1.28,.72]],.024,dark);sph(g,x*1.62,.79,.68,.18,.075,.028,blush);tube(g,[[x-.13,1.48,.66],[x,1.52,.7],[x+.13,1.48,.66]],.023,hair)}
sph(g,0,.94,.76,.04,.05,.035,mat('#d58d7e'));tube(g,[[-.1,.72,.72],[0,.68,.76],[.1,.72,.72]],.017,mat('#a85d67'));
// acabamento facial Chibi: bochechas volumosas, sobrancelhas e cílios definidos
for(const side of [-1,1]){
  sph(g,side*.57,.78,.62,.23,.16,.12,skin);
  tube(g,[[side*.24,1.47,.69],[side*.39,1.51,.71],[side*.53,1.46,.68]],.035,hair);
  for(let k=0;k<3;k++){
    const xx=side*(.52+k*.055);
    tube(g,[[xx,1.30,.79],[xx+side*.035,1.37,.79],[xx+side*.07,1.39,.76]],.014,dark);
  }
}
// franja em mechas separadas para dar volume e leitura de cabelo modelado
const lockMat=mat(s.hairColor||'#4b2b27',.48);
sph(g,-.48,1.78,.56,.34,.23,.19,lockMat);
sph(g,-.12,1.88,.62,.34,.22,.18,lockMat);
sph(g,.25,1.82,.59,.36,.23,.18,lockMat);
sph(g,.55,1.73,.49,.30,.22,.16,lockMat);
tube(g,[[-.72,1.82,.53],[-.55,1.63,.67],[-.32,1.66,.72]],.085,lockMat);
tube(g,[[-.18,1.98,.61],[-.08,1.72,.73],[.12,1.68,.72]],.075,lockMat);
tube(g,[[.35,1.91,.58],[.48,1.68,.68],[.62,1.62,.61]],.075,lockMat);
// detalhes da roupa e mangas
const stitch=mat('#fff0e6',.85);
tube(body,[[-.36,-.12,.30],[-.22,.02,.36],[0,.08,.39],[.22,.02,.36],[.36,-.12,.30]],.035,stitch);
for(let k=0;k<3;k++) sph(body,0,-.34-k*.13,.365,.025,.025,.018,gold);
// livro nas mãos
const book=mat('#9875b6'),pages=mat('#fff4e4');const b=new T.Group();b.position.set(.62,-.67,.54);b.rotation.z=-.15;g.add(b);box(b,0,0,0,.62,.76,.13,book);box(b,0,0,.075,.54,.68,.035,pages);box(b,-.25,0,.105,.04,.68,.02,book);tube(b,[[-.13,.15,.13],[0,.23,.14],[.13,.15,.13]],.012,gold);
// acessórios e óculos
if(s.accessory==='brincos'){for(const x of [-.91,.91])sph(g,x,.65,.12,.06,.1,.055,gold)}
if(s.accessory==='laço'){sph(g,.68,2.12,.08,.22,.13,.1,mat('#d58fb5'));sph(g,.94,2.12,.08,.22,.13,.1,mat('#d58fb5'));sph(g,.81,2.12,.16,.07,.08,.06,gold)}
if(s.glasses&&s.glasses!=='nenhum'){const frame=mat('#705247',.35,.15);for(const x of [-.39,.39]){let o=new T.Mesh(new T.TorusGeometry(.235,.025,10,36),frame);o.position.set(x,1.12,.78);g.add(o)}tube(g,[[-.16,1.14,.79],[0,1.17,.82],[.16,1.14,.79]],.023,frame);tube(g,[[-.64,1.18,.72],[-.78,1.2,.66]],.023,frame);tube(g,[[.64,1.18,.72],[.78,1.2,.66]],.023,frame)}
const shadow=new T.Mesh(new T.CircleGeometry(1.05,48),new T.MeshBasicMaterial({color:0x655473,transparent:true,opacity:.13}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-1.64;g.add(shadow);
const resize=()=>{let w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);R.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};resize();let start=performance.now(),raf=0;const tick=n=>{raf=requestAnimationFrame(tick);g.position.y=Math.sin((n-start)*.0015)*.025;g.rotation.z=Math.sin((n-start)*.0008)*.01;R.render(scene,camera)};tick(start);canvas.__avatar3dRenderer=R;canvas.__avatar3dRaf=raf;
}window.Avatar3D={render,dispose(canvas){if(canvas&&canvas.__avatar3dRenderer){canvas.__avatar3dRenderer.dispose();canvas.__avatar3dRenderer.forceContextLoss();delete canvas.__avatar3dRenderer;canvas.dataset.ready='0'}}};})();