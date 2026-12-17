(()=>{'use strict';
const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
function sphere(out,cx,cy,cz,rx,ry,rz,color,detail=18){
 const col=hex(color),lat=detail,lon=detail+4;
 const p=(a,b)=>[cx+rx*Math.sin(a)*Math.cos(b),cy+ry*Math.cos(a),cz+rz*Math.sin(a)*Math.sin(b)];
 const n=(a,b)=>{let x=Math.sin(a)*Math.cos(b)/rx,y=Math.cos(a)/ry,z=Math.sin(a)*Math.sin(b)/rz,l=Math.hypot(x,y,z)||1;return[x/l,y/l,z/l]};
 const tri=(a,b,c)=>{for(const v of [a,b,c]){out.p.push(...v[0]);out.n.push(...v[1]);out.c.push(...col)}};
 for(let i=0;i<lat;i++)for(let j=0;j<lon;j++){let a=i*Math.PI/lat,b=(i+1)*Math.PI/lat,c=j*2*Math.PI/lon,d=(j+1)*2*Math.PI/lon;let A=[p(a,c),n(a,c)],B=[p(b,c),n(b,c)],C=[p(b,d),n(b,d)],D=[p(a,d),n(a,d)];tri(A,B,C);tri(A,C,D)}
}
function box(out,cx,cy,cz,sx,sy,sz,color){
 const col=hex(color),x=sx/2,y=sy/2,z=sz/2;
 const faces=[[[ -x,-y,z],[x,-y,z],[x,y,z],[-x,y,z],[0,0,1]],[[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z],[0,0,-1]],[[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z],[-1,0,0]],[[x,-y,z],[x,-y,-z],[x,y,-z],[x,y,z],[1,0,0]],[[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z],[0,1,0]],[[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z],[0,-1,0]]];
 for(const f of faces){for(const i of [0,1,2,0,2,3]){const v=f[i];out.p.push(cx+v[0],cy+v[1],cz+v[2]);out.n.push(...f[4]);out.c.push(...col)}}
}
function build(s){
 const o={p:[],n:[],c:[]},skin=/^#[0-9a-f]{6}$/i.test(s.skin||'')?s.skin:(({claro:'#f8d9c4','pêssego':'#edbd9e',médio:'#d99a70',moreno:'#ad704f',escuro:'#805039',profundo:'#56352e'})[s.skin]||'#edbd9e');
 const hair=/^#[0-9a-f]{6}$/i.test(s.hairColor||'')?s.hairColor:(({preto:'#29252c',castanho:'#594034',chocolate:'#382923',loiro:'#d9b36d',ruivo:'#a94f32',rosa:'#d78cae',azul:'#627fae',roxo:'#8a70aa'})[s.hairColor]||'#594034');
 const cloth=/^#[0-9a-f]{6}$/i.test(s.outfitColor||'')?s.outfitColor:(({lavanda:'#9a83bd',rosa:'#d68da9',azul:'#7197bd',verde:'#7e9e83',amarelo:'#d8b96d',vermelho:'#ad6670',preto:'#41414b',branco:'#e9e5e2'})[s.outfitColor]||'#9a83bd');
 const eyes=/^#[0-9a-f]{6}$/i.test(s.eyes||'')?s.eyes:(({castanhos:'#694333',pretos:'#29252c',verdes:'#66866a',azuis:'#648bb4',mel:'#a87936'})[s.eyes]||'#694333');
 const bg=({lavanda:'#e8def4',rosa:'#f5dfe7',azul:'#dceaf5',menta:'#dcece3',noite:'#34364d',branco:'#f2f0ed'})[s.background]||'#e8def4';
 sphere(o,-.48,-2.35,-.25,1.45,.16,.38,'#5c4b5f',22);
 // Boneca: sapatos, pernas e roupa
 sphere(o,-.83,-1.75,.02,.34,.62,.35,skin);sphere(o,-.12,-1.75,.02,.34,.62,.35,skin);
 sphere(o,-.86,-2.22,.22,.42,.22,.42,'#f4e8e6');sphere(o,-.08,-2.22,.22,.42,.22,.42,'#f4e8e6');
 sphere(o,-.48,-.65,0,.83,1.02,.55,cloth,24);
 sphere(o,-1.17,-.58,.03,.28,.78,.3,cloth);sphere(o,.18,-.58,.03,.28,.78,.3,cloth);
 sphere(o,-1.17,-1.12,.25,.23,.25,.23,skin);sphere(o,.18,-1.12,.25,.23,.25,.23,skin);
 // Pescoço, cabelo e cabeça
 sphere(o,-.48,.35,0,.35,.4,.35,skin);
 sphere(o,-.48,1.12,-.18,.91,1.08,.58,hair,28);
 sphere(o,-.48,1.05,.24,.78,.94,.55,skin,24);
 sphere(o,-1.16,.78,-.02,.24,.76,.34,hair,24);sphere(o,.20,.78,-.02,.24,.76,.34,hair,24);
 // Mechas frontais suaves emoldurando o rosto
 sphere(o,-1.02,1.48,.42,.18,.48,.16,hair,20);sphere(o,.06,1.48,.42,.18,.48,.16,hair,20);
 sphere(o,-.72,1.88,.48,.36,.16,.13,hair,20);
 sphere(o,-.48,2.03,.02,.78,.35,.53,hair);
 sphere(o,-.86,1.89,.43,.35,.23,.2,hair);sphere(o,-.26,1.91,.43,.36,.22,.2,hair);
 // olhos, brilho, bochechas, nariz e boca
 sphere(o,-.78,1.14,.72,.12,.18,.075,'#fff');sphere(o,-.18,1.14,.72,.12,.18,.075,'#fff');
 sphere(o,-.78,1.13,.79,.072,.12,.045,eyes);sphere(o,-.18,1.13,.79,.072,.12,.045,eyes);
 sphere(o,-.81,1.19,.83,.027,.04,.018,'#fff');sphere(o,-.21,1.19,.83,.027,.04,.018,'#fff');
 sphere(o,-.98,.84,.66,.16,.08,.025,'#e99ba7');sphere(o,.02,.84,.66,.16,.08,.025,'#e99ba7');
 sphere(o,-.48,.94,.78,.055,.07,.04,'#d58f80');sphere(o,-.48,.72,.76,.12,.035,.035,'#a65363');
 // Livro apoiado nos braços
 box(o,.38,-.82,.78,.86,.95,.18,'#b998d5');box(o,.38,-.82,.89,.78,.87,.045,'#fff8ef');
 box(o,.38,-.82,.93,.04,.87,.02,'#a88d82');
 // Detalhes tridimensionais opcionais
 if(s.accessory==='brincos'){sphere(o,-1.22,.55,.2,.07,.12,.07,'#e8c77c');sphere(o,.26,.55,.2,.07,.12,.07,'#e8c77c')}
 if(s.accessory==='laço'){sphere(o,.18,1.85,.25,.23,.12,.13,'#d58fb5');sphere(o,.42,1.85,.25,.23,.12,.13,'#d58fb5')}
 if(s.glasses!=='nenhum'){const g='#76584a';box(o,-.78,1.13,.82,.31,.045,.045,g);box(o,-.78,1.13,.82,.045,.28,.045,g);box(o,-.18,1.13,.82,.31,.045,.045,g);box(o,-.18,1.13,.82,.045,.28,.045,g);box(o,-.48,1.15,.82,.18,.035,.035,g)}
 return {o,bg};
}
function shader(gl,type,src){const x=gl.createShader(type);gl.shaderSource(x,src);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x}
function render(canvas,state){
 if(!canvas)return;
 try{
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,preserveDrawingBuffer:false});if(!gl)return;
 const vs='attribute vec3 p;attribute vec3 n;attribute vec3 c;varying vec3 N;varying vec3 C;varying vec3 P;void main(){gl_Position=vec4(p.x*0.34,p.y*0.31,-p.z*0.16,1.0);N=n;C=c;P=p;}';
 const fs='precision mediump float;varying vec3 N;varying vec3 C;varying vec3 P;void main(){vec3 L=normalize(vec3(-0.45,0.8,1.0));float d=max(dot(normalize(N),L),0.0);float rim=pow(1.0-max(dot(normalize(N),vec3(0.0,0.0,1.0)),0.0),2.0)*0.12;vec3 col=C*(0.58+0.48*d+rim);gl_FragColor=vec4(col,1.0);}';
 const pr=gl.createProgram();gl.attachShader(pr,shader(gl,gl.VERTEX_SHADER,vs));gl.attachShader(pr,shader(gl,gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const {o,bg}=build(state);const w=Math.max(1,Math.round(canvas.clientWidth*(window.devicePixelRatio||1))),h=Math.max(1,Math.round(canvas.clientHeight*(window.devicePixelRatio||1)));canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);
 const col=hex(bg);gl.clearColor(col[0],col[1],col[2],0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 for(const [key,data] of [['p',o.p],['n',o.n],['c',o.c]]){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);const loc=gl.getAttribLocation(pr,key);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0)}
 gl.drawArrays(gl.TRIANGLES,0,o.p.length/3);
 }catch(e){console.warn('Renderização 3D indisponível',e);canvas.classList.add('avatar-3d-fallback')}
}
window.Avatar3D={render};
})();