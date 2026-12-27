function r3OccInit(L,root,hips,spine,head,arm,leg,W,AR,isHum,vb){const T=R3.T,mk=(par,x,y,z)=>{const o=new T.Object3D();o.position.set(x,y,z);par.add(o);return o;};
  const O={S:{value:new Float32Array(44)},B:{value:new Float32Array(16)},st:-1,v:new T.Vector3(),u:new T.Vector3(),pts:[],bands:[]};
  for(const s of['n','f']){O.pts.push([mk(leg[s].th,0,-10,0),8+AR],[mk(arm[s].up,0,-DIM.upper/2,0),5.3+AR],[mk(arm[s].fo,0,-DIM.fore/2,0),4.6+AR],[mk(arm[s].fo,0,-DIM.fore-4,0),4.2+AR*.4]);}
  O.pts.push([mk(hips,0,-13,0),4.6*W],[mk(spine,2,30,0),12.5*W],[mk(head,0,12,0),10.5]);
  if(isHum)O.bands.push([mk(spine,0,vb,0),18*W,5.5],[mk(hips,0,3.2,0),15.5*W,4.2]);      // orilla del chaleco/playera y orilla de abajo del cinturón
  for(const m of L){m.userData.occS=O.S;m.userData.occB=O.B;}
  for(const s of['n','f'])arm[s].up.traverse(o=>{if(o.isMesh&&o.material&&o.material.userData)o.material.userData.noBand=1;});   // los brazos no reciben la franja del chaleco
  const upd=(r,sc,cam)=>r3OccUpd(O,root,cam);root.traverse(o=>{if(o.isMesh&&o.material&&o.material.userData&&o.material.userData.occS)o.onBeforeRender=upd;});
  return O;}
function r3OccUpd(O,root,cam){const st=R3.gl?R3.gl.info.render.frame:(R3._f=(R3._f||0)+1);if(O.st===st&&O.cam===cam)return;O.st=st;O.cam=cam;
  const v=O.v,u=O.u,mi=(cam||R3.cam).matrixWorldInverse,S=O.S.value,B=O.B.value,k=root.scale.x,on=typeof Q!=='function'||Q()>0;
  for(let i=0;i<O.pts.length;i++){const [o,r]=O.pts[i];v.setFromMatrixPosition(o.matrixWorld).applyMatrix4(mi);S[i*4]=v.x;S[i*4+1]=v.y;S[i*4+2]=v.z;S[i*4+3]=on?r*k:0;}
  for(let j=0;j<O.bands.length;j++){const [o,R,D]=O.bands[j];v.setFromMatrixPosition(o.matrixWorld).applyMatrix4(mi);u.setFromMatrixColumn(o.matrixWorld,1).transformDirection(mi);
    B.set([v.x,v.y,v.z,R*k,u.x,u.y,u.z,on?D*k:0],j*8);}}
// ---- piezas con contorno de tinta (casco invertido) ----
// material toon + luz de borde (rim light fría desde atrás), oclusión suave hacia abajo y subtono cálido de piel (luz que atraviesa la piel en las orillas)
// un solo programa de shader para todos (customProgramCacheKey), la diferencia piel/tela es un uniform por material
const R3IMP={P:{value:null},D:{value:null},W:{value:null}};
const R3IMPV=`
  { vec3 iq=mvPosition.xyz-uImpP.xyz;float id2=dot(iq,iq),ir2=uImpP.w*uImpP.w;
    if(uImpD.w+uImpW.x>.0001&&id2<ir2*6.){float idd=sqrt(id2);vec3 inn=normalize(normalMatrix*normal);
      mvPosition.xyz+=uImpD.xyz*(uImpD.w*exp(-id2/(ir2*.55)))+inn*(uImpW.x*exp(-id2/ir2)*sin(uImpW.y-idd*uImpW.z));
      gl_Position=projectionMatrix*mvPosition;} }`;
function r3ImpVS(sh){if(!R3IMP.P.value){const T=R3.T;R3IMP.P.value=new T.Vector4(0,0,0,1);R3IMP.D.value=new T.Vector4(0,0,0,0);R3IMP.W.value=new T.Vector4(0,0,0,0);}
  sh.uniforms.uImpP=R3IMP.P;sh.uniforms.uImpD=R3IMP.D;sh.uniforms.uImpW=R3IMP.W;
  sh.vertexShader='uniform vec4 uImpP;\nuniform vec4 uImpD;\nuniform vec4 uImpW;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>'+R3IMPV);}
function r3ImpM(m){m.onBeforeCompile=r3ImpVS;m.customProgramCacheKey=()=>'r3imp';return m;}
function r3HemGeo(kind,st,AR,seed){const M=R3.HD||(R3.HD=new Map()),k='H'+[kind,st,AR,seed].join();if(M.has(k))return M.get(k);
  const T=R3.T,P=SHOEP[kind],ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},G=(a,b,s)=>Math.exp(-((a-b)*(a-b))/(2*s*s));
  const L0=P.X1-P.X0,Yb=-DIM.foot+P.sd+2*P.bt-.35;
  const hw=u=>{const e=u>.5?P.et:P.eh,r=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(2*u-1),e)));return (P.wh+(P.wb-P.wh)*ss(.15,.72,u)-P.ww*G(u,.44,.1))*r+.5;};
  const shoeTop=(x,z)=>{const u=(x-P.X0-.3)/(L0-.6);if(u<0||u>1||Math.abs(z)>hw(u))return -99;return Yb+P.tH+(P.Hs-P.tH)*(1-ss(P.i0,P.i1,u));};
  const dress=kind==='dress',cx=dress?-.4:-.6,rxF=(dress?6.7:7.1)+AR*.25,rxB=(dress?6.2:6.6)+AR*.2,rz=(dress?6.4:7)+AR*.25,rT=5.45+AR*.1;
  const yBack=dress?.7:kind==='sneaker'?2.2:1.7,yFront=dress?2.6:kind==='sneaker'?4.9:4.9,HT=8;
  let s=seed*9301+49297;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
  const NF=st==='jeans'?4:st==='press'?1:3,AMP=st==='jeans'?.78:st==='press'?.55:.64,folds=[];
  for(let f=0;f<NF;f++)folds.push({d:(st==='press'?2.6:1.7+f*1.45)+rnd()*.3,a:AMP*(1-f*.16)*(.85+rnd()*.3),p1:rnd()*6.28,p2:rnd()*6.28,w:st==='press'?.95:.5+rnd()*.12});
  const C=28,yb=[];
  for(let i=0;i<C;i++){const th=2*Math.PI*i/C,c=(1+Math.cos(th))/2,x=cx+(Math.cos(th)>0?rxF:rxB)*Math.cos(th),z=rz*Math.sin(th);
    yb.push(Math.max(yBack+(yFront-yBack)*Math.pow(c,1.2),shoeTop(x,z)+.45,shoeTop(x*.92+cx*.08,z*.92)+.45));}   // la orilla nunca se mete en el empeine
  for(let it=0;it<3;it++){const q=yb.slice();for(let i=0;i<C;i++)yb[i]=Math.max(q[i],(q[(i+C-1)%C]+2*q[i]+q[(i+1)%C])/4);}
  // perfil vertical: d = altura sobre la orilla (t de 0 arriba a 1 abajo) y luego el dobladillo hacia adentro
  const D=[];const R=22;for(let j=0;j<=R;j++){const t=j/R;D.push({d:HT*(1-Math.pow(t,.8)),rim:0});}
  D.push({d:-.05,rim:.45},{d:.25,rim:.95},{d:1.7,rim:.95});
  const pos=[],uv=[],wt=[],idx=[],ek=[];
  for(let j=0;j<D.length;j++){const {d,rim}=D[j];
    for(let i=0;i<=C;i++){const th=2*Math.PI*i/C,ii=i%C,co=Math.cos(th),sn=Math.sin(th),front=(1+co)/2;
      const rx=co>0?rxF:rxB,b=ss(.3,HT*.8,d),ecx=cx*(1-b),erx=rx+(rT-rx)*b,erz=rz+(rT-rz)*b;
      let m=1;if(!rim){
        for(const F of folds){const dd=F.d+.5*Math.sin(2*th+F.p1)+.3*Math.sin(3*th+F.p2),ang=st==='press'?Math.pow(Math.max(0,co),1.5):.4+.6*front;
          m+=F.a/erx*ang*(G(d,dd,F.w)-.3*G(d,dd+F.w*1.6,F.w*.8));}
        m-=(st==='press'?.06:.075)*G(d,HT*.72,.7)*Math.pow(Math.max(0,co),2);   // quiebre al frente: la tela se hunde arriba de donde se apoya
        m+=.035*ss(1.1,.5,d);}                                                   // dobladillo cosido (un poco más grueso)
      const rr=1-(rim?rim/erx:0),x=ecx+erx*co*m*rr,z=erz*sn*m*rr,y=yb[ii]+d;
      pos.push(x,y,z);ek.push(rim?.3:.5*(1-ss(2.2,4.8,d)));uv.push(i/C*2,y/6);wt.push(rim?1:1-ss(.4,HT*.98,d));}}
  const CC=C+1;for(let j=0;j<D.length-1;j++)for(let i=0;i<C;i++){const a=j*CC+i,bb=a+CC;idx.push(a,bb,a+1,bb,bb+1,a+1);}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  {const N=g.attributes.normal,i=Math.floor(R/2)*CC;if(N.getX(i)*(pos[i*3]-cx)+N.getZ(i)*pos[i*3+2]<0){for(let q=0;q<idx.length;q+=3){const t=idx[q+1];idx[q+1]=idx[q+2];idx[q+2]=t;}g.setIndex(idx);g.computeVertexNormals();}}   // normales hacia afuera
  const p0=Float32Array.from(g.attributes.position.array),n0=Float32Array.from(g.attributes.normal.array),pi=new Float32Array(p0.length);
  for(let i=0;i<ek.length;i++)for(let a=0;a<3;a++)pi[i*3+a]=p0[i*3+a]+n0[i*3+a]*ek[i];   // contorno: tela inflada hacia afuera, que se pierde arriba dentro de la espinilla
  g.userData={w:new Float32Array(wt),p0,n0,pi,idx};
  M.set(k,g);return g;}
function r3Hem(sh,ft,kind,st,AR,seed,c,L){const T=R3.T,G0=r3HemGeo(kind,st,AR,seed),U=G0.userData,g=G0.clone();g.userData=U;   // copia propia por pierna (se dobla cada cuadro)
  const gi=new T.BufferGeometry();gi.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from(U.pi),3));gi.setIndex(U.idx);
  const m=L._hemM&&L._hemM.c===c?L._hemM.m:(L._hemM={c,m:r3Mat(c,L)}).m,gp=new T.Group(),me=new T.Mesh(g,m),o=new T.Mesh(gi,R3.inkMat);
  me.frustumCulled=o.frustumCulled=false;gp.add(me);gp.add(o);gp.position.copy(ft.position);sh.add(gp);return{g,gi,ft,rx:1e9,rz:1e9};}
// cada cuadro: los vértices de arriba se quedan con la espinilla y los de abajo siguen al pie (rotación relativa del tobillo)
function r3HemUpd(H){const f=H.ft;if(Math.abs(f.rotation.x-H.rx)<1e-4&&Math.abs(f.rotation.z-H.rz)<1e-4&&Math.abs(f.rotation.y-(H.ry||0))<1e-4)return;H.rx=f.rotation.x;H.rz=f.rotation.z;H.ry=f.rotation.y;
  const T=R3.T,q=H.q||(H.q=new T.Quaternion()),qw=H.qw||(H.qw=new T.Quaternion()),I=H.I||(H.I=new T.Quaternion()),v=H.v||(H.v=new T.Vector3());q.setFromEuler(f.rotation);{const an=2*Math.acos(Math.min(1,Math.abs(q.w))),mx=.75;if(an>mx)q.slerp(I.identity(),1-mx/an);}   // tobillo muy doblado: la tela no sigue todo el giro (no se hace globo)
  const g=H.g,U=g.userData,W=U.w,P0=U.p0,N0=U.n0,PI=U.pi,P=g.attributes.position.array,N=g.attributes.normal.array,Q=H.gi.attributes.position.array;let lw=-1;
  for(let i=0,k=0;i<W.length;i++,k+=3){const w=W[i];if(w!==lw){qw.copy(I).slerp(q,w);lw=w;}   // gira w·ángulo (se dobla como tubo, sin encogerse)
    v.set(P0[k],P0[k+1],P0[k+2]).applyQuaternion(qw);P[k]=v.x;P[k+1]=v.y;P[k+2]=v.z;
    v.set(N0[k],N0[k+1],N0[k+2]).applyQuaternion(qw);N[k]=v.x;N[k+1]=v.y;N[k+2]=v.z;
    v.set(PI[k],PI[k+1],PI[k+2]).applyQuaternion(qw);Q[k]=v.x;Q[k+1]=v.y;Q[k+2]=v.z;}
  g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;H.gi.attributes.position.needsUpdate=true;}
function r3ShellGeo(sh,t,ya,yb,yc,P,key){const M=R3.HD||(R3.HD=new Map()),k='S'+[sh.w,sh.d,sh.r,sh.y0,t,ya.toFixed(2),yb.toFixed(2),key].join();if(M.has(k))return M.get(k);
  const T=R3.T,r=sh.r,hw=sh.w/2-r,hd=sh.d/2-r,Yt=sh.y0+sh.h/2-r,Yb=sh.y0-sh.h/2+r,Rt=r+t,PM=1.0,q=new T.Vector3();
  const ring=[],NS=3,NC=9,SD=[[1,0,0,1,hw,hd],[0,1,-1,0,hw,hd],[-1,0,0,-1,hw,hd],[0,-1,1,0,hw,hd]];   // contorno: lado plano + esquina redonda, x4
  for(let qd=0;qd<4;qd++){const [nx,nz,tx,tz]=SD[qd],L=nx?hd:hw,O=nx?hw:hd;
    for(let i=0;i<NS;i++){const u=-1+2*i/NS;ring.push([nx*O+tx*u*L,nz*O+tz*u*L,nx,nz]);}
    const cx=nx+tx,cz=nz+tz,a0=qd*Math.PI/2;for(let i=0;i<NC;i++){const a=a0+Math.PI/2*i/NC;ring.push([Math.sign(cx)*hw,Math.sign(cz)*hd,Math.cos(a),Math.sin(a)]);}}
  const map=y=>{if(y>Yt)return[Yt,Math.asin(Math.min(Math.sin(PM),(y-Yt)/Rt))];return[y,0];};   // abajo cae derecho (no se mete con la curva de la playera)
  yb=Math.min(yb,Yt+Rt*Math.sin(PM));
  const rows=[],n=Math.max(2,Math.ceil((yb-ya)/1.6)),ed=Math.min(.3,(yb-ya)/6);
  rows.push([ya,-.5],[ya,t*.5],[ya+ed,t+.06]);for(let i=1;i<n;i++)rows.push([ya+ed+(yb-ya-2*ed)*i/n,t]);rows.push([yb-ed,t+.06],[yb,t*.5],[yb,-.5]);   // orilla doblada hacia adentro
  const pos=[],NA=ring.length;
  for(const [y,off] of rows){const [by,ph]=map(y),R=r+off,c=Math.cos(ph),Y=by+R*Math.sin(ph);
    for(const [cx,cz,nx,nz] of ring){r3TorsoD(P,cx+nx*R*c,Y,cz+nz*R*c,sh.w/2,sh.d/2,q);pos.push(q.x,q.y-yc,q.z);}}
  const idx=[];for(let i=0;i<rows.length-1;i++)for(let j=0;j<NA;j++){const a=i*NA+j,b=i*NA+(j+1)%NA,c2=a+NA,d=b+NA;idx.push(a,c2,b,b,c2,d);}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  const Pa=g.attributes.position,N=g.attributes.normal;let dot=0;for(let i=3*NA;i<(rows.length-3)*NA;i++)dot+=N.getX(i)*Pa.getX(i)+N.getZ(i)*Pa.getZ(i);   // normales hacia afuera
  if(dot<0){for(let i=0;i<idx.length;i+=3){const a=idx[i+1];idx[i+1]=idx[i+2];idx[i+2]=a;}g.setIndex(idx);g.computeVertexNormals();}
  g.computeBoundingBox();g.computeBoundingSphere();const res={g,ink:r3Inflate(g,.8)};M.set(k,res);return res;}
// manga corta del polo: tubo abierto que sale de abajo del deltoide, siempre más ancho que el brazo (ya no se atraviesan), con bastilla
// de tela doblada (cordón) y la orilla metida hacia el brazo. rA(y) = radio del brazo a esa altura del grupo del hombro.
function r3SleeveGeo(rT,rs,yh,rA,key){const M=R3.HD||(R3.HD=new Map()),k='s'+[rT,rs,yh,key].join();if(M.has(k))return M.get(k);
  const T=R3.T,pts=[[rT*.55,3.2],[rT*.9,1.6],[rT,-.6],[(rT+rs)/2+.15,-4.5]];
  for(let i=1;i<=5;i++){const y=-4.5+(yh+1.3+4.5)*i/5;pts.push([rs-.25*(1-i/5),y]);}
  pts.push([rs+.3,yh+.65],[rs+.32,yh+.15],[rs+.05,yh-.15],[rs-.35,yh-.1],[Math.min(rs-.6,rA(yh)-.45),yh+.35]);   // bastilla y orilla hacia adentro
  const g=new T.LatheGeometry(pts.reverse().map(p=>new T.Vector2(p[0],p[1])),20);g.computeVertexNormals();
  const P=g.attributes.position,N=g.attributes.normal;let dot=0;for(let i=0;i<P.count;i++)dot+=N.getX(i)*P.getX(i)+N.getZ(i)*P.getZ(i);
  if(dot<0){const I=g.index;for(let i=0;i<I.count;i+=3){const a=I.getX(i+1);I.setX(i+1,I.getX(i+2));I.setX(i+2,a);}g.computeVertexNormals();}
  const res={g,ink:r3Inflate(g,.7)};M.set(k,res);return res;}
// ---- cadera, cinturón y bolsillos reales: pelvis esculpida (crestas de la cadera que se abren hacia los trocánteres, glúteos con su
// separación, vientre bajo), cinturón curvo que abraza la cintura con presillas, costuras del pantalón (bolsas delanteras, bragueta,
// costados, canesú y bolsas de atrás) y bolsas de carga del muslo dobladas sobre la pierna (en vez de cajas) ----
const HAIRL={full:[[0,41],[30,40],[52,31],[66,14],[78,3],[86,10],[100,12],[116,-4],[180,-27]],short:[[0,42],[30,42],[50,35],[62,17],[73,1],[79,1],[88,12],[100,12],[116,-2],[180,-22]]};
function r3HairGeo(look,p,flat){const M=R3.HD||(R3.HD=new Map()),k='H'+look+(flat?'f':'');if(M.has(k))return M.get(k);
  const T=R3.T,D=Math.PI/180,CY=12,R=12*p.r,pos=[],col=[],idx=[];let sd=look.length*7+3;
  const rnd=()=>{sd=(sd*16807+11)%2147483647;return sd/2147483647;},rr=(a,b)=>a+(b-a)*rnd(),G=(a,b,s)=>Math.exp(-((a-b)*(a-b))/(2*s*s)),sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  const dir=(az,el)=>new T.Vector3(Math.cos(el*D)*Math.cos(az*D),Math.sin(el*D),Math.cos(el*D)*Math.sin(az*D));
  const surf=(d,off)=>{const v=d.clone().normalize().multiplyScalar(R);r3SculptPt(p,v);const n=new T.Vector3(v.x,(v.y-CY),v.z).normalize();return v.addScaledVector(n,off);};
  const base=new T.Color(HAIRC[look].c),ratio=c=>{const q=new T.Color(c);return[q.r/base.r,q.g/base.g,q.b/base.b];},ONE=[1,1,1],root=ratio(HAIRC[look].root||HAIRC[look].c),fade=ratio(HAIRC[look].fade||HAIRC[look].c),SH=HAIRC[look].shine||1;
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  // casco pegado al cráneo
  const hl=HAIRL[HAIRC[look].line||'full'],line=az=>{for(let i=1;i<hl.length;i++)if(az<=hl[i][0]){const t=(az-hl[i-1][0])/(hl[i][0]-hl[i-1][0]),s=t*t*(3-2*t);return hl[i-1][1]+(hl[i][1]-hl[i-1][1])*s;}return hl[hl.length-1][1];};
  {const NA=48,NE=12,th=HAIRC[look].th||1.1,fd=HAIRC[look].fadeTo||0;   // los anillos siguen la línea del pelo: orilla limpia, sin escalones
    for(let i=0;i<=NE;i++)for(let a=0;a<=NA;a++){const az=-180+a/NA*360,aa=Math.abs(az),ln=line(aa),s=Math.max(0,(i-1)/(NE-1)),el=i?ln+(90-ln)*s:ln-3,e=(el-ln),q=surf(dir(az,Math.min(89.9,el)),i?.05+(th-.05)*sm(0,.16,s):-1.2);
      const st=.86+.22*Math.abs(Math.sin(aa*1.9+Math.sin(el*.2)*1.5)),cl=mix(fade,root,fd?sm(4,fd,e):1);pos.push(q.x,q.y,q.z);col.push(cl[0]*st,cl[1]*st,cl[2]*st);}
    for(let i=0;i<NE;i++)for(let a=0;a<NA;a++){const o=i*(NA+1)+a,b=o+NA+1;idx.push(o,b,o+1,o+1,b,b+1);}}
  const nShell=pos.length/3;
  // un mechón: camino t→punto; sección en lente con raya al centro
  const lock=(path,w,th,o={})=>{const N=o.n||6,S=6,o0=pos.length/3,pt=[],tone=rr(.8,1.18)*(o.tone||1),sh=(o.shine??1)*SH,b=o.band??.42,rt=o.root??.22,tip=o.tip??.12,C=[[-1,-.1],[-.5,.75],[0,.5],[.5,.75],[1,-.1],[0,-.7]];
    for(let i=0;i<=N;i++)pt.push(path(i/N));
    const tan=new T.Vector3(),out=new T.Vector3(),sid=new T.Vector3(),q=new T.Vector3();
    for(let i=0;i<=N;i++){const t=i/N,c=pt[i];tan.copy(pt[Math.min(N,i+1)]).sub(pt[Math.max(0,i-1)]).normalize();out.set(c.x*.9+(o.ox||0),c.y-CY+2,c.z).normalize();sid.crossVectors(tan,out).normalize();out.crossVectors(sid,tan).normalize();
      const ww=w*(tip+(1-tip)*Math.pow(Math.max(0,1-Math.pow(t,o.pw||2.4)),.8))*(.6+.4*sm(0,.25,t)),hh=th*(.35+.65*Math.pow(1-t,.6));
      const cl=mix(root,ONE,sm(rt*.5,rt+.18,t));
      for(let s=0;s<S;s++){q.copy(c).addScaledVector(sid,C[s][0]*ww).addScaledVector(out,C[s][1]*hh);pos.push(q.x,q.y,q.z);
        const e=(s===0||s===4?.68:s===2?.8:s===5?.5:1.1)*tone,l=1+sh*.75*G(t,b,.13)*(s===1||s===3?1:.35);col.push(cl[0]*e*l,cl[1]*e*l,cl[2]*e*l);}}
    for(let i=0;i<N;i++)for(let s=0;s<S;s++){const a=o0+i*S+s,b2=o0+i*S+(s+1)%S,c2=a+S,d2=b2+S;idx.push(a,b2,c2,b2,d2,c2);}
    for(let s=1;s<S-1;s++)idx.push(o0+N*S,o0+N*S+s,o0+N*S+s+1);};
  // mechón que va pegado a la cabeza de A a B (dirección en grados: azimut, elevación), con levantamiento al centro y desplazamiento de la punta
  const F=flat?.35:1,go=(a,b,w,th,o={})=>{const A=dir(a[0],a[1]),B=dir(b[0],b[1]),m=o.mid?dir(o.mid[0],o.mid[1]):null,d=o.d||[0,0,0],l0=(o.l0??1)*(flat?.3:1),l1=(o.l1??1.2)*(flat?.5:1),up=(o.up||0)*F;
    lock(t=>{const v=m?A.clone().multiplyScalar((1-t)*(1-t)).addScaledVector(m,2*t*(1-t)).addScaledVector(B,t*t):A.clone().lerp(B,t);const q=surf(v,l0+(l1-l0)*t+up*Math.sin(Math.PI*Math.min(1,t*(o.pk||1))));const e=Math.pow(t,o.dp||1.8)*F;q.x+=d[0]*e;q.y+=d[1]*e;q.z+=d[2]*e;return q;},w,th,o);};
  const j=x=>rr(-x,x);
  HAIRF[look]({go,lock,surf,dir,rr,j,T,D,line:az=>line(Math.min(180,Math.abs(az))),F});
  const mk=(ps,nI)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(nI);return g;};
  const g=mk(pos,idx);g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();r3WeldN(g);
  const ink=r3Inflate(g,HAIRC[look].ink||.42);ink.deleteAttribute('color');ink.setIndex(idx.filter((_,i)=>idx[i-i%3]>=nShell));   // contorno sólo en los mechones
  const out={g,ink};M.set(k,out);return out;}
function r3Hair(look,c,L,flat){const T=R3.T,G=r3HairGeo(look,HEADP[look],flat),m=r3Mat(c,L),gp=new T.Group();m.vertexColors=true;m.userData.rim=.55;gp.add(new T.Mesh(G.g,m),new T.Mesh(G.ink,R3.inkMat));return gp;}
// color base, raíz, degradado de los lados y brillo de cada peinado
const HAIRC={garnacho:{c:0x8a4a22,root:0x33201a,fade:0x33201a,shine:.7,line:'short'},angel:{c:0x171413,root:0x0e0b0b,shine:2.2},fel:{c:0x1e1714,root:0x120e0c,shine:1.8},
  murillo:{c:0x1a1514,root:0x151111,fade:0x4a382f,fadeTo:34,shine:1.5,line:'short',th:.7},inge:{c:0x1a1517,root:0x100d0f,shine:1.8,line:'full',th:1.3},benja:{c:0x181414,root:0x121010,fade:0x54433a,fadeTo:30,shine:2,line:'short',th:.6},
  luis:{c:0x1b1818,root:0x141212,fade:0x40342f,fadeTo:32,shine:1.8,line:'short',th:.8},samuel:{c:0x1f1814,root:0x17120f,fade:0x33271f,fadeTo:22,shine:2.2,th:.9},ricardo:{c:0x1b1613,root:0x141012,fade:0x3a2c25,fadeTo:26,shine:1.7,line:'short',th:.9}};
const HAIRF={
  // copete cobre: lados cortos con raíz oscura; arriba mechones con volumen que nacen en la coronilla, suben y caen de lado sobre la frente
  garnacho({go,rr,j,line}){
    for(const s of[-1,1])for(let i=0;i<8;i++){const az=s*(58+i*16);go([az+j(3),44+j(3)],[az+s*rr(2,8),line(az)+rr(5,11)],2.5,.8,{l0:1.2,l1:.8,root:.95,shine:.2,n:4});}
    for(let i=0;i<9;i++){const az=-180+(i-4)*17+j(3);go([az*.98,72],[az+j(6),34+j(6)],3,1.2,{l0:1.2,l1:1.4,up:1.5,root:.1,n:5});}                    // coronilla hacia atrás
    for(const s of[-1,1])for(let i=0;i<5;i++){const az=s*(62+i*16);go([az+s*20,76],[az+j(4),40+j(5)],3,1.3,{l0:3,l1:1.8,up:1.2,root:.1,n:5});}       // lados del copete
    for(let i=0;i<8;i++){const z=-1+i/7*2;go([180-z*78,60+j(5)],[z*50+j(4),50+j(4)],2.9,1.5,{mid:[z*70,88],l0:1.4,l1:3.6,up:3,n:7,d:[1.5,1.2,1],root:.05,band:.5});}   // capa de arriba hacia el frente
    for(let i=0;i<9;i++){const z=-1+i/8*2;go([z*66,66+j(4)],[z*46+7+j(4),33+j(5)],2.5,1.4,{l0:3,l1:2,up:3.2+rr(-.6,.8),pk:.9,d:[2.2,-.6,1.8],root:.05,band:.38,pw:2});}   // copete que se levanta y cae
    for(let i=0;i<5;i++)go([-34+i*18,58],[-26+i*18+j(5),40+j(4)],1.5,1,{l0:4.6,l1:5,up:2.2,d:[3,1.2,2],root:0,band:.5,pw:1.6,tone:1.12});},                          // puntas sueltas
  // lacio negro: cae de la coronilla a los lados y a la nuca; fleco derecho sobre la frente
  angel({go,rr,j,line}){
    for(let i=0;i<13;i++){const az=100+i*160/12;go([az,48],[az+j(3),line(az>180?360-az:az)+rr(-1,5)],2.9,.9,{l0:1.5,l1:.9,n:5,shine:.3,pw:4});}
    for(let i=0;i<17;i++){const az=78+i*204/16;go([az,82],[az+j(3),rr(12,24)],3.1,1.1,{l0:2.4,l1:1.9,up:1.1,n:7,band:.5,pw:3.4});}
    for(const s of[-1,1])for(let i=0;i<4;i++)go([s*(50+i*9),66],[s*(56+i*9)+j(2),rr(12,18)+(i===0?8:0)],2.1,.9,{l0:2.4,l1:1.6,up:.9,n:6,band:.42,pw:3});   // sienes
    for(let i=0;i<11;i++){const z=-1+i/10*2;go([z*88,80],[z*50+3+j(2),rr(25,31)+Math.abs(z)*3],2.1,.95,{mid:[z*52,62],l0:2.8,l1:1.7,up:1.7,n:8,band:.52,pw:3,d:[.6,0,0]});}   // fleco
    for(let i=0;i<5;i++)go([-34+i*17,66],[-30+i*17+j(4),rr(23,28)],1.1,.7,{l0:3.4,l1:2.3,up:1.3,n:6,band:.45,pw:2,shine:1.2});},
  // despeinado con volumen: puntas hacia arriba y al frente, nuca con picos
  fel({go,rr,j,line}){
    for(let i=0;i<13;i++){const az=74+i*212/12,a=az>180?360-az:az;go([az,46],[az+j(4),line(a)+rr(1,7)],2.9,1.1,{l0:1.6,l1:1.4,n:5,shine:.4});}
    for(let i=0;i<13;i++){const az=70+i*220/12;go([az,76],[az+j(6),rr(24,36)],3,1.5,{l0:1.2,l1:2.6,up:1.9,d:[-1.2,-.6,0],n:6,band:.45});}
    for(let i=0;i<8;i++){const z=-1+i/7*2;go([180-z*80,64+j(4)],[z*48+j(5),44+j(5)],2.7,1.6,{mid:[z*74,88],l0:1.3,l1:3.2,up:3,n:7,d:[3.4,2.2,z*1.6],band:.45,pw:1.8});}
    for(let i=0;i<7;i++){const z=-1+i/6*2;go([z*56,56],[z*44+j(5),30+j(4)],2,1.1,{l0:2.4,l1:2,up:2,d:[1.6,-.4,z],band:.4,pw:1.8});}},
  // corto de barbería: textura chica peinada al frente
  murillo({go,rr,j}){
    for(let r=0;r<4;r++)for(let i=0;i<8;i++){const z=-1+(i+(r%2)*.5)/7.5*2,e=[86,72,60,50][r];go([z*[150,96,68,56][r],e+j(3)],[z*[70,60,50,44][r]+j(4),e-rr(17,22)-(r===0?4:0)+(r===3?4:0)],2.1,.9,{l0:.9,l1:1.4,up:.7,n:4,band:.45});}
    for(let i=0;i<9;i++){const az=-180+(i-4)*22;go([az,76],[az+j(4),50+j(4)],2.8,.8,{l0:.9,l1:.8,up:.4,n:4});}},
  // chino: rizos apretados
  inge({lock,surf,dir,rr,j,T,line,F}){const curl=(az,el,r,h)=>{const d=dir(az,el),c=surf(d,h),n=c.clone().sub(new T.Vector3(0,12,0)).normalize(),u=new T.Vector3(-n.z,.2,n.x).cross(n).normalize(),v=n.clone().cross(u),a0=rr(0,6.28),dr=rnd2()?1:-1;
      lock(t=>{const a=a0+dr*t*5.4,q=r*(1-.35*t);return c.clone().addScaledVector(u,Math.cos(a)*q).addScaledVector(v,Math.sin(a)*q).addScaledVector(n,(t-.3)*1.5*F);},.95,.95,{n:8,band:.5,tip:.45,root:0});},rnd2=()=>rr(0,1)>.5;
    for(const[el,n]of[[84,3],[66,9],[47,14]])for(let i=0;i<n;i++)curl(i/n*360+el+j(5),el+j(4),rr(1.7,2.2),1.5+1.1*F);
    for(let i=0;i<13;i++){const az=76+i*208/12,a=az>180?360-az:az;curl(az,Math.max(line(a)+8,28)+j(3),1.7,1.6);if(a>112)curl(az+6,Math.max(line(a)+7,8)+j(3),1.6,1.3);}},
  // undercut: lados rasurados, arriba largo peinado de lado
  benja({go,rr,j}){
    for(let i=0;i<9;i++){const x=i/8;go([-60-x*78,56+j(2)],[58+x*52+j(4),40+j(4)],2.7,1.5,{mid:[-20+x*200,88],l0:1.6,l1:2.2,up:2.6,d:[.6,-.6,1.2],n:8,band:.45});}
    for(let i=0;i<7;i++){const z=-1+i/6*2;go([-54+i*7,55+j(2)],[10+i*11+j(3),38+j(3)],2.1,1.4,{mid:[-26+i*12,66],l0:2,l1:2.4,up:3,d:[1.8,-.2,1.6],n:7,band:.42,pw:2});}
    for(let i=0;i<6;i++)go([-130-i*17,64],[-140-i*18+j(4),44+j(3)],2.7,1.1,{l0:1.6,l1:1,up:.7,n:5});},
  // corto con volumen arriba
  luis({go,rr,j}){
    for(let i=0;i<9;i++){const az=-180+(i-4)*21;go([az,78],[az+j(4),42+j(4)],3,1.2,{l0:1.8,l1:1,up:1,n:5});}
    for(const s of[-1,1])for(let i=0;i<4;i++)go([s*(74+i*18),74],[s*(60+i*18)+j(3),44+j(3)],2.7,1.2,{l0:1.9,l1:1.2,up:1.1,n:5});
    for(let i=0;i<8;i++){const z=-1+i/7*2;go([180-z*75,62],[z*50+j(4),50+j(3)],2.6,1.4,{mid:[z*70,88],l0:1.1,l1:2.6,up:2.4,n:7,d:[1.2,1.2,.8],band:.5});}
    for(let i=0;i<8;i++){const z=-1+i/7*2;go([z*56-4,60],[z*46+5+j(4),41+j(3)],2,1.2,{l0:2.4,l1:2.2,up:2,d:[1.6,.8,1],band:.4,pw:2});}},
  // peinado hacia atrás: mechones largos de la frente a la nuca
  samuel({go,rr,j,line}){
    for(let i=0;i<13;i++){const z=-1+i/12*2,az=z*56;go([az,line(az)+3],[z>=0?180-z*62+j(2):-180-z*62+j(2),30+j(6)],2.1,1.05,{mid:[z*84,86-Math.abs(z)*34],l0:1.1,l1:1.4,up:2.1-Math.abs(z)*.7,pk:.9,n:9,band:.3,pw:4,root:.05});}
    for(const s of[-1,1])for(let i=0;i<4;i++)go([s*(58+i*5),34-i*7],[s*(150+i*8),14-i*7+j(3)],2,.8,{mid:[s*104,40-i*9],l0:1,l1:1,up:.7,n:7,band:.3,pw:4,root:.05});
    for(let i=0;i<8;i++){const az=126+i*108/7;go([az,34],[az+j(3),line(az>180?360-az:az)+rr(2,6)],2.8,.8,{l0:1.4,l1:.8,n:4,shine:.4,pw:3.5});}},
  // corto con copete parado
  ricardo({go,rr,j}){
    for(let i=0;i<9;i++){const az=-180+(i-4)*21;go([az,78],[az+j(4),38+j(4)],3,1.1,{l0:1.6,l1:1,up:.8,n:5});}
    for(const s of[-1,1])for(let i=0;i<5;i++)go([s*(62+i*17),72],[s*(62+i*17)+j(3),40+j(4)],2.7,1.1,{l0:1.6,l1:1.1,up:.9,n:5});
    for(let i=0;i<7;i++){const z=-1+i/6*2;go([180-z*75,64],[z*56+j(5),58+j(5)],2.5,1.3,{mid:[z*72,88],l0:1,l1:2.4,up:1.8,d:[.4,1.6+rr(0,1.2),z*.8],n:6,band:.5,pw:2});}
    for(let r=0;r<2;r++)for(let i=0;i<8;i++){const z=-1+(i+r*.5)/7.5*2;go([z*[62,52][r]+j(4),[62,50][r]+j(3)],[z*[50,44][r]+j(6),[47,38][r]+j(3)],rr(1.7,2.3),1.3,{l0:1,l1:1.8,up:1,d:[1.5+rr(0,.8),3+rr(-1,1.4)-Math.abs(z),z*1.2],dp:1.4,n:5,band:.5,pw:1.7});}}
};
const BODY=f=>f.def.body||{h:1,w:1};
const FEL_POSES={
  stand:{hip:[0,-80],neck:[12,-134],head:[18,-154],fe:[28,-106],fh:[36,-84],be:[0,-104],bh:[-4,-80],fk:[22,-40],ff:[30,0],bk:[-14,-40],bf:[-26,0]},
  crouch:{hip:[-4,-46],neck:[16,-94],head:[22,-113],fe:[34,-70],fh:[44,-56],be:[10,-66],bh:[14,-50],fk:[30,-30],ff:[26,0],bk:[-22,-24],bf:[-16,0]},
  claw:{fe:[50,-124],fh:[82,-126],neck:[16,-136]},
  yami:{hip:[-2,-72],neck:[22,-120],head:[30,-138],fe:[46,-90],fh:[74,-30],be:[-6,-112],bh:[-24,-132],fk:[30,-36],ff:[40,0],bk:[-20,-34],bf:[-36,0]},
  oni:{hip:[0,-86],neck:[6,-140],head:[8,-160],fe:[18,-168],fh:[24,-206],be:[-10,-110],bh:[-18,-92],fk:[22,-58],ff:[14,-30],bk:[-8,-46],bf:[-14,-8]},
  claw1:{fe:[50,-128],fh:[86,-120],neck:[20,-134],head:[28,-152],bh:[-8,-96]},
  claw2:{be:[46,-112],bh:[82,-104],fe:[14,-104],fh:[8,-86],neck:[20,-132],head:[28,-150]},
  claw3:{fe:[44,-172],fh:[74,-148],be:[30,-152],bh:[58,-136],neck:[22,-138],head:[30,-156],fk:[30,-50],ff:[34,-14]}
};
const P={
  stand:{hip:[0,-84],neck:[4,-138],head:[8,-158],fe:[22,-112],fh:[32,-134],be:[6,-108],bh:[20,-126],fk:[16,-42],ff:[22,0],bk:[-10,-42],bf:[-18,0]},
  crouch:{hip:[-4,-46],neck:[12,-96],head:[18,-115],fe:[30,-72],fh:[38,-92],be:[14,-66],bh:[26,-84],fk:[30,-32],ff:[24,0],bk:[-22,-26],bf:[-14,0]},
  jab:{fe:[50,-126],fh:[84,-122],neck:[10,-138],head:[14,-157],bh:[14,-120]},
  kick:{neck:[-10,-136],head:[-16,-154],fk:[52,-80],ff:[104,-72],fh:[10,-124]},
  cjab:{fe:[50,-76],fh:[82,-70],neck:[18,-94]},
  strong:{fe:[54,-128],fh:[98,-126],neck:[20,-136],head:[26,-154],be:[2,-110],bh:[10,-118],fk:[26,-42],ff:[34,0]},
  short:{fk:[44,-46],ff:[94,-42],neck:[-4,-136],head:[-8,-155]},
  mkick:{fk:[46,-72],ff:[98,-86],neck:[-8,-136],head:[-12,-155]},
  cstrong:{fe:[34,-112],fh:[40,-150],neck:[18,-98],head:[24,-117]},
  cshort:{hip:[-6,-40],fk:[44,-18],ff:[92,-10],neck:[4,-92],head:[8,-110]},
  airp:{fe:[40,-112],fh:[72,-102]},
  sweep:{hip:[-8,-34],neck:[-14,-80],head:[-18,-98],fk:[50,-22],ff:[108,-14],fe:[0,-50],fh:[-10,-20],bk:[-20,-14],bf:[-32,0]},
  sp:{fe:[40,-124],fh:[64,-124],be:[34,-112],bh:[60,-114],neck:[12,-138]},
  air:{hip:[0,-80],neck:[0,-134],head:[2,-154],fk:[24,-62],ff:[10,-34],bk:[-8,-56],bf:[-22,-36]},
  airkick:{fk:[44,-62],ff:[78,-46],neck:[-12,-130],head:[-18,-148]},
  hit:{neck:[-18,-134],head:[-28,-150],fh:[-4,-110],bh:[-14,-100],fe:[6,-112]},
  block:{fe:[26,-120],fh:[30,-146],be:[22,-104],bh:[30,-124]},
  cblock:{fe:[34,-80],fh:[36,-102],be:[28,-66],bh:[36,-84]},
  down:{hip:[-6,-14],neck:[-56,-14],head:[-78,-16],fe:[-40,-4],fh:[-20,0],be:[-60,-4],bh:[-84,-2],fk:[24,-22],ff:[56,-6],bk:[22,-8],bf:[54,0]}
};
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function mix(base,over,t){const r={};for(const k in base)r[k]=over&&over[k]?lerp(base[k],over[k],t):base[k];return r;}
const base0=(f,G)=>G('stand');
function r3Size(){const res=Math.max(1.5,Math.min(3,(DPRK||1)*1.15));if(Math.abs(res-R3.res)>.05){R3.res=res;R3.gl.setSize(Math.round(R3.CW*res),Math.round(R3.CH*res),false);}}
// ---- contacto y oclusión: oclusores analíticos (esferas y franjas bajo orillas) pegados al esqueleto; el shader oscurece lo que queda tapado, sin geometría nueva ----
const R3RIM=`
  { vec3 vd=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
    float ndv=clamp(dot(normal,vd),0.,1.),fr=1.-ndv;
    float up=normal.y*.5+.5;                                   // arriba = más luz del cielo, abajo = oclusión
    outgoingLight*=mix(.82,1.04,smoothstep(.0,.9,up));
    { vec3 vp=-vViewPosition;float ao=0.;                                                     // contacto y oclusión: esferas que siguen al esqueleto (muslos, entrepierna, brazos, manos, pecho, cabeza)
      for(int i=0;i<11;i++){vec4 s=uOcc[i];vec3 d=s.xyz-vp;float l2=max(dot(d,d),.01);ao+=min(1.,s.w*s.w/l2)*clamp(dot(normal,d*inversesqrt(l2)),0.,1.);}
      ao*=.8;
      if(uNoBand<.5)for(int j=0;j<2;j++){vec4 c=uBand[j*2],u=uBand[j*2+1];if(u.w<=0.)continue;   // franja bajo la orilla del chaleco y bajo el cinturón
        vec3 q=vp-c.xyz;float hb=-dot(q,u.xyz),rad=length(q+hb*u.xyz);
        ao+=.55*smoothstep(-.4,.5,hb)*(1.-smoothstep(.5,u.w,hb))*(1.-smoothstep(c.w*.82,c.w*1.1,rad))*(.62+.38*max(0.,dot(normal,u.xyz)));}
      outgoingLight*=1.-min(ao,.55)*mix(1.,.8,uSkin); }
    float side=clamp(dot(normal,normalize(vec3(-.75,.35,-.2)))*.5+.62,0.,1.);
    float rim=smoothstep(.48,.74,fr)*side;
    vec3 rimC=mix(vec3(.62,.78,1.),vec3(1.,.74,.56),uSkin);
    outgoingLight+=rimC*rim*uRim*.42;
    outgoingLight+=diffuseColor.rgb*vec3(.30,.07,.02)*uSkin*smoothstep(.25,.75,fr);           // dispersión roja en orillas
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.05,.97,.93),uSkin*.6);              // subtono cálido
    if(uRefl>0.){                                                                             // cinta reflejante: devuelve la luz hacia la cámara, con micro-esferas que destellan
      float bead=fract(sin(dot(floor(vViewPosition.xy*.62),vec2(12.9898,78.233)))*43758.5453);
      float ret=.62+.62*pow(ndv,2.);
      vec3 tint=diffuseColor.rgb/max(.001,max(max(diffuseColor.r,diffuseColor.g),diffuseColor.b));
      vec3 tape=mix(vec3(.86,.9,.97),tint,.25)*ret+vec3(1.)*step(.93,bead)*.45*ndv;
      outgoingLight=mix(outgoingLight,max(outgoingLight*1.08,tape),uRefl)+vec3(1.,1.,.94)*smoothstep(.86,1.,ndv)*.28*uRefl;
    }
    if(uMetal>0.){                                                                            // metal: contraste fuerte y destello duro de la luz
      vec3 H=normalize(uKey+vd);float sp=pow(max(dot(normal,H),0.),42.);
      outgoingLight=mix(outgoingLight,outgoingLight*(.45+.9*up),uMetal*.7)+vec3(1.,.98,.94)*sp*uMetal*.95;
    }
  }
  #include <output_fragment>`;
// reacción de carne y ropa al recibir golpe: onda amortiguada en el vertex shader (sin geometría nueva) — hundimiento en el punto del golpe y ondas que se abren desde ahí; mismo campo para la pieza y su contorno de tinta
function r3Mat(c,list){const m=new R3.T.MeshToonMaterial({color:c,gradientMap:R3.grad});
  m.onBeforeCompile=sh=>{sh.uniforms.uSkin={value:m.userData.skin?1:0};sh.uniforms.uRim={value:m.userData.rim??1};sh.uniforms.uRefl={value:m.userData.refl||0};sh.uniforms.uMetal={value:m.userData.metal||0};sh.uniforms.uKey={value:R3.keyV||new R3.T.Vector3(0,.5,.8)};sh.uniforms.uOcc=m.userData.occS||R3.occ0S||(R3.occ0S={value:new Float32Array(44)});sh.uniforms.uBand=m.userData.occB||R3.occ0B||(R3.occ0B={value:new Float32Array(16)});sh.uniforms.uNoBand={value:m.userData.noBand?1:0};m.userData.sh=sh;
    sh.fragmentShader='uniform vec4 uOcc[11];\nuniform vec4 uBand[4];\nuniform float uNoBand;\nuniform float uSkin;\nuniform float uRim;\nuniform float uRefl;\nuniform float uMetal;\nuniform vec3 uKey;\n'+sh.fragmentShader.replace('#include <output_fragment>',R3RIM);r3ImpVS(sh);};
  m.customProgramCacheKey=()=>'r3rim4';list.push(m);return m;}
function r3Part(geo,c,list,ink=1.6,sz=null){const T=R3.T,gp=new T.Group(),m=new T.Mesh(geo,r3Mat(c,list));gp.add(m);
  if(ink){const o=new T.Mesh(geo,R3.inkMat);geo.computeBoundingBox();const b=geo.boundingBox,s=new T.Vector3();b.getSize(s);
    o.scale.set((s.x+ink*2)/s.x,(s.y+ink*2)/s.y,(s.z+ink*2)/s.z);o.position.copy(b.getCenter(new T.Vector3())).multiplyScalar(-(o.scale.x-1)*0);gp.add(o);}
  return gp;}
const r3Cap=(r,len,c,L,ink=1.2)=>r3Part(new R3.T.CapsuleGeometry(r,Math.max(.1,len),5,12),c,L,ink);
// caja redondeada: esquinas suaves y normales continuas (sin aristas duras de polígono)
function rbGeo(w,h,d,r){const k=w+','+h+','+d+','+r,M=R3.RB||(R3.RB=new Map());let g=M.get(k);if(g)return g;
  const T=R3.T,sg=3;g=new T.BoxGeometry(w,h,d,sg,sg,sg);const P=g.attributes.position,N=g.attributes.normal,v=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3();
  const hw=w/2-r,hh=h/2-r,hd=d/2-r;
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);c.set(Math.max(-hw,Math.min(hw,v.x)),Math.max(-hh,Math.min(hh,v.y)),Math.max(-hd,Math.min(hd,v.z)));
    n.copy(v).sub(c);if(n.lengthSq()>1e-8){n.normalize();v.copy(c).addScaledVector(n,r);P.setXYZ(i,v.x,v.y,v.z);N.setXYZ(i,n.x,n.y,n.z);}}
  P.needsUpdate=N.needsUpdate=true;M.set(k,g);return g;}
const r3Refl=g=>{(g.material||g.children[0].material).userData.refl=1;return g;};    // marca la pieza como cinta reflejante
const r3Metal=g=>{(g.material||g.children[0].material).userData.metal=1;return g;};   // marca la pieza como metal (hebillas, argollas)
// hebilla de arnés: marco metálico + pasador (geometría compartida por tamaño)
function r3Buckle(L,x,y,z,par){const fr=r3Metal(r3Box(1.4,3.6,5.6,0x9ea4ac,L,.5,.5));fr.position.set(x,y,z);par.add(fr);
  const bar=r3Metal(r3Box(1.6,.9,4.2,0x5d636b,L,0,.3));bar.position.set(x+.25,y,z);par.add(bar);return fr;}
const r3Box=(w,h,d,c,L,ink,rad)=>{const m=Math.min(w,h,d),r=rad!=null?rad:m>=12?Math.min(m*.4,10):Math.min(3.6,m*.32);return r3Part(r>.25?rbGeo(w,h,d,Math.min(r,m/2-.01)):new R3.T.BoxGeometry(w,h,d),c,L,ink);};
const r3Sph=(r,c,L,ink)=>r3Part(new R3.T.SphereGeometry(r,16,11),c,L,ink);
const r3Cone=(r,h,c,L,ink=.9)=>r3Part(new R3.T.ConeGeometry(r,h,8),c,L,ink);
const r3Cyl=(r,h,c,L,ink)=>r3Part(new R3.T.CylinderGeometry(r,r,h,14),c,L,ink);
// ---- cabeza esculpida: cráneo, mandíbula, mentón, pómulos y ceja según cada persona (en vez de una esfera) ----
const HEADP={ricardo:{age:.45,smile:1,r:1.04,jaw:1.06,chin:.7,cheek:1.02,brow:.55,len:1,ht:1,wid:1.06},samuel:{age:.45,frown:.3,r:1,jaw:.95,chin:.85,cheek:.8,brow:.5,len:1.02,ht:1,wid:.97},luis:{age:.5,smile:.8,r:1.06,jaw:1.04,chin:.55,cheek:1,brow:.55,len:1,ht:.98,wid:1.07},garnacho:{age:.4,smile:.6,r:1,jaw:.86,chin:.85,cheek:.6,brow:.5,len:1,ht:1.02,wid:.95},fel:{age:.2,frown:.5,r:1,jaw:.84,chin:.9,cheek:.55,brow:.45,len:1,ht:1.03,wid:.95},murillo:{age:.75,frown:1,r:1.05,jaw:1,chin:.6,cheek:.8,brow:.9,len:1.02,ht:1,wid:1.03},
  emmanuel:{age:1,frown:.8,r:1.025,jaw:.95,chin:.7,cheek:.7,brow:.8,len:1.03,ht:1,wid:1.02},inge:{age:.7,frown:.4,r:1.04,jaw:1.06,chin:.3,cheek:1.05,brow:.5,len:1,ht:.98,wid:1.06},
  benja:{age:.6,frown:.3,r:1.04,jaw:1,chin:.55,cheek:.9,brow:.95,len:1.02,ht:1,wid:1.04},angel:{r:1,jaw:.8,chin:.95,cheek:.45,brow:.3,len:.98,ht:1,wid:.95}};
function r3SculptPt(p,v){const G=(a,b,s)=>Math.exp(-((a-b)*(a-b))/(2*s*s)),R=12*p.r;const nx=v.x/R;
  let x=v.x*.95*p.len,y=12+v.y*1.12*p.ht,z=v.z*.92*p.wid;const front=Math.max(0,nx);
  const low=Math.max(0,Math.min(1,(9-y)/10));z*=1-low*(1-p.jaw)*(.55+.45*front);if(nx<0)x*=1-low*.38;   // mandíbula y nuca
  x+=p.chin*G(y,3,2.3)*Math.pow(front,3)*2.3;                                                         // mentón
  x+=p.brow*G(y,16.3,1.3)*Math.pow(front,2)*1.3*(G(z,4.6,3)+G(z,-4.6,3));                            // arco de la ceja
  for(const s of[-1,1]){const g=G(y,11,1.8)*G(z,s*7.2,2);x+=p.cheek*g*1.1;z+=s*p.cheek*g*.55;}         // pómulos
  if(nx<-.2&&y>11)x*=1.04;z*=1-.05*G(y,17,2.5);                                                      // nuca y sienes
  // marcas de expresión y edad (p.age 0 = cara lisa … 1 = marcadas; p.frown = entrecejo; p.smile = surco de sonrisa más hondo); R3.cr = qué tan hondo queda el surco (oscurece el fondo)
  const F2=front*front;let cr=0;if(F2>.02){const a=p.age||0,sm=p.smile||0;let g;
    g=F2*.3*G(y,8.5,.75)*G(z,0,.6);x-=g;cr+=g*.5;                                                       // surco del filtrum (bajo la nariz)
    g=F2*(.5+.3*a)*G(y,4.6,.55)*G(z,0,2.3);x-=g;cr+=g;                                                  // pliegue bajo el labio (mentón)
    for(const sd of[-1,1]){const az=sd*z;if(az<=0)continue;
      const dy=-4.5,dz=1.5+sm*.35,ln=Math.hypot(dy,dz),t=Math.max(0,Math.min(1,((y-9.8)*dy+(az-2.5)*dz)/(ln*ln)));
      const ry=y-(9.8+t*dy),rz=az-(2.5+t*dz),sg=(ry*dz-rz*dy)/ln,dd=Math.hypot(ry,rz),fd=G(t,.45,.38)*(.25+.75*a+.5*sm);   // pliegue nasolabial (de la aleta de la nariz a la comisura)
      g=F2*fd*1.05*G(dd,0,.6);x-=g;cr+=g;x+=F2*fd*.7*G(sg,1.1,.65)*(sg>0?1:.3);                            // surco + mejilla que lo monta
      g=F2*(.25+.5*a)*G(y,6.2,.55)*G(az,3.3+sm*.25,.5);x-=g;cr+=g;                                         // hoyuelo de la comisura
      x+=F2*a*.55*G(y,11.75,.5)*G(az,4.9,1.5);g=F2*a*.6*G(y,10.9,.45)*G(az,4.9,1.5);x-=g;cr+=g;             // bolsa bajo el ojo y ojera
      g=F2*a*.45*G(y,13.6,1.1)*G(az,7.75,.5);x-=g;cr+=g*.7;}                                             // patas de gallo (rabillo del ojo)
    g=F2*a*.42*(G(y,19.2,.45)+.8*G(y,20.9,.45))*G(z,0,4.4);x-=g;cr+=g;                                   // líneas de la frente
    g=F2*(p.frown||0)*.55*G(y,16,1)*(G(z,1.15,.5)+G(z,-1.15,.5));x-=g;cr+=g;}                           // entrecejo fruncido
  R3.cr=cr;
  return v.set(x,y,z);}
function r3HeadGeo(p){const M=R3.HD||(R3.HD=new Map()),k='h'+JSON.stringify(p);if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(12*p.r,60,46),P=g.attributes.position,v=new T.Vector3();
  const cl=new Float32Array(P.count*3);
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);r3SculptPt(p,v);P.setXYZ(i,v.x,v.y,v.z);const c=1-Math.min(.3,R3.cr*.42);cl[i*3]=c;cl[i*3+1]=c*.97;cl[i*3+2]=c*.96;}   // fondo de los surcos un poco más oscuro (oclusión horneada)
  g.setAttribute('color',new T.BufferAttribute(cl,3));g.computeVertexNormals();M.set(k,g);return g;}
// barba que sigue la quijada: una capa sobre la cabeza esculpida; lo que no es barba se mete dentro del cráneo
function r3BeardGeo(p,kind,th){const M=R3.HD||(R3.HD=new Map()),k='b'+kind+th+JSON.stringify(p);if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(12*p.r,56,42),P=g.attributes.position,v=new T.Vector3(),c=new T.Vector3(0,10,0),d=new T.Vector3();
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);r3SculptPt(p,v);const x=v.x,y=v.y,az=Math.abs(v.z);
    const hole=y>5.1&&y<7.3&&az<3.4&&x>7;
    const keep=kind==='scalp'?(x<7.5&&y>14.2-Math.max(0,-x)*.5)||(x<-3&&y>6):!hole&&(kind==='full'?x>-3&&(y<9.4||(az>9&&y<14&&x<5)):kind==='candado'?x>4&&((y<9.2&&az<4.6)||(y<4.8&&az<6.2)):x>5&&y<4.8&&az<4.2);
    d.copy(v).sub(c);const L=d.length();
    if(keep)v.copy(c).addScaledVector(d,(L+th)/L);else v.copy(c).addScaledVector(d,.8);
    P.setXYZ(i,v.x,v.y,v.z);}
  g.computeVertexNormals();M.set(k,g);return g;}
// nariz con forma: puente angosto, punta y aletas
function r3NoseGeo(w,h,d){const M=R3.HD||(R3.HD=new Map()),k='n'+w+h+d;if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(1,14,12),P=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const t=(v.y+1)/2,bot=Math.max(0,1-t*1.8);
    let x=v.x*(w/2)*(v.x>0?(.55+.6*(1-t)):.6),y=v.y*(h/2),z=v.z*(d/2)*(.45+.55*(1-t))*(1+.35*bot);
    if(v.y<-.55)y=-(h/2)*(.55+(-.55-v.y)*.35);if(v.x>0)x+=.35*w*Math.max(0,.4-Math.abs(t-.22))*1.2;
    P.setXYZ(i,x,y,z);}g.computeVertexNormals();M.set(k,g);return g;}
// oreja esculpida: hélix (orilla enrollada), antihélix, concha hundida, trago y lóbulo; inclinada hacia atrás. 2 geometrías compartidas por tamaño (izq./der.)
function r3EarGeo(R,sd){const M=R3.HD||(R3.HD=new Map()),k='e'+R+sd;if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(1,18,14),P=g.attributes.position,G=(a,b,w)=>Math.exp(-((a-b)*(a-b))/(2*w*w));
  for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const r=Math.min(1,Math.hypot(x,y));
    const w=.78+.24*y-(y<-.55?.25*(-.55-y):0);                                            // más ancha arriba, lóbulo angosto
    let nx=x*w+(y<-.4?.12*(-.4-y):0),ny=y;
    let nz=z>0?(.22+.95*G(r,.86,.11)*(y>-.6?1:.55)+.42*G(r,.52,.08)*(y>-.15&&x<.35?1:0)          // hélix + antihélix
        +.5*G(x,.62,.12)*G(y,-.05,.16)                                                     // trago
        +(y<-.62?.55*(-.62-y):0))*Math.min(1,z*3.2)                                        // lóbulo carnoso
      :z*.38;                                                                               // dorso pegado a la cabeza
    P.setXYZ(i,nx*.62*R,ny*1.2*R,nz*.55*R);}
  if(sd<0){g.scale(1,1,-1);const I=g.index;for(let i=0;i<I.count;i+=3){const a=I.getX(i+1);I.setX(i+1,I.getX(i+2));I.setX(i+2,a);}}
  g.computeVertexNormals();M.set(k,g);return g;}
// deltoide esculpido: capa redondeada sobre la articulación (acromion) que baja en gota hasta la inserción a media altura del brazo,
// cabeza anterior más llena, lado de afuera abombado y lado del torso aplanado. 2 geometrías compartidas por tamaño (cercano/lejano)
function r3DeltGeo(r,sd){const M=R3.HD||(R3.HD=new Map()),k='d'+r.toFixed(2)+sd;if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(1,20,16),P=g.attributes.position,G=(a,b,w)=>Math.exp(-((a-b)*(a-b))/(2*w*w)),ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);
    const dn=Math.max(0,-y),tap=1-.58*Math.pow(ss(0,1,dn),1.25);                         // se afila hacia la inserción (forma de gota)
    let X=x*tap*(x>0?1.1+.08*G(y,-.15,.45):.94),Z=z*tap*(z>0?1.14:.8),Y=y>0?y*.86:y*2.05;   // cabeza anterior, lado de afuera y lado del torso
    Z+=.42*G(y,-.25,.35)*Math.max(0,z);                                                     // abombado lateral (cabeza media)
    X-=.18*G(y,.75,.3)*(x<0?1:0);                                                           // corte posterior más plano
    Z+=.22*ss(.3,1,dn);X+=.1*ss(.3,1,dn);                                                   // la punta baja hacia afuera y al frente (inserción en el húmero)
    P.setXYZ(i,X*r,Y*r,Z*r);}
  if(sd<0){g.scale(1,1,-1);const I=g.index;for(let i=0;i<I.count;i+=3){const a=I.getX(i+1);I.setX(i+1,I.getX(i+2));I.setX(i+2,a);}}
  g.computeVertexNormals();M.set(k,g);return g;}
// trapecio esculpido: pendiente continua del cuello al hombro (alto junto al cuello, baja hacia el acromion), más volumen por la espalda que por el frente
function r3TrapGeo(W){const M=R3.HD||(R3.HD=new Map()),k='t'+W.toFixed(3);if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(1,24,12),P=g.attributes.position,ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),Z=z*15*W,az=Math.abs(Z);
    const h=1.1+4.6*(1-ss(3.5,15*W,az));                                                    // altura: sube hacia el cuello
    const X=x>0?x*(5.6+.8*ss(6,14,az)):x*(8+.6*(1-ss(4,14,az)));                            // frente (clavícula) más delgado, espalda más llena
    const Y=y>0?y*h*(x<0?1.08:.9):y*2.4;
    P.setXYZ(i,X,Y,Z);}
  g.computeVertexNormals();M.set(k,g);return g;}
function r3Ear(R,c,L,sd){const e=r3Part(r3EarGeo(R,sd),c,L,.7);e.rotation.z=.2;return e;}
// ---- cejas esculpidas: cabeza gruesa junto a la nariz, arco que sube a 2/3 y cola que se adelgaza, cae y se curva siguiendo la frente; orilla de arriba con puntas de pelo ----
const BROWP={fel:[.5,.55,1],murillo:[.22,.5,1.1],emmanuel:[.32,.55,.95],inge:[.7,.45,1],benja:[.18,.55,1],angel:[.42,.45,.9],garnacho:[.6,.5,.9],luis:[.45,.5,1],samuel:[.38,.5,1],ricardo:[.42,.55,1.05]};   // [arco, adelgazado, grosor]
function r3BrowGeo(d,h,w,sd,p){const M=R3.HD||(R3.HD=new Map()),k='w'+[d,h,w,sd,p].join();if(M.has(k))return M.get(k);
  const T=R3.T,N=14,g=new T.SphereGeometry(1,10,N*2),P=g.attributes.position,[arch,tap,th]=p,G=(a,b,s)=>Math.exp(-((a-b)*(a-b))/(2*s*s));
  for(let i=0;i<P.count;i++){const ln=P.getY(i),sn=Math.sqrt(Math.max(1e-6,1-ln*ln)),cx=P.getX(i)/sn,cy=P.getZ(i)/sn,u=sd>0?(ln+1)/2:(1-ln)/2;   // u: 0 = cabeza (junto a la nariz), 1 = cola
    const hh=h*th*.62*(1-tap*Math.pow(u,1.3))*(1+.22*G(u,.1,.12))*Math.pow(sn,.35);                         // gruesa en la cabeza, delgada en la cola, puntas redondas
    const cy0=arch*h*(u<.62?Math.sin(u/.62*Math.PI/2):1-Math.pow((u-.62)/.38,2)*1.6)-.2*h*(1-u)*(1-u);        // arco
    let y=cy0+cy*hh;if(cy>.55)y+=.06*h*Math.sin(u*N*Math.PI*1.5)*cy*(.5+.5*u);                                 // puntas de pelo arriba
    const x=cx*d*.55*(1-.25*u)*Math.pow(sn,.5)-1.35*(w/5.4)*u*u+.45*(1-u);                                        // la cola se va hacia atrás pegada a la frente
    P.setXYZ(i,x,y,ln*w*.53);}
  {const I=g.index;for(let i=0;i<I.count;i+=3){const a=I.getX(i+1);I.setX(i+1,I.getX(i+2));I.setX(i+2,a);}}g.computeVertexNormals();M.set(k,g);return g;}
const r3Brow=(d,h,w,c,L,sd,look)=>r3Part(r3BrowGeo(d,h,w,sd>0?1:-1,BROWP[look]||[.45,.5,1]),c,L,0);
// ---- labios esculpidos: el de arriba con arco de cupido y tubérculo, el de abajo más lleno y más claro, comisuras metidas, curvos con la cara y línea de la boca ----
function r3LipGeo(d,h,w,up,sm){const M=R3.HD||(R3.HD=new Map()),k='q'+[d,h,w,up,sm].join();if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(1,12,18),P=g.attributes.position,G=(a,b,s)=>Math.exp(-((a-b)*(a-b))/(2*s*s));
  for(let i=0;i<P.count;i++){const zn=P.getY(i),sn=Math.sqrt(Math.max(1e-6,1-zn*zn)),cx=P.getX(i)/sn,cy=P.getZ(i)/sn,a=Math.abs(zn);
    const t=.22+.78*Math.pow(1-zn*zn,.55);let top,bot;
    if(up){top=h*(.42*t+.13*G(a,.24,.11)-.1*G(zn,0,.08));bot=h*(.04-.08*G(zn,0,.16)*t);}            // arco de cupido y tubérculo
    else{top=-h*.04;bot=-h*(.66*t+.04*G(zn,0,.3));}                                                   // labio de abajo lleno
    const mid=(top+bot)/2,half=Math.max(.02,(top-bot)/2);
    let x=cx*d*.62*Math.pow(t,.6)*Math.pow(sn,.4);if(cx<0)x*=.5;
    x-=(up?.32:.22)*d*Math.max(0,up?cy:-cy);                                                          // la orilla se mete a la piel
    x+=up?.12:0;x-=1.25*(w/4.6)*zn*zn;                                                             // curvos con la cara
    const y=mid+cy*half+sm*h*.55*zn*zn*(zn>0?1:.45);                                                  // sonrisa (más de un lado)
    P.setXYZ(i,x,y,zn*w*.5);}
  {const I=g.index;for(let i=0;i<I.count;i+=3){const a=I.getX(i+1);I.setX(i+1,I.getX(i+2));I.setX(i+2,a);}}g.computeVertexNormals();M.set(k,g);return g;}
const LIPSM={garnacho:.5,luis:.35,emmanuel:.15,ricardo:.3,inge:-.15,benja:-.1};
function r3Lips(d,h,w,c,L,look,mode){const T=R3.T,gp=new T.Group(),H=h*1.35,W=w*1.06,sm=LIPSM[look]||0,cu=new T.Color(c),cl=cu.clone().lerp(new T.Color(0xc98a78),.32);
  if(mode!=='lo')gp.add(r3Part(r3LipGeo(d,H,W,1,sm),cu.getHex(),L,0));
  gp.add(r3Part(r3LipGeo(d,H,W,0,sm),cl.getHex(),L,0));
  const K=R3.HD||(R3.HD=new Map());if(!K.has('lipln'))K.set('lipln',new T.SphereGeometry(1,10,6));
  const ln=new T.Mesh(K.get('lipln'),r3Mat(0x3a1814,L));ln.scale.set(d*.3,H*.12,W*.44);ln.position.set(-.05,sm*H*.15,0);gp.add(ln);   // línea de la boca
  return gp;}
// cuello con anatomía: esternocleidomastoideos en V (de detrás de la oreja al esternón), hueco de la garganta, nuca recta y base que se abre hacia los trapecios
function r3NeckGeo(r,h){const M=R3.HD||(R3.HD=new Map()),k='k'+r+'/'+h;if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.CylinderGeometry(r,r,h,22,8),P=g.attributes.position,G=(a,b,w)=>Math.exp(-((a-b)*(a-b))/(2*w*w));
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),rr=Math.hypot(x,z);if(rr<1e-4)continue;
    const t=(y+h/2)/h,th=Math.atan2(z,x),a=Math.abs(th),sn=Math.abs(Math.sin(th));
    let m=1+.3*Math.pow(1-t,2)*sn                                                           // base hacia los trapecios
      +.13*G(a,.42+.95*t,.2)*(.4+.6*G(t,.45,.35))                                           // esternocleidomastoideo
      -.12*G(a,0,.32)*G(t,.12,.16)                                                          // hueco de la garganta
      -.05*G(a,Math.PI,.5)*t;                                                               // nuca más plana
    if(x<0)m*=1-.04*t;P.setXYZ(i,x*m*(x>0?.96:1),y,z*m);}
  g.computeVertexNormals();M.set(k,g);return g;}
// brazos y piernas con músculo (bíceps, antebrazo, muslo, pantorrilla) en lugar de tubos
function r3LimbGeo(r1,r2,len,bp,ba){const M=R3.HD||(R3.HD=new Map()),k='l'+[r1,r2,len,bp,ba].join();if(M.has(k))return M.get(k);
  const T=R3.T,pts=[];const N=12;pts.push(new T.Vector2(0.01,len/2+r1*.9));
  for(let i=0;i<=N;i++){const u=i/N,y=len/2-u*len,base=r1+(r2-r1)*u,b=ba*Math.exp(-((u-bp)*(u-bp))/.045);pts.push(new T.Vector2(base+b,y));}
  pts.push(new T.Vector2(0.01,-len/2-r2*.9));pts.reverse();
  const g=new T.LatheGeometry(pts,14);g.computeVertexNormals();M.set(k,g);return g;}
const r3Limb=(r1,r2,len,bp,ba,c,L,ink)=>r3Part(r3LimbGeo(r1,r2,len,bp,ba),c,L,ink);
// antebrazo con anatomía: braquiorradial (lado del pulgar, arriba), flexores (lado de adentro), cresta del cúbito atrás y muñeca ovalada; sd = lado de afuera (+z o -z)
function r3ForeGeo(r1,r2,len,sd){const M=R3.HD||(R3.HD=new Map()),k='F'+[r1,r2,len,sd].join();if(M.has(k))return M.get(k);
  const T=R3.T,pts=[],N=14,G=(a,b,w)=>Math.exp(-((a-b)*(a-b))/(2*w*w));pts.push(new T.Vector2(0.01,len/2+r1*.9));
  for(let i=0;i<=N;i++){const u=i/N;pts.push(new T.Vector2(r1+(r2-r1)*Math.pow(u,.85),len/2-u*len));}
  pts.push(new T.Vector2(0.01,-len/2-r2*.9));pts.reverse();
  const g=new T.LatheGeometry(pts,18),P=g.attributes.position;
  for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const rr=Math.hypot(x,z);if(rr<.05)continue;
    const u=Math.max(0,Math.min(1,(len/2-y)/len)),cx=x/rr,cz=z/rr*sd;                  // cz>0: lado de afuera
    const br=Math.max(0,cx*.72+cz*.7)**1.6*G(u,.2,.17),fl=Math.max(0,cx*.55-cz*.84)**1.6*G(u,.3,.2),ul=Math.max(0,-cx)**2*G(u,.55,.3);
    let m=1+.2*br+.11*fl-.05*ul;                                                          // músculos de arriba, cúbito más plano atrás
    const ov=Math.max(0,Math.min(1,(u-.35)/.65));                                        // hacia la muñeca: ancha de frente, delgada de lado
    P.setXYZ(i,x*m*(1+.1*ov),y,z*m*(1-.2*ov));}
  g.computeVertexNormals();M.set(k,g);return g;}
// codo esculpido: punta del olécranon atrás, epicóndilo de adentro y pliegue plano al frente (en lugar de una bola)
function r3ElbowGeo(r,sd){const M=R3.HD||(R3.HD=new Map()),k='E'+r.toFixed(2)+sd;if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(1,16,12),P=g.attributes.position,G=(a,b,w)=>Math.exp(-((a-b)*(a-b))/(2*w*w));
  for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const cz=z*sd;
    let X=x*(x>0?.78:1),Y=y*1.32,Z=z*.98;
    const ol=G(Math.hypot(x+1,y*.8,z*1.3),0,.55);X-=.42*ol;Y-=.12*ol;                  // olécranon (punta del codo)
    const ep=G(Math.hypot(x+.1,y,cz+1),0,.5);Z-=.16*ep*sd;                              // epicóndilo de adentro
    Z+=.06*G(Math.hypot(x,y,cz-1),0,.5)*sd;                                             // epicóndilo de afuera (más chico)
    P.setXYZ(i,X*r,Y*r,Z*r);}
  g.computeVertexNormals();M.set(k,g);return g;}
// arrugas de la manga en el pliegue del codo (al frente): reutiliza los arcos de tela de la rodilla
function r3ElbowCloth(T,L,c,up,fo,ru,rf){const K=R3.KG||(R3.KG=new Map()),arc=(r,a)=>{const k='e'+r.toFixed(2)+'/'+a;if(!K.has(k)){const g=new T.TorusGeometry(r,.5,4,16,a);g.rotateZ(-a/2);g.rotateX(Math.PI/2);g.scale(1,1.15,1);K.set(k,g);}return K.get(k);};
  const dk=new T.Color(c).multiplyScalar(.68).getHex(),E=L._elc||(L._elc={}),m=E[dk]||(E[dk]=r3Mat(dk,L));
  const a1=new T.Mesh(arc(ru+.2,2.7),m);a1.position.set(.3,-DIM.upper+3.4,0);a1.rotation.z=-.25;up.add(a1);
  const a2=new T.Mesh(arc(ru+.35,2.1),m);a2.position.set(.3,-DIM.upper+6.8,0);a2.rotation.z=-.12;up.add(a2);
  const a3=new T.Mesh(arc(rf+.2,2.4),m);a3.position.set(.2,-3,0);a3.rotation.z=.22;fo.add(a3);}
// ---- mano con anatomía: palma redondeada, nudillos de distinto tamaño, dedos con falanges doblados y pulgar que abraza el puño ----
// todo se funde en 2 geometrías por mano (dorso/palma y dedos) + su contorno inflado por normales: menos piezas que antes y sin cajas
function r3Merge(parts){const T=R3.T,pos=[],nor=[],idx=[];let o=0;const v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3();
  for(const [g,m] of parts){const P=g.attributes.position,N=g.attributes.normal;nm.getNormalMatrix(m);
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);n.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();pos.push(v.x,v.y,v.z);nor.push(n.x,n.y,n.z);}
    if(g.index)for(let i=0;i<g.index.count;i++)idx.push(g.index.getX(i)+o);else for(let i=0;i<P.count;i++)idx.push(i+o);o+=P.count;}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return g;}
function r3Inflate(g,w){const T=R3.T,c=g.clone(),P=c.attributes.position,N=c.attributes.normal;
  for(let i=0;i<P.count;i++)P.setXYZ(i,P.getX(i)+N.getX(i)*w,P.getY(i)+N.getY(i)*w,P.getZ(i)+N.getZ(i)*w);P.needsUpdate=true;return c;}
function r3HandGeo(side,open){const K=R3.HG||(R3.HG=new Map()),key=side+(open?'o':'c');if(K.has(key))return K.get(key);
  const T=R3.T,zi=side==='n'?-1:1,cap=new Map(),sph=new T.SphereGeometry(1,10,8);
  const C=(r,len)=>{const k=r+'/'+len;if(!cap.has(k))cap.set(k,new T.CapsuleGeometry(r,len,3,8));return cap.get(k);};
  const up=new T.Vector3(0,1,0),M=(p,s,dir,sx,sy,sz)=>{const m=new T.Matrix4(),q=new T.Quaternion();if(dir)q.setFromUnitVectors(up,dir.clone().normalize());
    return m.compose(new T.Vector3(...p),q,new T.Vector3(sx??1,sy??1,sz??1));};
  // segmento entre dos puntos (falange)
  const seg=(r,a,b)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),L=Math.max(.2,d.length()-r*2*.35);return [C(r,+L.toFixed(2)),M(A.clone().add(B).multiplyScalar(.5).toArray(),0,d)];};
  const zs=[3.1,1.03,-1.03,-3.05].map(z=>z*zi),fr=[1.22,1.26,1.17,1.02],kr=[1.85,1.95,1.75,1.5],fl=[1,1.06,1,.8];   // índice, medio, anular, meñique
  const back=[],fing=[];
  if(!open){
    back.push([rbGeo(7.4,8.6,8.3,2.7),M([0,.4,0])]);                                                // palma y dorso (redondeados)
    back.push([sph,M([-1.4,2.2,zi*3.2],0,0,2.6,2.9,2.4)]);                                           // eminencia del pulgar (tenar)
    for(let i=0;i<4;i++){const y=-3.9+Math.abs(i-1.2)*.28;back.push([sph,M([1.5,y,zs[i]],0,0,kr[i],kr[i]*.95,kr[i]*.92)]);}   // nudillos
    for(let i=0;i<4;i++){const y=-5.05+Math.abs(i-1.2)*.3,L=fl[i];
      fing.push(seg(fr[i],[1.3,y,zs[i]],[-2.9*L,y-.35,zs[i]*1.02]));                                  // falange proximal: cara plana del puño
      fing.push(seg(fr[i]*.95,[-3.3*L,y-.2,zs[i]],[-4.35,y+3.1*L,zs[i]*.98]));}                        // falange media doblada hacia la palma
    fing.push(seg(1.55,[-2.6,2.4,zi*4.5],[-4.9,-1.3,zi*4.3]));                                        // pulgar: metacarpo
    fing.push(seg(1.35,[-5.6,-2.2,zi*4.2],[-6.1,-2.5,zi*.2]));                                        // pulgar: falange que cruza sobre índice y medio
  }else{
    back.push([rbGeo(5.8,8.8,8.2,2.3),M([0,.3,0])]);back.push([sph,M([-1.2,1.6,zi*3.3],0,0,2.1,2.6,2.2)]);
    for(let i=0;i<4;i++){const y=-4.3+Math.abs(i-1.3)*.35,L=fl[i];back.push([sph,M([.9,y,zs[i]*.95],0,0,kr[i]*.8,kr[i]*.8,kr[i]*.78)]);
      fing.push(seg(fr[i]*.92,[.3,y-.3,zs[i]*.97],[-.1,y-4.2*L,zs[i]*1.02]));
      fing.push(seg(fr[i]*.85,[-.2,y-4.5*L,zs[i]*1.03],[-1.1,y-7.6*L,zs[i]*1.04]));}
    fing.push(seg(1.4,[-1.6,-.4,zi*4.5],[-2.4,-3.8,zi*5.6]));fing.push(seg(1.2,[-2.5,-4.2,zi*5.7],[-3.2,-6.6,zi*5.9]));
  }
  const gb=r3Merge(back),gf=r3Merge(fing),res={gb,gf,ib:r3Inflate(gb,.62),inf:r3Inflate(gf,.42)};K.set(key,res);return res;}
function r3Hand(c,L,side,fc,open){fc=fc??c;const T=R3.T,G=r3HandGeo(side,!!open);
  const h=new T.Group();h.position.y=-DIM.fore-3;
  const mb=r3Mat(c,L),mf=fc===c?mb:r3Mat(fc,L);
  h.add(new T.Mesh(G.gb,mb),new T.Mesh(G.gf,mf),new T.Mesh(G.ib,R3.inkMat),new T.Mesh(G.inf,R3.inkMat));
  return h;}
// ---- rodilla con tela: rótula que asoma bajo el pantalón, pliegues en abanico arriba de la rodilla y arruga detrás (corva) ----
function r3KneeCloth(T,L,pc,th,sh,AR,ironed){const K=R3.KG||(R3.KG=new Map()),arc=(r,a)=>{const k=r.toFixed(2)+'/'+a;if(!K.has(k)){const g=new T.TorusGeometry(r,.42,4,14,a);g.rotateZ(-a/2);g.rotateX(Math.PI/2);g.scale(1,1.15,1);K.set(k,g);}return K.get(k);};
  if(!K.has('cap'))K.set('cap',new T.SphereGeometry(1,10,8));
  const dk=new T.Color(pc).multiplyScalar(.6).getHex(),M=L._crease&&L._crease.c===dk?L._crease.m:(L._crease={c:dk,m:r3Mat(dk,L)}).m,mc=L._crease.mc||(L._crease.mc=r3Mat(pc,L));
  const cap=new T.Mesh(K.get('cap'),mc);cap.scale.set(1.5,2.5,3.2);cap.position.set(4.9+AR*.3,-1.2,0);sh.add(cap);            // rótula
  const r=6.4+AR*.5,top=-DIM.thigh;
  const c1=new T.Mesh(arc(r+.1,1.9),M);c1.position.set(.3,top+6.2,0);c1.rotation.z=-.16;th.add(c1);       // pliegues arriba de la rodilla
  if(!ironed){const c2=new T.Mesh(arc(r+.3,1.5),M);c2.position.set(.3,top+9.6,0);c2.rotation.z=-.1;th.add(c2);}
  const c3=new T.Mesh(arc(6.2,1.7),M);c3.rotation.y=Math.PI;c3.position.set(-.2,-3,0);sh.add(c3);          // corva
  const c4=new T.Mesh(arc(6.3,1.5),M);c4.position.set(.2,-6.8,0);c4.rotation.z=.12;sh.add(c4);}             // arruga bajo la rodilla
// ---- calzado esculpido: empeine que sube a la caña, talón redondo, puntera que se adelgaza, suela con contorno de huella,
// tacón separado por el arco, vira con costura y agujetas cruzadas sobre el empeine. 'boot' botas de trabajo, 'dress' zapato de vestir, 'sneaker' tenis.
const SHOEP={boot:{X0:-7,X1:17.4,Hs:11.6,tH:5,i0:.36,i1:.8,wh:5.1,wb:6.3,ww:.55,eh:3,et:2.4,sd:1.6,bt:.4,arch:.85,n:4,welt:1},
  dress:{X0:-6.6,X1:18,Hs:8.6,tH:3.5,i0:.32,i1:.78,wh:4.5,wb:5.5,ww:.6,eh:3,et:1.6,sd:.8,bt:.35,arch:.75,n:3,welt:1},
  sneaker:{X0:-6.8,X1:17.4,Hs:9.4,tH:4.4,i0:.34,i1:.8,wh:5,wb:6.4,ww:.4,eh:3,et:2.7,sd:2.3,bt:.45,arch:.35,n:4,welt:1}};
function r3ShoeGeo(kind){const M=R3.HD||(R3.HD=new Map()),k='S'+kind;if(M.has(k))return M.get(k);
  const T=R3.T,P=SHOEP[kind],ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},G=(a,b,s)=>Math.exp(-((a-b)*(a-b))/(2*s*s));
  const tot=P.sd+2*P.bt,sTop=-DIM.foot+tot,Yb=sTop-.35,L0=P.X1-P.X0;
  const hw=(u,pad=0)=>{const e=u>.5?P.et:P.eh,r=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(2*u-1),e)));
    return (P.wh+(P.wb-P.wh)*ss(.15,.72,u)-P.ww*G(u,.44,.1))*r+pad*Math.sqrt(r);};
  const H=u=>P.tH+(P.Hs-P.tH)*(1-ss(P.i0,P.i1,u));
  const sup=(c,e)=>Math.sign(c)*Math.pow(Math.abs(c),e);
  // capa de arriba (corte): rejilla propia, costura escondida abajo
  const upper=(u0,u1,R,C,grow)=>{const pos=[],idx=[];
    for(let j=0;j<=R;j++){const u=u1-(u1-u0)*j/R,X=P.X0+.3+u*(L0-.6),w=hw(u),h=H(u),rf=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(2*u-1),8)));
      for(let i=0;i<=C;i++){const a=Math.PI+2*Math.PI*i/C,cy=Math.cos(a),cz=Math.sin(a),yc=(sup(cy,.72)+1)/2;
        const y=Yb+h*Math.min(yc,.5+(yc-.5)*rf)+(1-yc)*.9*ss(.82,1,u);           // la punta se levanta tantito (toe spring)
        pos.push(X,y,w*sup(cz,.8));}}
    for(let j=0;j<R;j++)for(let i=0;i<C;i++){const a=j*(C+1)+i,b=a+C+1;idx.push(a,b,a+1,b,b+1,a+1);}
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
    if(grow)g=r3Inflate(g,grow);return g;};
  const up=upper(0,1,16,16,0),cap=upper(.8,1,4,16,.22),heel=upper(0,.2,3,16,.18);   // corte, puntera y contrafuerte del talón
  // suela: contorno de huella extruido, con arco que separa el tacón
  const foot=(pad,ext)=>{const s=new T.Shape(),N=22;
    for(let i=0;i<=N;i++){const u=i/N,X=P.X0-ext+u*(L0+2*ext);i?s.lineTo(X,hw(u,pad)):s.moveTo(X,hw(u,pad));}
    for(let i=N-1;i>0;i--){const u=i/N,X=P.X0-ext+u*(L0+2*ext);s.lineTo(X,-hw(u,pad));}return s;};
  const sole=new T.ExtrudeGeometry(foot(.55,.45),{depth:P.sd,bevelEnabled:true,bevelThickness:P.bt,bevelSize:.3,bevelSegments:1,curveSegments:2});
  sole.rotateX(Math.PI/2);sole.translate(0,sTop-P.bt,0);
  {const S=sole.attributes.position,a0=P.X0+L0*.22,a1=P.X0+L0*.55;
    for(let i=0;i<S.count;i++){const y=S.getY(i);if(y<-DIM.foot+tot*.5){const x=S.getX(i);S.setY(i,y+P.arch*ss(a0,a0+2,x)*(1-ss(a1-2.5,a1,x)));}}
    sole.computeVertexNormals();}
  const welt=new T.ExtrudeGeometry(foot(.28,.2),{depth:.5,bevelEnabled:false,curveSegments:2});welt.rotateX(Math.PI/2);welt.translate(0,sTop+.35,0);
  // agujetas cruzadas sobre el empeine (siguen la pendiente)
  const parts=[],m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();
  for(let i=0;i<P.n;i++){const u=P.i0+.04+(P.i1-P.i0-.12)*(i+.5)/P.n,X=P.X0+.3+u*(L0-.6),d=.01,sl=Math.atan2(H(u+d)-H(u-d),2*d*(L0-.6)),w=hw(u)*1.05;
    for(const s of[-1,1]){const b=new T.BoxGeometry(.75,.5,w);e.set(0,s*.42,sl,'ZYX');q.setFromEuler(e);m.compose(new T.Vector3(X,Yb+H(u)+.15,0),q,new T.Vector3(1,1,1));parts.push([b,m.clone()]);}}
  {const u=P.i0,X=P.X0+.3+u*(L0-.6);for(const s of[-1,1]){const b=new T.BoxGeometry(.7,.6,2.8);e.set(.5*s,0,-.3);q.setFromEuler(e);m.compose(new T.Vector3(X+.6,Yb+H(u)+.4,s*1.4),q,new T.Vector3(1,1,1));parts.push([b,m.clone()]);}}   // moño
  const lace=r3Merge(parts);
  const tongue=upper(P.i0-.02,P.i1-.04,4,6,0);{const S=tongue.attributes.position;for(let i=0;i<S.count;i++){S.setZ(i,S.getZ(i)*.4);S.setY(i,S.getY(i)+.12);}tongue.computeVertexNormals();}   // lengüeta
  const r={up,cap,heel,sole,welt,lace,tongue};M.set(k,r);return r;}
// ---- bastilla y caída del pantalón sobre el calzado: tubo que cae sobre la bota con arrugas que se apilan (más al frente, sobre el empeine),
// orilla inclinada (más baja atrás, apoyada en el empeine adelante), dobladillo con grosor y quiebre al frente. Arriba sigue a la espinilla
// y abajo al pie (mezcla por vértice, como piel con 2 huesos), así la tela se dobla en el tobillo en vez de atravesarse.
// kind: 'boot' | 'dress' | 'sneaker'; st: estilo de tela ('jeans' apila más, 'work' carga, 'press' pantalón planchado con un solo quiebre)
function r3ShoeMesh(g,c,L,ink){const T=R3.T,C=L._shoeM||(L._shoeM={}),m=C[c]||(C[c]=r3Mat(c,L)),gp=new T.Group();gp.add(new T.Mesh(g,m));
  if(ink){const o=new T.Mesh(g,R3.inkMat);g.computeBoundingBox();const b=g.boundingBox,s=new T.Vector3();b.getSize(s);o.scale.set((s.x+ink*2)/s.x,(s.y+ink*2)/s.y,(s.z+ink*2)/s.z);const c=b.getCenter(new T.Vector3());o.position.set(c.x*(1-o.scale.x),c.y*(1-o.scale.y),c.z*(1-o.scale.z));gp.add(o);}   // contorno centrado en la pieza
  return gp;}
function r3Shoe(ft,kind,c,L){const G=r3ShoeGeo(kind),T=R3.T;
  const mix=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k).getHex();
  ft.add(r3ShoeMesh(G.sole,c.sole,L,1));ft.add(r3ShoeMesh(G.welt,c.welt,L,0));ft.add(r3ShoeMesh(G.up,c.boot,L,1));
  ft.add(r3ShoeMesh(G.cap,c.toe,L,0));ft.add(r3ShoeMesh(G.heel,mix(c.boot,0x000000,.18),L,0));
  if(c.lace!=null){ft.add(r3ShoeMesh(G.tongue,mix(c.boot,0x000000,.25),L,0));ft.add(r3ShoeMesh(G.lace,c.lace,L,0));}}
// ---- esqueleto: cadera → columna → cuello → cabeza; hombros → brazo → antebrazo → puño; cadera → muslo → espinilla → bota ----
const DIM={thigh:42,shin:38,foot:7,torso:50,neck:8,upper:26,fore:24,shoulderZ:17,hipZ:9};
// ---- ojo real: globo en forma de almendra (esclerótica tibia), iris café y pupila pegados a la curva del ojo, brillo,
// párpado de arriba que abraza el globo y tapa la parte alta del iris, con su línea de pestañas, y párpado de abajo ----
// una sola esfera por tipo de pieza: lo que no es de esa pieza se mete dentro del globo (geometrías compartidas)
function r3EyeGeo(kind,a=0,b=0,c=0,e=0){const M=R3.HD||(R3.HD=new Map()),k='y'+[kind,a,b,c,e].join();if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(1,30,22),P=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const s=Math.sqrt(Math.max(1e-4,1-v.z*v.z)),yn=v.y/s,pin=1-.3*v.z*v.z,y=v.y*pin;let keep=true;
    if(kind==='lid')keep=yn>a+.06*v.z*v.z;                                   // párpado de arriba (borde en arco)
    else if(kind==='lash')keep=yn>a+.06*v.z*v.z-.1&&yn<a+.06*v.z*v.z+b&&v.x>-.1;   // línea de pestañas en el borde del párpado
    else if(kind==='low')keep=yn<a;                                          // párpado de abajo
    else if(kind==='iris'){const dy=(y-b)/a,dz=(v.z-c)/e;keep=v.x>0&&dy*dy+dz*dz<1;}
    const k2=keep?1:.55;P.setXYZ(i,v.x*k2,y*k2,v.z*k2);}
  g.computeVertexNormals();M.set(k,g);return g;}
function r3Eye(head,L,z,o,skin){const T=R3.T,E=L.eyeM||(L.eyeM={}),mat=(n,c,sk)=>{if(!E[n]){E[n]=r3Mat(c,L);if(n==='hl'){E[n].userData.rim=0;}}return E[n];};
  const sg=z>0?1:-1,h=o.h*1.18,w=o.w*1.1,D=.64,X=o.x,Y=o.y,ih=Math.min(o.ih*1.05,h*.98),
    yi=+((o.iy-Y)/(h/2)).toFixed(2),zi=+(-sg*.4/(w/2)).toFixed(2),ry=+(ih/h).toFixed(2),rz=+(ih/w).toFixed(2),cov=o.cov,ea=+(1-2*cov).toFixed(2);
  const add=(geo,m,sx,sy,sz,dx=0)=>{const me=new T.Mesh(geo,m);me.scale.set(sx,sy,sz);me.position.set(X+dx,Y,z);head.add(me);return me;};
  const skC=new T.Color(skin),lowC=skC.clone().multiplyScalar(.95).getHex();
  add(r3EyeGeo('ball'),mat('sc',0xfcfaf5),D,h/2,w/2);                                                         // globo del ojo (almendra)
  add(r3EyeGeo('iris',ry,yi,zi,rz),mat('ir',new T.Color(o.ic).lerp(new T.Color(0x6e4329),.5).getHex()),D*1.05,h/2*1.005,w/2*1.005);   // iris café
  add(r3EyeGeo('iris',+(ry*.44).toFixed(2),yi,zi,+(rz*.44).toFixed(2)),mat('pu',0x070505),D*1.09,h/2*1.01,w/2*1.01);       // pupila
  add(r3EyeGeo('lid',ea),mat('lid',skin),D*1.05+.02,h/2*1.03,w/2*1.02,-.02);                                     // párpado de arriba
  add(r3EyeGeo('lash',ea,.5),mat('lash',0x120a07),D*1.12+.06,h/2*1.08,w/2*1.08,-.02);                           // pestañas
  add(r3EyeGeo('low',-.7),mat('low',lowC),D*1.06+.02,h/2*1.04,w/2*1.02);                                        // párpado de abajo
  if(o.hl){const hg=R3.HLG||(R3.HLG=new T.SphereGeometry(.3,8,6));const m=new T.Mesh(hg,mat('hl',0xffffff));m.position.set(X+D*1.12+.16,o.iy+ih*.2,z-sg*.4+sg*.28);head.add(m);}}   // brillo
// ---- torso real: pecho (pectorales), espalda con omóplatos, curva lumbar y cintura que se angosta (en vez de cajas rectas) ----
// se deforman en el espacio de la espalda las piezas grandes (playera, chaleco, cintas) con la MISMA función, así las capas siguen
// pegadas; lo chico (arnés, cierres, walkie, botones, cuello) sólo se recorre con la superficie. Geometrías cacheadas por personaje.
const TPROF={fel:{ch:3.6,bl:2,lu:2,ta:.14,ab:.8},murillo:{ch:4,bl:2.2,lu:1.7,ta:.09,ab:.3},emmanuel:{ch:3.2,bl:2,lu:1.7,ta:.09,ab:.5},
  inge:{ch:1.8,bl:1.4,lu:.8,ta:0,ab:0},benja:{ch:2,bl:1.5,lu:1,ta:.03,ab:0},angel:{ch:2.2,bl:1.7,lu:1.8,ta:.12,ab:.5},garnacho:{ch:1.9,bl:1.8,lu:2,ta:.13,ab:.4},
  luis:{ch:2.2,bl:1.5,lu:.8,ta:0,ab:0},samuel:{ch:3,bl:2,lu:1.7,ta:.12,ab:.6},ricardo:{ch:2.8,bl:1.8,lu:1.2,ta:.08,ab:.3}};
function r3TorsoD(P,x,y,z,hx,hz,o){const G=(a,b,s)=>Math.exp(-((a-b)*(a-b))/(2*s*s)),nx=Math.max(-1,Math.min(1,x/hx)),nz=Math.max(-1,Math.min(1,z/hz));
  const fz=Math.max(0,1-nz*nz*.85);let dx=0;
  if(nx>0){const f=Math.pow(nx,1.5);dx+=P.ch*G(y,33,7.5)*fz*(1-.25*G(nz,0,.18))*f;          // pectorales (con el surco del esternón)
    dx-=P.ch*.35*G(y,24,2.6)*fz*f;dx+=P.ab*G(y,13,6)*fz*f;}                                  // borde bajo el pecho y abdomen
  else{const f=Math.pow(-nx,1.5);dx-=P.bl*G(y,36,7)*(G(nz,.45,.3)+G(nz,-.45,.3))*f;           // omóplatos
    dx+=P.lu*G(y,13,6)*fz*f;}                                                                // curva lumbar (espalda baja hacia adentro)
  const tz=1-P.ta*G(y,12,8)-.03*G(y,44,5);                                                   // cintura más angosta, pecho a los lados
  o.set(x+dx,y,z*tz);return o;}
function r3TorsoGeo(w,h,d,r,y0,x0,P,key){const M=R3.HD||(R3.HD=new Map()),k='T'+[w,h,d,r,y0,x0,key].join();if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.BoxGeometry(w,h,d,6,8,6),Pa=g.attributes.position,N=g.attributes.normal,v=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3(),
    a=new T.Vector3(),b=new T.Vector3(),e=new T.Vector3(),q=new T.Vector3(),hw=w/2-r,hh=h/2-r,hd=d/2-r,hx=w/2,hz=d/2,E=.05;
  for(let i=0;i<Pa.count;i++){v.fromBufferAttribute(Pa,i);c.set(Math.max(-hw,Math.min(hw,v.x)),Math.max(-hh,Math.min(hh,v.y)),Math.max(-hd,Math.min(hd,v.z)));
    n.copy(v).sub(c);if(n.lengthSq()>1e-8){n.normalize();v.copy(c).addScaledVector(n,r);}else n.fromBufferAttribute(N,i);
    const X=v.x+x0,Y=v.y+y0,Z=v.z;r3TorsoD(P,X,Y,Z,hx,hz,q);
    r3TorsoD(P,X+E,Y,Z,hx,hz,a).sub(q).divideScalar(E);r3TorsoD(P,X,Y+E,Z,hx,hz,b).sub(q).divideScalar(E);r3TorsoD(P,X,Y,Z+E,hx,hz,e).sub(q).divideScalar(E);
    const m=new T.Matrix3().set(a.x,b.x,e.x,a.y,b.y,e.y,a.z,b.z,e.z);m.invert().transpose();n.applyMatrix3(m).normalize();   // normal con la inversa transpuesta
    Pa.setXYZ(i,q.x-x0,q.y-y0,q.z);N.setXYZ(i,n.x,n.y,n.z);}
  Pa.needsUpdate=N.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();M.set(k,g);return g;}
// ---- cuello de polo real: pie de cuello que abraza el cuello (más alto atrás), hoja doblada que cae sobre los hombros siguiendo la
// playera y los trapecios, puntas que se abren en V al frente, grosor de tela y costura en la orilla (en vez de la caja alrededor del cuello) ----
function r3CollarGeo(r,sw,sd,W){const M=R3.HD||(R3.HD=new Map()),k='C'+[r,sw,sd,W].join();if(M.has(k))return M.get(k);
  const T=R3.T,ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},NT=34,th0=.42,
    C0=[[.1,0],[-.12,1.25],[0,2.45],[.55,3.05],[1.3,2.75],[2.05,1.75],[2.75,.55],[3.35,-.55]],NC=C0.length,TK=.5,
    rad=Math.min(10,Math.min(sw,sd)*.4),top=DIM.torso;
  const surf=(x,z)=>{const dx=Math.max(0,Math.abs(x)-(sw/2-rad)),dz=Math.max(0,Math.abs(z)-(sd/2-rad)),q=rad*rad-dx*dx-dz*dz;let y=q>0?top-rad+Math.sqrt(q):-99;   // hombro redondeado de la playera
    const X=x+1,az=Math.abs(z),sx=X>0?5.6+.8*ss(6,14,az):8+.6*(1-ss(4,14,az)),u=X/sx,zz=z/(15*W),e=1-u*u-zz*zz;   // trapecio
    if(e>0){const h=1.1+4.6*(1-ss(3.5,15*W,az));y=Math.max(y,top-3+h*(X<0?1.08:.9)*Math.sqrt(e));}return y-top;};
  const pos=[],edge=[],NL=NC*2;
  for(let i=0;i<NT;i++){const th=th0+(Math.PI*2-2*th0)*i/(NT-1),c=Math.cos(th),s=Math.sin(th),bk=Math.pow(Math.max(0,-c),1.3),fr=Math.pow(Math.max(0,c),2),
      tip=ss(th0+1.05,th0,Math.min(th,Math.PI*2-th)),ax=r+.65,az=r*1.16+.75,yb=.2+1.5*bk-2*fr,sh=1-.35*fr;   // tip: cerca de las puntas del frente
    const cl=C0.map(([p,y],j)=>{const f=j>=3?(j-2)/(NC-3):0;return[p+1.7*tip*f*f+.5*bk*f,y*(j<3?sh:1)-(j>=3?(1-sh)*1.4+2.6*tip*f*f:0)];});
    const nr=cl.map((p,j)=>{const a=cl[Math.max(0,j-1)],b=cl[Math.min(NC-1,j+1)],tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1;return[ty/l,-tx/l];});
    const ring=[];for(let j=0;j<NC;j++)ring.push([cl[j][0]+nr[j][0]*TK/2,cl[j][1]+nr[j][1]*TK/2]);for(let j=NC-1;j>=0;j--)ring.push([cl[j][0]-nr[j][0]*TK/2,cl[j][1]-nr[j][1]*TK/2]);
    let lift=0;
    for(let j=0;j<NL;j++){const [p,y]=ring[j],R=1+p/ax,x=c*ax*R,z=s*az*(1+p/az);let Y=yb+y;
      const sf=surf(x,z)+.35+(j<NC?0:TK);if(Y<sf&&(j%NC>=2||j>=NL-2)){Y=sf;}                     // la hoja se apoya sobre la playera
      pos.push(x,Y,z);}
    const e=ring[NC-1],Re=1+e[0]/ax;edge.push(new T.Vector3(c*ax*Re,0,s*az*(1+e[0]/az)));edge[i].y=pos[(i*NL+NC-1)*3+1]-.05;}
  const idx=[];for(let i=0;i<NT-1;i++)for(let j=0;j<NL;j++){const a=i*NL+j,b=i*NL+(j+1)%NL,c2=a+NL,d=b+NL;idx.push(a,b,c2,b,d,c2);}
  const base=pos.length/3;for(const e of[0,NT-1]){let cx=0,cy=0,cz=0;for(let j=0;j<NL;j++){cx+=pos[(e*NL+j)*3];cy+=pos[(e*NL+j)*3+1];cz+=pos[(e*NL+j)*3+2];}
    pos.push(cx/NL,cy/NL,cz/NL);}                                                                  // tapas de las puntas
  for(let j=0;j<NL;j++){const a=j,b=(j+1)%NL;idx.push(base,a,b);idx.push(base+1,(NT-1)*NL+b,(NT-1)*NL+a);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  const pip=new T.TubeGeometry(new T.CatmullRomCurve3(edge),40,.32,4,false);
  const res={g,ink:r3Inflate(g,.16),pip};M.set(k,res);return res;}
function r3TorsoShape(spine,i0,look){const P=TPROF[look];if(!P)return;const T=R3.T,o=new T.Vector3(),HX=15,HZ=13;let sh=null;
  for(let i=i0;i<spine.children.length;i++){const gp=spine.children[i],me=gp.children&&gp.children[0];
    const geo=me&&me.geometry,pa=geo&&geo.parameters;
    if(pa&&geo.type==='BoxGeometry'&&pa.width>=20&&pa.depth>=18&&gp.rotation.x===0&&gp.rotation.y===0&&gp.rotation.z===0&&me.scale.x===1){
      const w=pa.width,h=pa.height,d=pa.depth,m=Math.min(w,h,d),r=m>=12?Math.min(m*.4,10):Math.min(1,m*.32),rr=Math.min(r,m/2-.01);
      if(sh&&w>sh.w&&d>sh.d){const S=r3ShellGeo(sh,Math.max(.6,Math.min(2.2,(w-sh.w)/2)),gp.position.y-h/2,gp.position.y+h/2,+gp.position.y.toFixed(2),P,look);   // capa encima de la playera
        gp.children[0].geometry=S.g;if(gp.children[1]){gp.children[1].geometry=S.ink;gp.children[1].scale.set(1,1,1);gp.children[1].position.set(0,0,0);}continue;}
      const ng=r3TorsoGeo(w,h,d,Math.max(.3,rr),+gp.position.y.toFixed(2),+gp.position.x.toFixed(2),P,look);
      if(!sh&&gp.position.x===0)sh={w,h,d,r:Math.max(.3,rr),y0:gp.position.y};
      for(const ch of gp.children)ch.geometry=ng;continue;}
    const p=gp.position;r3TorsoD(P,p.x,p.y,p.z,HX,HZ,o);p.set(o.x,p.y,o.z);}}           // piezas chicas: siguen la superficie
// ---- orillas limpias del chaleco y la playera: el chaleco, las cintas y la bastilla ya no son cajas que se atraviesan con la playera
// (eso hacía la orilla en sierra en hombros y pecho); son un CASCARÓN que sigue la superficie de la playera a una distancia fija
// (grosor de tela) y en la orilla se dobla hacia adentro, así se ve la orilla limpia con su grosor. Geometría cacheada por personaje.
const PELV={Y0:-12.5,Y1:7.5,n:2.6};
function r3PelvP(W,AR){return{W,hzT:11.6*W,hzM:Math.max(12.4*W,DIM.hipZ+6.6+AR),xf:13.4*W,xb:13.2*W,gl:2.3*W};}
function r3PelvS(p,Y,cx,cz,rho,o){const G=(a,b,s)=>Math.exp(-((a-b)*(a-b))/(2*s*s)),ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  const hz=Y>-4?p.hzM+(p.hzT-p.hzM)*ss(-4,PELV.Y1,Y):p.hzM*(1-.12*ss(-4,PELV.Y0,Y));
  let hx;if(cx>=0)hx=p.xf*(1-.05*ss(-2,7,Y))+.7*p.W*G(Y,-1.5,4);                                   // frente: vientre bajo
  else hx=p.xb-.9*p.W*G(Y,5,3)+p.gl*G(Y,-4.5,3.6)*(.62+.38*(G(cz,.5,.3)+G(cz,-.5,.3)));               // atrás: curva lumbar y glúteos
  const n=PELV.n,k=Math.pow(Math.pow(Math.abs(cx),n)+Math.pow(Math.abs(cz),n),-1/n);
  let X=cx*k*hx*rho,Z=cz*k*hz*rho;
  if(cx<0&&Y<1.5)X+=1.2*p.W*G(cz,0,.09)*ss(1.5,-3,Y)*rho;                                            // separación de los glúteos
  return o.set(X,Y,Z);}
// junta las normales de los vértices repetidos en la costura de la esfera (sin línea visible)
function r3WeldN(g){const P=g.attributes.position,N=g.attributes.normal,m=new Map();
  for(let i=0;i<P.count;i++){const k=P.getX(i).toFixed(3)+','+P.getY(i).toFixed(3)+','+P.getZ(i).toFixed(3);let a=m.get(k);if(!a)m.set(k,a=[]);a.push(i);}
  for(const a of m.values())if(a.length>1){let x=0,y=0,z=0;for(const i of a){x+=N.getX(i);y+=N.getY(i);z+=N.getZ(i);}const l=Math.hypot(x,y,z)||1;for(const i of a)N.setXYZ(i,x/l,y/l,z/l);}
  N.needsUpdate=true;return g;}
function r3PelvGeo(p){const M=R3.HD||(R3.HD=new Map()),k='P'+p.W+'/'+p.hzM;if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.SphereGeometry(1,30,20),P=g.attributes.position,o=new T.Vector3(),mid=(PELV.Y0+PELV.Y1)/2,hh=(PELV.Y1-PELV.Y0)/2;
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),h=Math.hypot(x,z),cx=h>1e-6?x/h:1,cz=h>1e-6?z/h:0,m=y>0?4:2.3;
    const rho=Math.pow(Math.max(0,1-Math.pow(Math.abs(y),m)),1/m);r3PelvS(p,mid+y*hh,cx,cz,rho,o);P.setXYZ(i,o.x,o.y,o.z);}
  g.computeVertexNormals();r3WeldN(g);g.computeBoundingBox();g.computeBoundingSphere();const res={g,ink:r3Inflate(g,.34)};M.set(k,res);return res;}
// punto de la superficie de la pelvis (ángulo a: 0 = frente, +π/2 = lado +z) a la altura Y, separado 'off'
function r3PelvPt(p,Y,a,off,o){const cx=Math.cos(a),cz=Math.sin(a);r3PelvS(p,Y,cx,cz,1,o);const l=Math.hypot(o.x,o.z)||1;o.x+=o.x/l*off;o.z+=o.z/l*off;return o;}
function r3BeltGeo(p,off){const M=R3.HD||(R3.HD=new Map()),k='B'+p.W+'/'+p.hzM+'/'+off;if(M.has(k))return M.get(k);
  const T=R3.T,NA=44,y0=3.2,y1=8.6,o=new T.Vector3(),pos=[],idx=[];
  const row=(Y,d)=>{const b=pos.length/3;for(let i=0;i<=NA;i++){r3PelvPt(p,Y,i/NA*Math.PI*2,d,o);pos.push(o.x,o.y,o.z);}return b;};
  const strip=(a,b)=>{for(let i=0;i<NA;i++)idx.push(a+i,b+i,a+i+1,a+i+1,b+i,b+i+1);};
  strip(row(y0,off),row(y1,off));strip(row(y1,off),row(y1,-.6));strip(row(y0,-.6),row(y0,off));       // frente, canto de arriba y de abajo
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  // presillas: pestañas de tela que pasan sobre el cinturón
  const lg=rbGeo(1,7.2,2,.45),parts=[],m4=new T.Matrix4(),q=new T.Quaternion(),ax=new T.Vector3(0,1,0);
  for(const a of[.95,-.95,1.62,-1.62,2.35,-2.35,Math.PI]){r3PelvPt(p,5.9,a,off+.45,o);
    q.setFromAxisAngle(ax,Math.atan2(-o.z,o.x));parts.push([lg,new T.Matrix4().compose(o.clone(),q.clone(),new T.Vector3(1,1,1))]);}
  const lp=r3Merge(parts);const res={g,ink:r3Inflate(g,.28),lp,lpi:r3Inflate(lp,.2)};M.set(k,res);return res;}
// costuras del pantalón (tubos finos sobre la superficie) y parches de las bolsas de atrás. kind: 'work' (cargo/jeans) o 'dress' (vestir)
function r3PantsSeams(p,kind){const M=R3.HD||(R3.HD=new Map()),k='Q'+p.W+'/'+p.hzM+kind;if(M.has(k))return M.get(k);
  const T=R3.T,tubes=[],o=new T.Vector3(),rr=.26;
  const curve=(fn,n=16)=>{const pts=[];for(let i=0;i<=n;i++){const [Y,a]=fn(i/n);pts.push(r3PelvPt(p,Y,a,.08,new T.Vector3()));}return pts;};
  const tube=(pts,r=rr)=>tubes.push([new T.TubeGeometry(new T.CatmullRomCurve3(pts),pts.length*2,r,4,false),new T.Matrix4()]);
  for(const s of[1,-1]){
    if(kind==='dress')tube(curve(t=>[3-6.6*t,s*(.62+.5*t)],8));                                     // bolsa delantera inclinada del pantalón de vestir
    else tube(curve(t=>[3-7.2*Math.pow(t,.75),s*(.4+.85*Math.pow(t,1.7))]));                        // bolsa delantera en curva
    tube(curve(t=>[3-11*t,s*Math.PI/2],8));                                                         // costura del costado
    if(kind==='dress')tube(curve(t=>[-.8,s*(Math.PI-.62+.5*t)],6),.32);                              // bolsa de ojal atrás
    else tube(curve(t=>[1.6-1.8*Math.sin(t*Math.PI/2),s*(1.75+(Math.PI-1.75)*t)],10));}               // canesú de atrás
  tube(curve(t=>{const c=Math.max(0,(t-.7)/.3);return[3-9.4*t-1.2*c*c,.16*(1-c*c)+.0];},12));          // bragueta en J
  let patch=null;
  if(kind!=='dress'){const pp=[],idx=[],NU=6,NV=6;
    for(const s of[1,-1]){const b=pp.length/3,rim=[];
      for(let j=0;j<=NV;j++){const v=j/NV,Y=-.6-6.6*v,w=.4*(1-.25*Math.max(0,(v-.7)/.3));
        for(let i=0;i<=NU;i++){const u=i/NU-.5,a=s*(Math.PI-.44+u*w*2),Yy=Y-(v>.8?1.4*(1-Math.abs(u)*2)*(v-.8)/.2:0);r3PelvPt(p,Yy,a,.32,o);pp.push(o.x,o.y,o.z);}}
      for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=b+j*(NU+1)+i,c=a+NU+1;if(s>0)idx.push(a,a+1,c,a+1,c+1,c);else idx.push(a,c,a+1,a+1,c,c+1);}
      for(let i=0;i<=NU;i++)rim.push(new T.Vector3().fromArray(pp,(b+i)*3));                       // orilla de arriba (doble costura)
      tube(rim.map(v=>v.clone()),.22);
      const out=[];for(let j=0;j<=NV;j++)out.push(new T.Vector3().fromArray(pp,(b+j*(NU+1))*3));out.push(new T.Vector3().fromArray(pp,(b+NV*(NU+1)+NU/2)*3));
      for(let j=NV;j>=0;j--)out.push(new T.Vector3().fromArray(pp,(b+j*(NU+1)+NU)*3));tube(out,.2);}
    patch=new T.BufferGeometry();patch.setAttribute('position',new T.Float32BufferAttribute(pp,3));patch.setIndex(idx);patch.computeVertexNormals();}
  const res={seam:r3Merge(tubes),patch};M.set(k,res);return res;}
// caja redondeada doblada alrededor del eje del muslo: radio interior R(y) (bolsas de carga y su cartera)
function r3BentBox(w,h,d,r,Rf,key){const M=R3.HD||(R3.HD=new Map()),k='V'+key;if(M.has(k))return M.get(k);
  const T=R3.T,g=new T.BoxGeometry(w,h,d,8,4,1),P=g.attributes.position,v=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3(),hw=w/2-r,hh=h/2-r,hd=d/2-r;
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);c.set(Math.max(-hw,Math.min(hw,v.x)),Math.max(-hh,Math.min(hh,v.y)),Math.max(-hd,Math.min(hd,v.z)));
    n.copy(v).sub(c);if(n.lengthSq()>1e-8){n.normalize();v.copy(c).addScaledVector(n,r);}
    const R=Rf(v.y),rr=R+d/2+v.z,a=v.x/R;P.setXYZ(i,rr*Math.sin(a),v.y,rr*Math.cos(a));}
  g.computeVertexNormals();r3WeldN(g);const res={g,ink:r3Inflate(g,.2)};M.set(k,res);return res;}
function r3Inked(G,c,L){const T=R3.T,gp=new T.Group();gp.add(new T.Mesh(G.g,r3Mat(c,L)));gp.add(new T.Mesh(G.ink,R3.inkMat));return gp;}
function r3CargoPocket(th,side,AR,C,L,yc){const T=R3.T,r1=8+AR,r2=6.5+AR*.5,len=DIM.thigh-5,cy=-DIM.thigh/2-2.5;
  const Rl=y=>{const u=(len/2-(y-cy))/len;return r1+(r2-r1)*u+.5*Math.exp(-((u-.26)*(u-.26))/.045);};
  const gp=new T.Group();gp.rotation.y=side==='n'?.12:Math.PI-.12;th.add(gp);
  const body=r3Inked(r3BentBox(9,11,1.5,.6,y=>Rl(y+yc)-.15,'pk'+AR),C.pocket,L);body.position.y=yc;gp.add(body);       // bolsa con fuelle
  const flap=r3Inked(r3BentBox(10,3.8,.9,.4,y=>Rl(y+yc+4.2)+1.1,'pf'+AR),C.pocket,L);flap.position.y=yc+4.2;gp.add(flap);   // cartera
  const st=new T.Mesh(r3BentBox(10.1,1,.5,.22,y=>Rl(y+yc+2.7)+1.7,'ps'+AR).g,r3Mat(C.vest,L));st.position.y=yc+2.7;gp.add(st);   // orilla de color
  const mm=r3Mat(0x9ea4ac,L);mm.userData.metal=1;const sn=new T.Mesh(r3BentBox(1.6,1.6,.6,.3,y=>Rl(y+yc+3.2)+2.05,'pb'+AR).g,mm);
  sn.position.y=yc+3.2;gp.add(sn);return gp;}                                                       // broche
// ---- pelo con mechones: casco delgado pegado al cráneo (nacimiento del pelo limpio y degradado) + mechones curvos que siguen la cabeza, cada uno con grosor, raya y punta; color por vértice (raíz oscura, brillo y tono distinto por mechón). Todo fundido en 2 geometrías por peinado ----
function r3Build(def){
  const T=R3.T,L=[],root=new T.Group(),hips=new T.Group(),spine=new T.Group(),neck=new T.Group(),head=new T.Group();
  const PL=!!def.plain,isFel=def.look==='fel',isMur=def.look==='murillo',isEmm=def.look==='emmanuel',isInge=def.look==='inge',isBen=def.look==='benja',isAng=def.look==='angel',isGar=def.look==='garnacho',isLui=def.look==='luis',isSam=def.look==='samuel',isRic=def.look==='ricardo',isHum=isFel||isMur||isEmm||isInge||isBen||isAng||isGar||isLui||isSam||isRic,W=isMur?1.12:isEmm?1.06:isInge||isBen?1.14:isLui?1.18:isAng?.94:isGar?.95:isSam?.97:isRic?1.08:1,AR=isMur?.9:isEmm?.6:isInge||isBen?.7:isLui?.8:isAng?.15:isGar?.25:isSam?.3:isRic?.65:0;
  const C=isGar?{skin:0x9e6a48,hair:0x7a3f1c,shirt:0x1b2240,sleeve:0x9e6a48,vest:0xd4ef3a,refl:0xb8bcc2,strap:0x141416,pants:0x2e4a78,boot:0x6b3a22,dark:0x22252c,pocket:0x2a2c33}
    :isAng?{skin:0xa36c48,hair:0x0e0b0b,shirt:0x1b2240,sleeve:0xb17b56,vest:0xd4ef3a,refl:0xb8bcc2,strap:0x141416,pants:0x3e414a,boot:0x1b1c20,dark:0x22252c,pocket:0x353841}
    :isBen?{skin:0x93603f,hair:0x121014,shirt:0x182238,sleeve:0x2b4fb8,vest:0xd2ec3c,refl:0xb8bcc2,strap:0x141416,pants:0x6f7177,boot:0x1b1c20,dark:0x24262b,pocket:0x5f6166}
    :isRic?{skin:0x9e6a46,hair:0x141012,shirt:0x1a2540,sleeve:0x9e6a46,vest:0x1a2540,refl:0x22305a,strap:0x17171a,pants:0x6b665e,boot:0x18181a,dark:0x111114,pocket:0x1a2540}
    :isSam?{skin:0xb07c58,hair:0x17120f,shirt:0x1b2a4e,sleeve:0x1b2a4e,vest:0x1b2a4e,refl:0x24365f,strap:0x17171a,pants:0x55595f,boot:0x1a1a1c,dark:0x111114,pocket:0x1b2a4e}
    :isLui?{skin:0xa06a48,hair:0x121014,shirt:0x1d2029,sleeve:0x1d2029,vest:0x1d2029,refl:0x2c303a,strap:0x18181c,pants:0x2f333d,boot:0xf0f0ec,dark:0x1a1a1e,pocket:0x2f333d}
    :isInge?{skin:0x9e6646,hair:0x141012,shirt:0xe4ebf2,sleeve:0xe4ebf2,vest:0xe4ebf2,refl:0xb9cde0,strap:0x3a2418,pants:0x8c7656,boot:0x6e3f22,dark:0x2a2522,pocket:0x7e6a4c}
    :isEmm?{skin:0x9c6648,hair:0x3d3631,shirt:0x131316,sleeve:0xb07a58,vest:0xd6f03c,refl:0xb8bcc2,strap:0x141416,pants:0x82807a,boot:0x1c1c1e,dark:0x24262b,pocket:0x9d9b94,tat:0x3c4048,glove:0xd8ea3a}
    :isMur?{skin:0xa97552,hair:0x151111,shirt:0x1b2238,sleeve:0xb98460,vest:0xc8f031,refl:0xb4bac2,strap:0x111214,pants:0x4b4e56,boot:0x161618,dark:0x22252c,pocket:0x3e4148,tat:0x3a3d46}
    :isFel?{skin:0xbb8a63,hair:0x17120f,shirt:0x1f2a52,sleeve:0xeef0f4,vest:0xc6f22e,refl:0xdde2e8,strap:0x121316,pants:0x676c76,boot:0x1b1b1d,dark:0x2b2f36,pocket:0x5a5f68}
    :(()=>{const c=new T.Color(def.color).getHex(),d=new T.Color(def.shade).getHex();return{skin:c,hair:d,shirt:c,sleeve:c,vest:c,refl:d,strap:d,pants:c,boot:d,dark:d,pocket:c};})();
  if(def.C)Object.assign(C,typeof def.C==='function'?def.C(C):def.C);   // atuendo de fantasía por personaje (arena)
  if(def.tint&&!def.shadow){const tc=new T.Color(def.tint);for(const k of['shirt','vest','pants','strap','pocket','refl','sleeve','glove','boot','tat'])if(C[k]!==undefined&&C[k]!==C.skin)C[k]=new T.Color(C[k]).lerp(tc,def.tintK||.4).getHex();}
  const brows=[];let sawG=null,mouseG=null,pieG=null,hamG=null,cigG=null,drillG=null,clipG=null;
  root.add(hips);hips.position.y=DIM.thigh+DIM.shin+DIM.foot;
  // cadera y cinturón
  const PP=isHum?r3PelvP(W,AR):null,po=isHum?new T.Vector3():null;
  if(!isHum)hips.add(r3Box(28*W,16,22*W,C.pants,L));
  if(isHum){hips.add(r3Inked(r3PelvGeo(PP),C.pants,L));   // pelvis esculpida: cadera que se abre a los trocánteres, glúteos y vientre bajo
    const wa=r3Sph(14.5,C.shirt,L,0);wa.scale.set(.98*W,.34,.84*W);wa.position.y=8;hips.add(wa);   // cintura: une el torso con la cadera
    const SG=r3PantsSeams(PP,isInge||isSam||isRic?'dress':'work'),stc=isGar?0xc98a3c:new T.Color(C.pants).multiplyScalar(.58).getHex();
    hips.add(new T.Mesh(SG.seam,r3Mat(stc,L)));                                                          // costuras: bolsas, bragueta, costados y canesú
    if(SG.patch)hips.add(new T.Mesh(SG.patch,r3Mat(new T.Color(C.pants).multiplyScalar(.9).getHex(),L)));}   // bolsas de atrás
  if(isRic&&!PL){const badge=r3Box(1.2,10,6.5,0xf0ead8,L,0,.6);r3PelvPt(PP,-3,.42,.7,po);badge.position.copy(po);badge.rotation.y=-.42;hips.add(badge);const cl=r3Box(.6,2,2.6,0x5a8ac8,L,0,.2);r3PelvPt(PP,1.6,.42,1.2,po);cl.position.copy(po);cl.rotation.y=-.42;hips.add(cl);}   // gafete en el pantalón
  if(isSam&&!PL){const badge=r3Box(1.2,9,6.5,0xf4f4f0,L,0,.6);r3PelvPt(PP,-2,.22,.7,po);badge.position.copy(po);badge.rotation.y=-.22;hips.add(badge);const ph=r3Box(.4,3.4,2.6,0x5a6a8a,L,0,.2);r3PelvPt(PP,-.5,.24,1.2,po);ph.position.copy(po);ph.rotation.y=-.24;hips.add(ph);}   // gafete en el cinturón
  if(isInge&&!PL){const badge=r3Box(2,10,7,0xf4f4f4,L,.6,.6);r3PelvPt(PP,-6,1.13,1.1,po);badge.position.copy(po);badge.rotation.y=-1.13+Math.PI/2;hips.add(badge);const bc=r3Box(1.2,3,2,0x111111,L,0,.3);r3PelvPt(PP,1,1.13,1.4,po);bc.position.copy(po);bc.rotation.y=-1.13+Math.PI/2;hips.add(bc);}
  if(isHum){const BG=r3BeltGeo(PP,1.15),bm=r3Mat(C.strap,L),belt=new T.Group();belt.add(new T.Mesh(BG.g,bm));belt.add(new T.Mesh(BG.ink,R3.inkMat));hips.add(belt);   // cinturón curvo que abraza la cintura
    const lm=r3Mat(new T.Color(C.pants).multiplyScalar(.92).getHex(),L);hips.add(new T.Mesh(BG.lp,lm));hips.add(new T.Mesh(BG.lpi,R3.inkMat));   // presillas
    if(!isLui&&!PL)for(const s of[-1,1]){r3PelvPt(PP,1,s*.62,1.15+3,po);const p=r3Box(6,9,6,C.strap,L,1);p.position.copy(po);p.rotation.y=Math.atan2(-po.z,po.x);hips.add(p);}
    r3PelvPt(PP,5.9,0,1.15+.9,po);const buckle=r3Metal(r3Box(2,4,5,C.refl,L,0));buckle.position.copy(po);hips.add(buckle);}
  else{const j=r3Sph(7,C.dark,L);hips.add(j);}
  hips.add(spine);spine.position.y=7;const tor0=spine.children.length;
  // torso
  if(isFel){
    const shirt=r3Box(26,DIM.torso,22,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    if(!PL){const vest=r3Box(29,36,25,C.vest,L);vest.position.y=19;spine.add(vest);}
    if(!PL)for(const y of[11,24]){const s=r3Refl(r3Box(29.6,3,25.6,C.refl,L,0));s.position.y=y;spine.add(s);}
    if(!PL)for(const z of[-6.5,6.5]){const s=r3Box(1.6,40,3.6,C.strap,L,0);s.position.set(15,20,z);spine.add(s);const b=r3Box(1.6,40,3.6,C.strap,L,0);b.position.set(-15,20,z);spine.add(b);r3Buckle(L,15.9,29,z,spine);}
    if(!PL){const radio=r3Box(2.5,7,5,C.strap,L,0);radio.position.set(15.6,30,-8);spine.add(radio);
    const zip=r3Box(.8,34,1.2,0x8f9a2a,L,0,.2);zip.position.set(14.9,19,0);spine.add(zip);
    const hem=r3Box(29.4,2,25.4,0x9fbf22,L,0,.6);hem.position.y=2;spine.add(hem);}
    const nec=new T.Mesh(new T.TorusGeometry(6.6,1.6,8,18),r3Mat(C.shirt,L));nec.rotation.x=Math.PI/2;nec.position.y=DIM.torso-.5;spine.add(nec);
  }else if(isRic){   // polo azul marino de Fisher & Paykel: cuello, botones, playera negra abajo, logo blanco y «Generación V»
    const shirt=r3Box(30,DIM.torso,25,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    const chest=r3Sph(12,C.shirt,L,1);chest.scale.set(.66,.78,1.12);chest.position.set(5,31,0);spine.add(chest);
    const belly=r3Sph(12,C.shirt,L,1);belly.scale.set(.72,.62,1.08);belly.position.set(4,12,0);spine.add(belly);
    const vee=r3Box(.6,7,6,0x0d0d10,L,0,.4);vee.position.set(15.3,DIM.torso-4,0);spine.add(vee);   // playera negra
    const plk=r3Box(.6,10,2.4,0x141d36,L,0,.3);plk.position.set(15.6,DIM.torso-9,1.6);spine.add(plk);
    for(let i=0;i<2;i++){const b=r3Sph(.7,0x2a3658,L,0);b.position.set(15.9,DIM.torso-7-i*5,1.6);spine.add(b);}
    if(!PL){const logo=r3Box(.5,2.4,8,0xf2f4f8,L,0,.2);logo.position.set(15.6,32,-6.4);spine.add(logo);const logo2=r3Box(.5,.9,8,0xe8463c,L,0,.2);logo2.position.set(15.7,30.4,-6.4);spine.add(logo2);   // Fisher & Paykel
    const gen=r3Box(.5,1.6,6,0xdfe4ee,L,0,.2);gen.position.set(15.6,32,6.4);spine.add(gen);}   // «Generación V»
  }else if(isSam){   // camisa de trabajo azul marino de manga larga: botones, cuello con botón, bolsa con pluma y emblema blanco
    const shirt=r3Box(29,DIM.torso,24,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    const chest=r3Sph(11.5,C.shirt,L,1);chest.scale.set(.62,.75,1.1);chest.position.set(5,32,0);spine.add(chest);
    const plk=r3Box(.6,DIM.torso-4,2.4,0x16223f,L,0,.3);plk.position.set(14.8,DIM.torso/2,0);spine.add(plk);
    for(let i=0;i<5;i++){const b=r3Sph(.75,0x8a96b0,L,0);b.position.set(15.2,6+i*8,0);spine.add(b);}
    for(const z of[-1,1]){const col=r3Box(6,1.4,7,C.shirt,L,1,.4);col.position.set(9,DIM.torso+.5,z*6.5);col.rotation.x=z*.5;col.rotation.z=-.3;spine.add(col);}
    if(!PL){const pk=r3Box(.8,7,7,0x16223f,L,0,.4);pk.position.set(15,30,-6.2);spine.add(pk);const pen=r3Cyl(.6,5,0xdcdcdc,L,0);pen.position.set(15.3,34,-4.8);spine.add(pen);
    const logo=r3Box(.5,2.2,6,0xe8eef8,L,0,.2);logo.position.set(15.1,33,5.5);spine.add(logo);}
  }else if(isLui){   // suéter negro de cuello redondo, panzita y resorte abajo
    const shirt=r3Box(31,DIM.torso,26,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    const belly=r3Sph(14,C.shirt,L,1.2);belly.scale.set(.8,1,1.08);belly.position.set(7.5,14,0);spine.add(belly);      // panza
    const chest=r3Sph(12,C.shirt,L,1);chest.scale.set(.7,.8,1.15);chest.position.set(6,33,0);spine.add(chest);
    const hem=r3Box(32,4,27,0x16181f,L,0,1);hem.position.y=2;spine.add(hem);                                            // resorte
    for(let i=-3;i<=3;i++){const rb=r3Box(.5,3.6,.6,0x262a34,L,0,.2);rb.position.set(16.2,2,i*3.6);spine.add(rb);}
    const crew=new T.Mesh(new T.TorusGeometry(6.6,1.5,6,16),r3Mat(0x16181f,L));crew.rotation.x=Math.PI/2;crew.position.y=DIM.torso+.5;spine.add(crew);   // cuello redondo
    for(let i=0;i<4;i++){const wr=r3Box(.5,.5,14,0x262a34,L,0,.2);wr.position.set(17.2,26+i*5,0);wr.rotation.x=.04*(i%2?1:-1);spine.add(wr);}  // arrugas del tejido
  }else if(isInge){
    const shirt=r3Box(31,DIM.torso,26,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    const belly=r3Sph(13,C.shirt,L,1.2);belly.scale.set(.75,1,1.05);belly.position.set(7,15,0);spine.add(belly);      // panza
    if(!PL)for(let i=-2;i<=2;i++){const st=r3Box(.5,22,.6,C.refl,L,0,.2);st.position.set(15.8,36,i*4.6);spine.add(st);}       // rayas
    const plk=r3Box(.8,44,2.4,0xd4dce4,L,0,.3);plk.position.set(17.2,24,0);spine.add(plk);
    for(let i=0;i<5;i++){const bn=r3Sph(.75,0xf8f8f8,L,0);bn.position.set(i<2?16.4:17.6+(i-2)*.9,44-i*9,0);spine.add(bn);}
    if(!PL){const logo=r3Box(.6,2.4,6,0x2c3a5c,L,0,.3);logo.position.set(15.9,40,-7);spine.add(logo);
    const pk=r3Box(.8,7,7,0xd9e1e9,L,.5,.6);pk.position.set(15.9,35,7);spine.add(pk);}
    for(const z of[-5,5]){const cl=r3Box(6,3,6,C.shirt,L,.8,.8);cl.position.set(8,DIM.torso+1,z);cl.rotation.x=z>0?.5:-.5;spine.add(cl);}
  }else if(isGar){   // polo marino, chaleco neón arriba y negro abajo con bolsa de cierre, walkie naranja
    const shirt=r3Box(27,DIM.torso,22,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    if(!PL){const up=r3Box(29.5,20,24.5,C.vest,L);up.position.y=35;spine.add(up);
    const lo=r3Box(29.5,25,24.5,C.strap,L);lo.position.y=13;spine.add(lo);
    const band=r3Refl(r3Box(30,3.2,25,C.refl,L,0,1));band.position.y=25.5;spine.add(band);
    const zip=r3Box(.6,.8,12,0xc9a640,L,0,.2);zip.position.set(15.2,14,2);zip.rotation.x=.12;spine.add(zip);
    const walkie=r3Box(3.4,10,5,0xe8692a,L,1);walkie.position.set(16.2,31,-6);spine.add(walkie);
    const ant=r3Box(1.2,7,1.2,0x111214,L,0);ant.position.set(16.2,39,-4.8);spine.add(ant);}
  }else if(isAng){   // polo azul marino, chaleco neón con arnés, walkie naranja al pecho
    const shirt=r3Box(27,DIM.torso,22,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    if(!PL){const up=r3Box(29.5,22,24.5,C.vest,L);up.position.y=34;spine.add(up);
    const lo=r3Box(29.5,22,24.5,C.strap,L);lo.position.y=13;spine.add(lo);
    const band=r3Refl(r3Box(30,3,25,C.refl,L,0,1));band.position.y=24;spine.add(band);
    for(const z of[-6.5,6.5]){const st=r3Box(1.8,46,4,C.vest,L,0);st.position.set(15.2,22,z);spine.add(st);const sb=r3Box(1.8,46,4,C.vest,L,0);sb.position.set(-15.2,22,z);spine.add(sb);}
    const cross=r3Box(1.8,4,14,C.vest,L,0);cross.position.set(15.4,30,0);spine.add(cross);for(const z of[-6.5,6.5])r3Buckle(L,16.3,38,z,spine);
    const ring=new T.Mesh(new T.TorusGeometry(2.6,.8,6,12),r3Mat(0x9aa0a8,L));ring.position.set(15.9,12,4);ring.rotation.y=Math.PI/2;r3Metal(ring);spine.add(ring);
    const walkie=r3Box(3.4,10,5,0xe8692a,L,1);walkie.position.set(16.2,31,-8);spine.add(walkie);
    const ant=r3Box(1.2,7,1.2,0x111214,L,0);ant.position.set(16.2,39,-6.8);spine.add(ant);
    const scr=r3Box(.5,3,3,0x1d2a30,L,0,.3);scr.position.set(18,33,-8);spine.add(scr);}
    const plk=r3Box(1,8,3,0x232c48,L,0,.3);plk.position.set(13.6,DIM.torso-5,0);spine.add(plk);
  }else if(isBen){
    const shirt=r3Box(31,DIM.torso,26,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    const belly=r3Sph(12.5,PL?C.shirt:C.strap,L,1.1);belly.scale.set(.6,.9,1.05);belly.position.set(9,13,0);spine.add(belly);
    if(!PL){const up=r3Box(33.5,24,28.5,C.vest,L);up.position.y=35;spine.add(up);
    const lo=r3Box(33.5,22,28.5,C.strap,L);lo.position.y=12;spine.add(lo);
    const band=r3Refl(r3Box(34,3.4,29,C.refl,L,0,1));band.position.y=26;spine.add(band);
    const band2=r3Refl(r3Box(34,3,29,C.refl,L,0,1));band2.position.y=40;spine.add(band2);
    const zip=r3Box(.8,44,1.2,0x2a2a2a,L,0,.2);zip.position.set(17,24,0);spine.add(zip);
    const pk=r3Box(1.6,7,10,0x1e1e22,L,.6,1);pk.position.set(17.2,12,-7);spine.add(pk);}
  }else if(isEmm){
    const shirt=r3Box(29,DIM.torso,24,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    if(!PL){const up=r3Box(32,24,27,C.vest,L);up.position.y=35;spine.add(up);
    const lo=r3Box(32,22,27,C.strap,L);lo.position.y=12;spine.add(lo);
    const band=r3Refl(r3Box(32.6,3.4,27.6,C.refl,L,0,1));band.position.y=27;spine.add(band);
    const zip=r3Box(.8,44,1.2,0x2a2a2a,L,0,.2);zip.position.set(16.2,24,0);spine.add(zip);
    for(const z of[-7.5,7.5]){const pk=r3Box(1.6,8,8,0xc3dc30,L,.6,1);pk.position.set(16.4,34,z);spine.add(pk);
      const pk2=r3Box(1.6,8,9,0x1e1e22,L,.6,1);pk2.position.set(16.4,11,z);spine.add(pk2);}
    const badge=r3Box(.8,6,4,0xf2f2f2,L,.6,.5);badge.position.set(16.8,29,10.5);spine.add(badge);
    const clip=r3Sph(1.4,0xc9ccd2,L,0);clip.position.set(16.8,35,10.5);spine.add(clip);
    const red=r3Box(.6,2.4,4,0xc0392b,L,0,.3);red.position.set(17.1,28,10.5);spine.add(red);}
  }else if(isMur){
    const shirt=r3Box(30,DIM.torso,25,C.shirt,L);shirt.position.y=DIM.torso/2;spine.add(shirt);
    if(!PL){const up=r3Box(33,20,28,C.vest,L);up.position.y=36;spine.add(up);           // arnés/chaleco neón arriba
    const lo=r3Box(33,24,28,C.strap,L);lo.position.y=14;spine.add(lo);          // parte negra abajo
    for(const y of[30,19]){const b=r3Refl(r3Box(33.6,3,28.6,C.refl,L,0));b.position.y=y;spine.add(b);}
    for(const z of[-7.5,7.5]){const st=r3Box(1.8,46,4.2,C.vest,L,0);st.position.set(17,22,z);spine.add(st);r3Buckle(L,18.1,24.5,z,spine);}
    const ring=new T.Mesh(new T.TorusGeometry(3.2,.9,6,12),r3Mat(0x9aa0a8,L));ring.position.set(17.6,26,-2);ring.rotation.y=Math.PI/2;r3Metal(ring);spine.add(ring);
    const walkie=r3Box(3.4,10,5.2,0xe8692a,L,1);walkie.position.set(17.8,33,10);spine.add(walkie);
    const ant=r3Box(1.2,6,1.2,0x111214,L,0);ant.position.set(17.8,40,11.6);spine.add(ant);
    const radio=r3Box(3,12,5,0x0f1012,L,1);radio.position.set(17.8,16,-9);spine.add(radio);}
    const plk=r3Box(1,8,3,0x232c48,L,0,.3);plk.position.set(15.2,DIM.torso-5,0);spine.add(plk);
    for(const y of[DIM.torso-3,DIM.torso-7]){const bn=r3Sph(.7,0xe8e8e8,L,0);bn.position.set(15.8,y,0);spine.add(bn);}
  }else{const t=r3Cap(12,DIM.torso-22,C.shirt,L);t.position.y=DIM.torso/2;spine.add(t);const dot=r3Sph(4,C.dark,L,0);dot.position.set(11,32,0);spine.add(dot);}
  if(isHum)r3TorsoShape(spine,tor0,def.look);
  {const pc=isMur?[6.2,30,25]:isEmm?[5.9,29,24]:isBen?[5.9,31,26]:isRic?[5.9,30,25]:isGar||isAng?[5.2,27,22]:null;   // cuello del polo: [radio del cuello, ancho y fondo de la playera]
    if(pc){const G=r3CollarGeo(pc[0],pc[1],pc[2],W),cm=r3Mat(C.shirt,L),cg=new T.Group();cg.position.y=DIM.torso;
      cg.add(new T.Mesh(G.g,cm),new T.Mesh(G.ink,R3.inkMat));
      if(isEmm)cg.add(new T.Mesh(G.pip,r3Mat(0xeeeeea,L)));                                          // vivo blanco en la orilla (polo negro de Emmanuel)
      else cg.add(new T.Mesh(G.pip,r3Mat(new T.Color(C.shirt).multiplyScalar(.62).getHex(),L)));      // costura de la orilla
      spine.add(cg);}}
  spine.add(neck);neck.position.y=DIM.torso;
  if(isHum&&!isInge){const tr=r3Part(r3TrapGeo(W),C.shirt,L,.9);tr.position.set(-1,DIM.torso-3,0);spine.add(tr);}   // trapecios: pendiente del cuello al hombro
  const nk=isHum?r3Part(r3NeckGeo(isMur?6.2:isEmm||isInge||isBen||isLui||isRic?5.9:isSam?5.4:5.2,DIM.neck+4),C.skin,L,1.2):r3Cyl(5.2,DIM.neck+4,C.skin,L);nk.position.y=DIM.neck/2;neck.add(nk);
  if(isFel&&!PL){const hp=new T.Mesh(new T.TorusGeometry(8,2,8,18),r3Mat(C.dark,L));hp.rotation.x=Math.PI/2;hp.rotation.y=-.25;hp.position.y=1;neck.add(hp);
    for(const z of[-8,8]){const cup=r3Cyl(3.6,3,C.dark,L,1);cup.rotation.x=Math.PI/2;cup.position.set(1,1,z);neck.add(cup);}}
  neck.add(head);head.position.y=DIM.neck;
  const HP=HEADP[def.look];let sk;if(HP){sk=r3Part(r3HeadGeo(HP),C.skin,L,1.1);sk.children[0].material.vertexColors=true;}else{sk=r3Sph(12,C.skin,L);sk.scale.set(.95,1.12,.92);sk.position.y=12;}head.add(sk);
  if(isFel){
    head.add(r3Hair('fel',HAIRC.fel.c,L,def.xmas));
    for(const z of[-10.6,10.6]){const sb=r3Box(1.6,4.6,1.1,0x1e1714,L,0,.5);sb.position.set(3.2,13.6,z);head.add(sb);}
    for(const z of[-4.6,4.6]){r3Eye(head,L,z,{x:10.9,y:13.4,h:2.6,w:3.4,ih:2.2,iy:13.2,ic:0x2a1a12,hl:1,cov:0.30},C.skin);   // ojo real   // ojo
      
      const br=r3Brow(1.8,1.5,5,C.hair,L,z,def.look);br.position.set(10.9,17,z);br.rotation.x=z>0?-.15:.15;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      const ear=r3Ear(2.6,C.skin,L,z>0?1:-1);ear.position.set(-.5,12,z>0?11.2:-11.2);head.add(ear);}
    const nose=r3Part(r3NoseGeo(3.4,4.4,2.8),C.skin,L,.4);nose.position.set(11.4,10.6,0);nose.rotation.z=.12;head.add(nose);
    const lip=r3Lips(1.2,.9,4.4,0x7d4a3c,L,def.look);lip.position.set(10.9,6.9,0);head.add(lip);
    
  }
  if(isMur){
    head.add(r3Hair('murillo',HAIRC.murillo.c,L,def.xmas));   // corte degradado con textura arriba
    const beard=r3Part(r3BeardGeo(HEADP.murillo,'full',1.5),C.hair,L,.7);head.add(beard);                                // barba
    
    
    for(const z of[-4.8,4.8]){r3Eye(head,L,z,{x:11.5,y:13.6,h:2.2,w:3.4,ih:2,iy:13.5,ic:0x1e130e,hl:1,cov:0.27},C.skin);   // ojo real
      
      const br=r3Brow(2,2.2,5.8,C.hair,L,z,def.look);br.position.set(11.5,17.2,z);br.rotation.x=z>0?-.22:.22;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
              // patillas unidas a la barba
      const ear=r3Ear(2.8,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?12:-12);head.add(ear);}
    const nose=r3Part(r3NoseGeo(3.8,4.6,3.4),C.skin,L,.4);nose.position.set(12.2,10.8,0);nose.rotation.z=.12;head.add(nose);
    const lip=r3Lips(1.2,1.1,4.2,0x6e4034,L,def.look);lip.position.set(12.1,6.6,0);head.add(lip);
    const chain=new T.Mesh(new T.TorusGeometry(7.2,.45,5,16),r3Mat(0xd9dde2,L));chain.rotation.x=Math.PI/2;chain.position.y=1;neck.add(chain);
  }
  if(isInge){
    head.add(r3Hair('inge',HAIRC.inge.c,L,def.xmas));   // rizos
    for(const z of[-4.8,4.8]){r3Eye(head,L,z,{x:11.4,y:13.4,h:2.0,w:3.2,ih:1.9,iy:13.3,ic:0x1e130e,hl:1,cov:0.27},C.skin);   // ojo real
      
      const br=r3Brow(1.9,1.8,5.4,C.hair,L,z,def.look);br.position.set(11.3,17.2,z);br.rotation.x=z>0?-.2:.2;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      const ear=r3Ear(2.9,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?12.2:-12.2);head.add(ear);}
    const nose=r3Part(r3NoseGeo(4.2,5,3.8),C.skin,L,.4);nose.position.set(12.2,10.4,0);nose.rotation.z=.1;head.add(nose);
    const must=r3Box(2.6,2.6,9,C.hair,L,.5,1);must.position.set(12.2,7.6,0);head.add(must);                                   // bigotón
    for(const z of[-4.4,4.4]){const md=r3Box(2,4.6,1.8,C.hair,L,.4,.6);md.position.set(11.6,5.6,z);head.add(md);}
    
    const lip=r3Lips(1,1,3.4,0x7a4a3c,L,def.look);lip.position.set(11.8,5.4,0);head.add(lip);
  }
  if(isBen){
    head.add(r3Hair('benja',HAIRC.benja.c,L,def.xmas));   // lados rasurados y copete largo peinado de lado
    for(const z of[-4.8,4.8]){r3Eye(head,L,z,{x:11.4,y:13.3,h:1.6,w:3.2,ih:1.5,iy:13.1,ic:0x1e130e,hl:1,cov:0.46},C.skin);   // ojo real
                                  // párpado caído
      const br=r3Brow(1.9,1.6,5.4,C.hair,L,z,def.look);br.position.set(11.3,17.2,z);br.rotation.x=z>0?-.08:.08;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      const ear=r3Ear(2.9,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?12.1:-12.1);head.add(ear);}
    const nose=r3Part(r3NoseGeo(4.2,4.8,3.8),C.skin,L,.4);nose.position.set(12.2,10.6,0);nose.rotation.z=.1;head.add(nose);
    const must=r3Box(1.6,1.4,7,0x2a2020,L,0,.5);must.position.set(12.2,8,0);head.add(must);
    const gt=r3Part(r3BeardGeo(HEADP.benja,'goatee',.9),0x2a2020,L,.4);head.add(gt);
    const lip=r3Lips(1.1,1,4.2,0x7a4a3c,L,def.look);lip.position.set(11.8,6.6,0);head.add(lip);
    const cig=r3Cyl(.55,7,0xf4f1e8,L,.3);cig.rotation.z=Math.PI/2+.35;cig.position.set(15,5.6,1.6);head.add(cig);           // cigarro
    const filt=r3Cyl(.6,2.2,0xd99a4e,L,0);filt.rotation.z=Math.PI/2+.35;filt.position.set(12.6,6.4,1.6);head.add(filt);
    const ember=r3Sph(.75,0xff5a1f,L,0);ember.position.set(18.3,4.4,1.6);head.add(ember);
  }
  if(isRic){   // pelo negro corto con copete parado, sin barba, sonriente
    head.add(r3Hair('ricardo',HAIRC.ricardo.c,L,def.xmas));
    for(const z of[-4.8,4.8]){r3Eye(head,L,z,{x:11.4,y:13.4,h:1.6,w:3.2,ih:1.5,iy:13.3,ic:0x1a100c,hl:0,cov:0.28},C.skin);   // ojo real
      
      const br=r3Brow(1.9,1.6,5.4,0x141012,L,z,def.look);br.position.set(11.4,17.2,z);br.rotation.x=z>0?-.1:.1;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      const ear=r3Ear(2.9,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?12.4:-12.4);head.add(ear);}
    const nose=r3Part(r3NoseGeo(4.4,5,4.8),C.skin,L,.4);nose.position.set(12.1,10.4,0);nose.rotation.z=.08;head.add(nose);
    const smile=r3Box(1,1.5,6.4,0xf4f0e8,L,0,.5);smile.position.set(12,6.6,0);head.add(smile);   // sonrisa
    const lip=r3Lips(1.1,.8,7,0x6e3e2e,L,def.look,'lo');lip.position.set(11.8,5.4,0);head.add(lip);
    for(const z of[-3.8,3.8]){const ck=r3Box(.8,1.6,.8,0x7a4a34,L,0,.3);ck.position.set(11.9,7.2,z);ck.rotation.x=z>0?.5:-.5;head.add(ck);}
  }
  if(isSam){   // pelo oscuro peinado hacia atrás, lentes oscuros, bigote y barba de candado
    head.add(r3Hair('samuel',HAIRC.samuel.c,L,def.xmas));
    for(const z of[-4.7,4.7]){r3Eye(head,L,z,{x:11.4,y:13.2,h:1.8,w:3.2,ih:1.7,iy:13.1,ic:0x1a100c,hl:0,cov:0.33},C.skin);   // ojo real
      
      const br=r3Brow(1.9,1.5,5.2,0x17120f,L,z,def.look);br.position.set(11.4,17,z);br.rotation.x=z>0?-.14:.14;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      const ear=r3Ear(2.8,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?12:-12);head.add(ear);
      const fx=12.9,fm=0x2a2d33;   // lentes oscuros de armazón delgado
      for(const dy of[2.2,-2.3]){const b=r3Box(.6,.6,5.6,fm,L,0,.2);b.position.set(fx,13.2+dy,z);head.add(b);}
      for(const s of[-1,1]){const b=r3Box(.6,5,.6,fm,L,0,.2);b.position.set(fx,13.2,z+s*2.7);head.add(b);}
      const lens=new T.Mesh(new T.BoxGeometry(.25,4.2,5),r3ImpM(new T.MeshBasicMaterial({color:0x2f3d44,transparent:true,opacity:.78})));lens.position.set(fx+.1,13.1,z);head.add(lens);
      const tmp=r3Box(11.5,.6,.6,fm,L,0,.2);tmp.position.set(6.8,14.6,z>0?7.9:-7.9);tmp.rotation.y=z>0?-.36:.36;head.add(tmp);}
    const bridge=r3Box(.6,.6,2.6,0x2a2d33,L,0,.2);bridge.position.set(12.9,14.2,0);head.add(bridge);
    const nose=r3Part(r3NoseGeo(4,4.6,4.4),C.skin,L,.4);nose.position.set(12.1,10.4,0);nose.rotation.z=.08;head.add(nose);
    const must=r3Box(1.3,1.1,6.4,0x1a1412,L,0,.4);must.position.set(12.3,8,0);head.add(must);
    const bd=r3Part(r3BeardGeo(HEADP.samuel,'candado',.75),0x1d1612,L,.4);head.add(bd);
    const lip=r3Lips(1.1,.9,4.6,0x7a4a3c,L,def.look);lip.position.set(11.6,6.4,0);head.add(lip);
  }
  if(isLui){   // pelo negro corto con volumen arriba, lentes de armazón negro, bigote delgado y chivo ralo, sonriente
    head.add(r3Hair('luis',HAIRC.luis.c,L,def.xmas));
    for(const z of[-4.7,4.7]){r3Eye(head,L,z,{x:11.4,y:13.2,h:1.8,w:3.2,ih:1.7,iy:13.1,ic:0x1a100c,hl:1,cov:0.33},C.skin);   // ojo real
      
      const br=r3Brow(1.9,1.6,5.4,0x121014,L,z,def.look);br.position.set(11.4,17,z);br.rotation.x=z>0?-.12:.12;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      const ear=r3Ear(3,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?12.3:-12.3);head.add(ear);
      // lentes: armazón rectangular negro
      const fz=z,fx=12.9,fm=0x111114;
      for(const [w,h,dy,dz] of [[.7,.8,2.1,0],[.7,.8,-2.1,0]]){const b=r3Box(w,h,5.4,fm,L,0,.2);b.position.set(fx,13.2+dy,fz);head.add(b);}
      for(const s of[-1,1]){const b=r3Box(.7,4.9,.8,fm,L,0,.2);b.position.set(fx,13.2,fz+s*2.6);head.add(b);}
      const lens=new T.Mesh(new T.BoxGeometry(.2,3.6,4.6),r3ImpM(new T.MeshBasicMaterial({color:0xcfe6ff,transparent:true,opacity:.22})));lens.position.set(fx+.1,13.2,fz);head.add(lens);
      const tmp=r3Box(11.5,.7,.7,fm,L,0,.2);tmp.position.set(6.8,14.3,z>0?7.9:-7.9);tmp.rotation.y=z>0?-.36:.36;head.add(tmp);}           // patitas
    const bridge=r3Box(.7,.7,2.6,0x111114,L,0,.2);bridge.position.set(12.9,14,0);head.add(bridge);
    const nose=r3Part(r3NoseGeo(4.4,4.8,4.6),C.skin,L,.4);nose.position.set(12.1,10.4,0);nose.rotation.z=.08;head.add(nose);
    const must=r3Box(1.2,.9,6.6,0x1a1412,L,0,.4);must.position.set(12.3,8,0);head.add(must);                                 // bigote delgado
    const gt=r3Part(r3BeardGeo(HEADP.luis,'goatee',.6),0x1f1814,L,.4);head.add(gt);                                     // chivo ralo
    const lip=r3Lips(1.1,1,5.4,0x7a4a3c,L,def.look);lip.position.set(11.6,6.5,0);head.add(lip);                                   // sonrisa
  }
  if(isGar){   // pelo teñido cobre con volumen hacia adelante y de lado, bigotito y chivo, arete
    head.add(r3Hair('garnacho',HAIRC.garnacho.c,L,def.xmas));   // copete cobre con raíz oscura
    for(const z of[-4.6,4.6]){r3Eye(head,L,z,{x:11.2,y:13.4,h:2.0,w:3.2,ih:1.9,iy:13.3,ic:0x1a100c,hl:1,cov:0.35},C.skin);   // ojo real
      
      const br=r3Brow(1.8,1.3,5.2,0x3a2216,L,z,def.look);br.position.set(11.3,17,z);br.rotation.x=z>0?-.18:.18;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      const ear=r3Ear(2.8,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?11.9:-11.9);head.add(ear);}
    const ring=r3Sph(.9,0xd9dde3,L,0);ring.position.set(-.4,9.2,-12.4);head.add(ring);                                      // arete
    const nose=r3Part(r3NoseGeo(3.8,4.6,3.8),C.skin,L,.4);nose.position.set(11.9,10.6,0);nose.rotation.z=.1;head.add(nose);
    const must=r3Box(1.2,.9,6.2,0x2a1a12,L,0,.4);must.position.set(12,8.2,0);head.add(must);                              // bigotito delgado
    const gt=r3Part(r3BeardGeo(HEADP.garnacho,'goatee',.9),0x2a1a12,L,.4);head.add(gt);                                // chivo
    const lip=r3Lips(1.1,1,4.8,0x7a4a3c,L,def.look);lip.position.set(11.4,6.6,0);lip.rotation.y=.12;head.add(lip);          // media sonrisa
  }
  if(isAng){   // joven, cara lisa, pelo lacio negro con fleco hacia la frente
    head.add(r3Hair('angel',HAIRC.angel.c,L,def.xmas));   // lacio con fleco
    for(const z of[-4.6,4.6]){r3Eye(head,L,z,{x:11.2,y:13.4,h:2.0,w:3.2,ih:1.9,iy:13.3,ic:0x1a100c,hl:1,cov:0.24},C.skin);   // ojo real
      
      const br=r3Brow(1.8,1.4,5.2,C.hair,L,z,def.look);br.position.set(11.2,17,z);br.rotation.x=z>0?-.1:.1;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      const ear=r3Ear(2.8,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?11.9:-11.9);head.add(ear);}
    const nose=r3Part(r3NoseGeo(3.8,4.4,3.6),C.skin,L,.4);nose.position.set(11.9,10.6,0);nose.rotation.z=.1;head.add(nose);
    const lip=r3Lips(1.1,1,4.6,0x7a4a3c,L,def.look);lip.position.set(11.4,6.6,0);head.add(lip);
    
  }
  if(isEmm){
    var helmG=new T.Group();helmG.visible=false;head.add(helmG);   // casco de seguridad verde (sale en su súper)
    {const g1=0x2fbf4a,g2=0x26a33e;const dome=r3Part(new T.SphereGeometry(13.8,22,11,0,Math.PI*2,0,Math.PI/2),g1,L,1.3);dome.scale.set(1.1,1.0,1.04);dome.position.set(.6,15.6,0);helmG.add(dome);
      const brim=r3Part(new T.CylinderGeometry(16.6,17.2,1.6,26),g2,L,1.1);brim.scale.set(1.04,1,.9);brim.position.set(1.2,15.8,0);helmG.add(brim);
      const peak=r3Box(9,1.5,22,g2,L,.8,.6);peak.position.set(17,15.6,0);peak.rotation.z=-.12;helmG.add(peak);
      const ridge=r3Box(26,2.6,4.2,0x3ad957,L,.6,1);ridge.position.set(.6,28.6,0);helmG.add(ridge);
      const band=r3Part(new T.CylinderGeometry(14.4,14.4,2.4,24,1,true),0xe8e8e8,L,0);band.scale.set(1.1,1,1.04);band.position.set(.6,17.6,0);helmG.add(band);}
    const buzz=r3Part(r3BeardGeo(HEADP.emmanuel,'scalp',.45),0x6e5a4c,L,.8);head.add(buzz);        // rapado pegado al cráneo
    for(const z of[-4.8,4.8]){r3Eye(head,L,z,{x:11.2,y:13.4,h:2.1,w:3.2,ih:1.9,iy:13.3,ic:0x1e130e,hl:1,cov:0.24},C.skin);   // ojo real
      const br=r3Brow(1.8,1.4,5.2,0x3a302a,L,z,def.look);br.position.set(11.4,17.4,z);br.rotation.x=z>0?-.12:.12;head.add(br);brows.push({m:br,z,y:br.position.y,rx:br.rotation.x});
      for(const [h,d,y,dz] of[[1,7.4,2.2,0],[.7,7.4,-2.25,0],[5.2,.8,0,3.3],[5.2,.8,0,-3.3]]){const fr=r3Box(1.4,h,d,0x0d0d0f,L,0,.3);fr.position.set(12.4,13.6+y,z+dz);head.add(fr);}                               // armazón de lentes
      const ln=r3Box(.6,3.8,6,0xa9bccd,L,0,.6);ln.position.set(13.2,13.6,z);{const lm=ln.children[0].material;lm.transparent=true;lm.opacity=.28;lm.depthWrite=false;}head.add(ln);
      const tm=r3Box(12,1.2,.9,0x0d0d0f,L,0,.3);tm.position.set(6,14.6,z>0?11.6:-11.6);head.add(tm);                      // patitas
      const ear=r3Ear(2.8,C.skin,L,z>0?1:-1);ear.position.set(-.6,12,z>0?11.9:-11.9);head.add(ear);}
    const brg=r3Box(1.2,1.4,2.4,0x0d0d0f,L,0,.4);brg.position.set(12.8,14.4,0);head.add(brg);
    const nose=r3Part(r3NoseGeo(3.6,4.4,3.2),C.skin,L,.4);nose.position.set(12,10.6,0);nose.rotation.z=.12;head.add(nose);
    const stub=r3Part(r3BeardGeo(HEADP.emmanuel,'full',.35),0x6d625a,L,0);head.add(stub);                                // sombra de barba rala
    const goat=r3Part(r3BeardGeo(HEADP.emmanuel,'candado',1.1),0x8a8079,L,.5);head.add(goat);                         // candado canoso
    const lip=r3Lips(1.1,1,4.2,0x7a4a3c,L,def.look);lip.position.set(11.6,6.8,0);head.add(lip);
  }
  let lids=null;
  if(isHum){const sh=new T.Color(C.skin).multiplyScalar(.78).getHex(),fx=isMur?.6:isEmm||isInge||isBen?.4:0;
    if(!HEADP[def.look])for(const z of[-4.7,4.7]){const so=r3Box(1,1.3,4.2,sh,L,0,.4);so.position.set(10.9+fx,15.6,z);head.add(so);}
    // párpados móviles: bajan desde arriba (pivote en el borde superior del ojo) para parpadear o apretar los ojos
    const E=isFel?[10.9,13.4,2.6]:isMur?[11.5,13.6,2.2]:isInge?[11.4,13.4,2]:[11.2,13.4,2.1],lh=E[2]+.7,lc=new T.Color(C.skin).multiplyScalar(.88).getHex();
    lids=[];for(const z of[-1,1]){const g=new T.Group();g.position.set(E[0]+.62,E[1]+E[2]/2+.35,z*(isFel?4.6:4.8));
      const b=r3Box(1.5,lh,3.9,lc,L,0,.5);b.position.y=-lh/2;g.add(b);const ls=r3Box(1.6,.45,4,0x241812,L,0,.2);ls.position.y=-lh+.2;g.add(ls);
      g.scale.y=.001;g.visible=false;head.add(g);lids.push(g);}
    if(isFel){const ad=r3Box(1.6,2.4,2,C.skin,L,0,.6);ad.position.set(4.6,-1,0);neck.add(ad);}}                                  // manzana de Adán
  // boca móvil: cavidad oscura metida en la cara + dientes de arriba + labio inferior que baja; cerrada = invisible
  let mouth=null;
  if(isHum){const MA=isFel?[11.4,6.4,3.6,2.4]:isMur?[13,6,3.8,2.4]:isInge?[12.5,4.9,3.6,2.4]:isEmm?[12.9,6.3,3.6,2.4]:isBen?[12.1,6.1,3.8,1.8]:[11.6,6.1,3.6,2.4];
    const g=new T.Group();g.position.set(MA[0],MA[1],0);g.visible=false;head.add(g);
    const cav=r3Box(2.6,1,MA[2],0x2a0d0e,L,0,.3);cav.position.x=-1.3;g.add(cav);
    const tongue=r3Box(1.6,.6,MA[2]*.7,0x9c4a4a,L,0,.25);tongue.position.x=-1;g.add(tongue);
    const teeth=r3Box(.5,.6,MA[2]*.85,0xeeeae0,L,0,.2);teeth.position.set(-.2,-.35,0);g.add(teeth);
    const lo=r3Box(1,.9,MA[2]+.4,0x7a4a3c,L,0,.4);lo.position.x=-.35;g.add(lo);
    mouth={g,cav,tongue,teeth,lo,h:MA[3]};}
  // brazos: n = lado cercano a la cámara (brazo de atrás, derecho), f = lado lejano (brazo de adelante)
  const arm={},leg={};
  for(const side of['n','f']){const z=(side==='n'?1:-1)*DIM.shoulderZ;
    const up=new T.Group();up.position.set(0,DIM.torso-6,z);spine.add(up);
    const slv=isHum&&(isFel||isMur||isEmm||isGar||isAng||isBen||isRic);   // manga corta con bastilla (orilla limpia contra el brazo)
    if(slv){const r1=5.3+AR,r2=4.3+AR*.8,ln=DIM.upper-8,ba=.9+AR*.5,yc=-DIM.upper/2-1,rA=y=>{const u=Math.max(0,Math.min(1,(ln/2-(y-yc))/ln));return r1+(r2-r1)*u+ba*Math.exp(-((u-.42)*(u-.42))/.045);};
      let mx=0;for(let y=-4;y>=-17;y-=.5)mx=Math.max(mx,rA(y));const yh=isRic?-16:-15.5,rs=mx+(isRic?1.4:.65),SG=r3SleeveGeo(5.8+AR*.6,+rs.toFixed(2),yh,rA,def.look);
      const sg=new T.Group();sg.add(new T.Mesh(SG.g,r3Mat(C.shirt,L)),new T.Mesh(SG.ink,R3.inkMat));up.add(sg);up.userData.slv={rs,yh};}
    else{const sl=r3Cap(5.8+AR*.6,8,C.shirt,L);sl.position.y=-6;up.add(sl);}const shJ=isHum?r3Part(r3DeltGeo(6.5+AR*.6,side==='n'?1:-1),C.shirt,L,.8):r3Sph(6.4+AR*.6,C.shirt,L,0);if(isHum)shJ.position.y=.6;up.add(shJ);   // deltoide esculpido (en vez de bola)
    const ua=isHum?r3Limb(5.3+AR,4.3+AR*.8,DIM.upper-8,.42,.9+AR*.5,C.sleeve,L):r3Cap(5+AR,DIM.upper-10,C.sleeve,L);ua.position.y=-DIM.upper/2-1;up.add(ua);
    const fo=new T.Group();fo.position.y=-DIM.upper;up.add(fo);
    const SD=side==='n'?1:-1,elJ=isHum?r3Part(r3ElbowGeo(4.85+AR,SD),isMur?C.skin:C.sleeve,L,.5):r3Sph(4.9+AR,isMur?C.skin:C.sleeve,L,0);fo.add(elJ);   // codo esculpido (sin bola de muñeco)
    const FR=[5.1+AR,3.5+AR*.5,DIM.fore-7],fa=isHum?r3Part(r3ForeGeo(FR[0],FR[1],FR[2],SD),isMur||isEmm?C.skin:C.sleeve,L):r3Cap(4.6+AR,DIM.fore-9,isMur||isEmm?C.skin:C.sleeve,L);fa.position.y=-DIM.fore/2;fo.add(fa);
    if(isHum&&(isFel||isBen||isInge||isSam||isLui))r3ElbowCloth(T,L,C.sleeve,up,fo,4.5+AR*.8,5+AR);   // arrugas de la manga larga en el pliegue del codo
    if(isBen){const cf=r3Cyl(5.7,3,C.sleeve,L,.8);cf.position.y=-DIM.fore+5;fo.add(cf);}
    if(isEmm){const rb=r3Cyl(up.userData.slv.rs+.12,1,0xf0f0f0,L,0);rb.position.y=up.userData.slv.yh+1.6;up.add(rb);
      const tt=r3Part(r3ForeGeo(FR[0]+.2,FR[1]+.2,FR[2]-8,SD),C.tat,L,0);tt.position.y=-DIM.fore/2+.5;fo.add(tt);const tu=r3Cap(5.5,5,C.tat,L,0);tu.position.y=-DIM.upper+6;up.add(tu);
      const gs=r3Cyl(4.9,3.4,0x111111,L,.8);gs.position.y=-DIM.fore+1.5;fo.add(gs);}
    if(isMur){
      if(side==='n'){const tt=r3Part(r3ForeGeo(FR[0]+.2,FR[1]+.2,FR[2]-8,SD),C.tat,L,0);tt.position.y=-DIM.fore/2+.5;fo.add(tt);
        const br=new T.Mesh(new T.TorusGeometry(5.4,.55,5,14),r3Mat(0xd9dde2,L));br.rotation.x=Math.PI/2;br.position.y=-DIM.fore+3;fo.add(br);}}
    if(isGar){
      if(side==='n'){const tt=r3Box(4.4,5,5.2,0x2a2f3a,L,0,1.2);tt.position.set(.5,-DIM.fore+6,0);fo.add(tt);}}   // tatuaje en la mano
    if(isAng){
      if(side==='f'){const wt=r3Cyl(5.0,3.2,0x1a1b1e,L,.6);wt.position.y=-DIM.fore+3.4;fo.add(wt);const fc=r3Box(2.6,3.6,4.2,0xc9ccd2,L,0,.5);fc.position.set(4.6,-DIM.fore+3.4,0);fo.add(fc);}}
    if(isFel&&side==='f'){const w=r3Cyl(5.2,3.6,C.dark,L,1);w.position.y=-DIM.fore+5;fo.add(w);}
    const wr=r3Sph(3.9+AR*.6,C.skin,L,0);wr.position.y=-DIM.fore+2;fo.add(wr);
    if(isFel){const cf=r3Cyl(5.1,3,C.sleeve,L,.8);cf.position.y=-DIM.fore+6.5;fo.add(cf);}
    if(isSam){const cf=r3Cyl(5.6,3.4,0x16223f,L,.8);cf.position.y=-DIM.fore+5.5;fo.add(cf);}   // puño de la camisa
    if(isRic){const hem=r3Cyl(up.userData.slv.rs+.1,1.3,0x141d36,L,0);hem.position.y=up.userData.slv.yh+1.1;up.add(hem);}   // manga corta del polo
    if(isLui){const cf=r3Cyl(5.7,3.4,0x16181f,L,.8);cf.position.y=-DIM.fore+5.5;fo.add(cf);if(side==='n'){const wt=r3Cyl(5.2,2.6,0xb8bcc4,L,.8);wt.position.y=-DIM.fore+1.4;fo.add(wt);const fc=r3Box(1.2,3.2,3.2,0x2a2e36,L,0,.6);fc.position.set(4.6,-DIM.fore+1.4,0);fo.add(fc);}}   // puño del suéter y reloj plateado
    if(isInge){const cf=r3Cyl(5.9,3.6,0xf2f5f8,L,.8);cf.position.y=-DIM.fore+5;fo.add(cf);if(side==='f'){const wt=r3Cyl(5.0,2.6,0x1d2a30,L,.6);wt.position.y=-DIM.fore+1.2;fo.add(wt);}}
    const hand=isEmm&&!PL?r3Hand(C.glove,L,side,C.skin):r3Hand(C.skin,L,side,undefined,isLui);fo.add(hand);
    const handO=isEmm&&!PL?null:r3Hand(C.skin,L,side,undefined,true);if(handO){handO.visible=false;fo.add(handO);}   // mano abierta (para cubrirse sin técnica)
    if(isBen&&side==='f'){const sw=new T.Group();sw.visible=false;hand.add(sw);   // serrucho: mango de madera y hoja con dientes
      const hd=r3Box(7,10,4,0x8a5a2b,L,.8,1.4);hd.position.set(1,-3,0);sw.add(hd);
      const bl=r3Box(10,38,.9,0xc9ced6,L,.7,.3);bl.position.set(0,-28,0);sw.add(bl);
      const tip=r3Box(6,4,.9,0xc9ced6,L,.5,.2);tip.position.set(-2,-48,0);sw.add(tip);
      for(let i=0;i<9;i++){const th=r3Box(1.6,1.6,.7,0x8f949c,L,0,.1);th.rotation.z=.785;th.position.set(-5.3,-12-i*4,0);sw.add(th);}
      const hole=r3Box(3,4,1.2,0x5a3a1a,L,0,.6);hole.position.set(1,-3,0);sw.add(hole);sawG=sw;}
    if(isRic&&side==='f'){const cb=new T.Group();cb.visible=false;hand.add(cb);   // tabla con el check list
      const bd=r3Box(1.6,27,20,0xe2c27a,L,0,.6);bd.position.set(3,-12,0);cb.add(bd);const tab=r3Box(1.6,3,7,0xd6b468,L,0,.4);tab.position.set(3,2.6,4);cb.add(tab);   // carpeta manila con hojas
      for(let i=0;i<3;i++){const pa=r3Box(.4,24,18,0xfbfbf7,L,0,.2);pa.position.set(1.9-i*.3,-11.8+i*.4,.4-i*.5);cb.add(pa);}
      const ln=r3Box(.3,.8,8,0x2a2a33,L,0,.1);ln.position.set(4,-22,-3);cb.add(ln);cb.rotation.z=-.3;clipG=cb;}   // la raya de la firma (vacía)
    if(isSam&&side==='f'){const dg=new T.Group();dg.visible=false;hand.add(dg);   // taladro: cuerpo amarillo, mango negro, broquero y broca que gira
      const bd=r3Box(16,8,6.5,0xf2c30f,L,1,2);bd.position.set(9,-6,0);dg.add(bd);const hd=r3Box(5,12,5.5,0x1c1c1e,L,1,1.6);hd.position.set(2,-1,0);dg.add(hd);
      const bat=r3Box(7,4,7,0x1c1c1e,L,1,1.4);bat.position.set(2,6,0);dg.add(bat);const ch=r3Cyl(2.4,5,0x8a8f99,L,.6);ch.rotation.z=Math.PI/2;ch.position.set(19,-6,0);dg.add(ch);
      const bit=new T.Group();bit.position.set(22,-6,0);bit.rotation.z=-Math.PI/2;dg.add(bit);const b1=r3Cyl(.9,13,0xc9ced6,L,.3);b1.position.y=6.5;bit.add(b1);
      for(let i=0;i<5;i++){const sp=r3Box(2.2,.5,.5,0xe8ecf2,L,0,.1);sp.position.y=3+i*2.2;sp.rotation.y=i*1.2;bit.add(sp);}dg.bit=bit;dg.position.set(0,-3,0);drillG=dg;}
    if((isMur||isSam)&&side==='f'){const cg=new T.Group();cg.visible=false;hand.add(cg);   // cigarrito de la victoria
      const cg1=r3Cyl(1.1,11,0xf4f1ea,L,.4);cg1.position.set(6,-4,1.5);cg1.rotation.z=Math.PI/2;cg.add(cg1);
      const tip=r3Cyl(1.15,2.2,0xff6a1a,L,0);tip.position.set(12.4,-4,1.5);tip.rotation.z=Math.PI/2;cg.add(tip);
      const fl=r3Cyl(1.12,3,0xd8a050,L,0);fl.position.set(1,-4,1.5);fl.rotation.z=Math.PI/2;cg.add(fl);cigG=cg;}
    if(isGar&&side==='f'){const pg=new T.Group();pg.visible=false;hand.add(pg);   // pastel: plato, crema y cereza
      const pl=r3Cyl(9,1.4,0xe9e4d8,L,.6);pl.position.set(5,-6,0);pl.rotation.z=Math.PI/2;pg.add(pl);
      const cr=r3Sph(8,0xfffaf0,L,.7);cr.scale.set(.45,1,1);cr.position.set(8,-6,0);pg.add(cr);
      const ch=r3Sph(1.8,0xd8202c,L,.3);ch.position.set(11.4,-6,0);pg.add(ch);pieG=pg;
      const hg=new T.Group();hg.visible=false;hand.add(hg);   // martillo de juguete rojo y amarillo
      const hd=r3Cyl(1.6,26,0xf5c518,L,.6);hd.position.set(0,-14,0);hg.add(hd);
      const hm=r3Cyl(6.5,15,0xe0262f,L,.9);hm.position.set(0,-28,0);hm.rotation.x=Math.PI/2;hg.add(hm);
      for(const z of[-8,8]){const cp=r3Cyl(6.8,1.6,0xf5c518,L,.4);cp.position.set(0,-28,z);cp.rotation.x=Math.PI/2;hg.add(cp);}
      hamG=hg;}
    if(isInge&&side==='n'){const mo=new T.Group();mo.visible=false;hand.add(mo);   // mouse con cable para dar latigazos
      for(let i=0;i<4;i++){const cb=r3Box(.9,11,.9,0x1a1b1f,L,0,.3);cb.position.set(-i*1.2,-7-i*10.5,0);cb.rotation.z=.08*i;mo.add(cb);}
      const ms=r3Box(4.4,7,5,0x2c2f36,L,.8,2);ms.position.set(-5,-49,0);mo.add(ms);const bt=r3Box(4.6,2.4,5.2,0x6e7480,L,0,1);bt.position.set(-5,-46,0);mo.add(bt);
      const led=r3Box(.6,1.2,1.2,0x37e0ff,L,0,.2);led.position.set(-2.6,-50,0);mo.add(led);mouseG=mo;}
    if(isInge&&side==='n'&&!PL){const ph=r3Box(2,13,6.4,0x111216,L,.8,1);ph.position.set(3.5,-3,0);hand.add(ph);const scr=r3Box(.4,11,5,0x2b4a6b,L,0,.4);scr.position.set(4.6,-3,0);hand.add(scr);}
    arm[side]={up,fo,hand,handO};
    const th=new T.Group();th.position.set(0,-4,(side==='n'?1:-1)*DIM.hipZ);hips.add(th);
    const hpJ=r3Sph(isHum?8.4+AR:7.9+AR,C.pants,L,0);if(isHum){hpJ.scale.set(1,1.1,1);hpJ.position.y=.5;}th.add(hpJ);   // unión de la cadera con el muslo, sin hueco
    const tm=isHum?r3Limb(8+AR,6.5+AR*.5,DIM.thigh-5,.26,.5,C.pants,L):r3Cap(7.4+AR,DIM.thigh-14,C.pants,L);tm.position.y=isHum?-DIM.thigh/2-2.5:-DIM.thigh/2;th.add(tm);   // muslo que llega hasta la rodilla (sin cintura de muñeco)
    if(isMur){const lp=r3Cyl(8.9,3.2,C.vest,L,1);lp.position.y=-9;lp.rotation.z=.25;th.add(lp);}
    if(isHum&&!PL)r3CargoPocket(th,side,AR,C,L,-DIM.thigh/2);   // bolsa de carga doblada sobre el muslo, con cartera, orilla de color y broche
    const sh=new T.Group();sh.position.y=-DIM.thigh;th.add(sh);
    const knJ=r3Sph(isHum?6.45+AR*.5:6.5+AR*.5,C.pants,L,0);sh.add(knJ);
    const sm=isHum?r3Limb(6.5+AR*.3,5.6,DIM.shin-10,.3,.7,C.pants,L):r3Cap(6.4,DIM.shin-12,C.pants,L);sm.position.y=-DIM.shin/2;sh.add(sm);
    if(isHum)r3KneeCloth(T,L,C.pants,th,sh,AR,isInge);   // rótula bajo la tela y pliegues del pantalón (sin bola de muñeco)
    const ft=new T.Group();ft.position.y=-DIM.shin;sh.add(ft);
    let hem=null;if(isHum)hem=r3Hem(sh,ft,isInge||isSam||isRic?'dress':isLui?'sneaker':'boot',isGar?'jeans':isInge||isSam||isRic?'press':'work',AR,(side==='n'?3:7)+def.look.length,C.pants,L);   // bastilla con caída: la tela se apila sobre la bota
    else{const cuff=r3Cyl(7.4,3.6,C.pants,L,1);cuff.position.y=5;ft.add(cuff);}                       // bastilla del pantalón (muñecos)
    {const kind=isInge||isSam||isRic?'dress':isLui?'sneaker':'boot',sc=isLui?0xffffff:isInge?0x4a2a18:isBen?0xe8e6e0:isHum?0x3b3633:C.shade?new T.Color(def.shade).getHex():C.boot;   // calzado esculpido (suela, vira, puntera, talón y agujetas)
      r3Shoe(ft,kind,{boot:C.boot,toe:isLui?0xf4f4f0:isInge?0x5a3119:isBen?0x2b2c30:isHum?0x2a2b2e:C.boot,sole:sc,welt:isLui?0xd2d3d6:isInge?0x6b4128:new T.Color(sc).lerp(new T.Color(C.boot),.45).offsetHSL(0,0,.06).getHex(),
        lace:isHum?(isInge?0x2a1a10:isLui?0xe6e6e2:isGar?0xb08c58:0x9a958b):null},L);}
    const soleP=new T.Object3D();soleP.position.set(15,-DIM.foot,0);ft.add(soleP);const heel=new T.Object3D();heel.position.set(-5,-DIM.foot,0);ft.add(heel);
    leg[side]={th,sh,ft,sole:soleP,heel,hem};}
  // puntos para apoyar en el piso
  const probes=[leg.n.sole,leg.n.heel,leg.f.sole,leg.f.heel];
  for(const p of[[0,26,0],[-10,14,0],[10,14,0]]){const q=new T.Object3D();q.position.set(...p);head.add(q);probes.push(q);}
  for(const s of['n','f']){const q=new T.Object3D();q.position.y=-DIM.fore-7;arm[s].fo.add(q);probes.push(q);
    const k=new T.Object3D();k.position.set(4,0,0);leg[s].sh.add(k);probes.push(k);}
  for(const p of[[-14,-8,0],[14,-8,0],[-14,DIM.torso,0]]){const q=new T.Object3D();q.position.set(...p);(p[1]>0?spine:hips).add(q);probes.push(q);}
  if(isHum&&!def.shadow){const sk=new T.Color(C.skin);for(const m of L){const c=m.color;if(Math.abs(c.r-sk.r)+Math.abs(c.g-sk.g)+Math.abs(c.b-sk.b)<.09)m.userData.skin=1;}}   // piel: manos, cara, brazos
  if(def.xmas&&isHum){const hg=new T.Group();hg.position.set(-1,23,0);hg.rotation.z=.3;head.add(hg);   // gorro de Santa
    const brim=new T.Mesh(new T.TorusGeometry(12.6,2.6,8,20),r3Mat(0xf4f4f4,L));brim.rotation.x=Math.PI/2;hg.add(brim);
    const cone=new T.Mesh(new T.ConeGeometry(12.2,22,16),r3Mat(0xc0141e,L));cone.position.set(-3,11,0);cone.rotation.z=.35;hg.add(cone);
    const pom=r3Sph(3.6,0xffffff,L,0);pom.position.set(-8,21,0);hg.add(pom);}
  if(isLui&&!PL){   // pantalón de cuadros: gris oscuro con rejilla clara
    if(!R3.plaid){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#2b2f39';g.fillRect(0,0,64,64);
      g.fillStyle='rgba(150,156,168,.55)';g.fillRect(0,30,64,3);g.fillRect(30,0,3,64);g.fillStyle='rgba(120,126,140,.35)';g.fillRect(0,8,64,1);g.fillRect(8,0,1,64);g.fillRect(0,52,64,1);g.fillRect(52,0,1,64);
      const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(3,3);R3.plaid=tx;}
    const pc=new T.Color(C.pants);for(const m of L){const c=m.color;if(Math.abs(c.r-pc.r)+Math.abs(c.g-pc.g)+Math.abs(c.b-pc.b)<.01){m.map=R3.plaid;m.color.setHex(0xffffff);m.needsUpdate=true;}}}
  let brG=null;if(isHum&&!def.shadow){brG=new T.Group();head.add(brG);const mk=(c,o)=>r3ImpM(new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));   // moretones y raspones que salen conforme pierde vida
    const cheek=new T.Mesh(new T.SphereGeometry(3.4,10,8),mk(0x6a2a5a,.55));cheek.scale.set(.25,1,1.25);cheek.position.set(11.6,9.4,6.8);brG.add(cheek);
    const eye=new T.Mesh(new T.SphereGeometry(2.9,10,8),mk(0x3a1238,.6));eye.scale.set(.22,.75,1.05);eye.position.set(12.6,12.6,4.9);brG.add(eye);
    const lip=new T.Mesh(new T.BoxGeometry(.6,1.1,2.2),mk(0xb8141e,.9));lip.position.set(12.6,6.2,2.2);brG.add(lip);
    const nose=new T.Mesh(new T.BoxGeometry(.5,3,.9),mk(0xa3121a,.85));nose.position.set(13.2,8.4,.9);brG.add(nose);
    const scr=new T.Mesh(new T.BoxGeometry(.5,1.2,5),mk(0xc4262a,.75));scr.position.set(12.3,19.5,3.2);scr.rotation.x=.4;brG.add(scr);
    const scr2=new T.Mesh(new T.BoxGeometry(.5,.8,3.4),mk(0xc4262a,.6));scr2.position.set(12.4,18.2,4.4);scr2.rotation.x=.3;brG.add(scr2);
    brG.userData.parts=[[cheek,.75],[eye,.5],[lip,.5],[nose,.3],[scr,.3],[scr2,.22]];for(const [m] of brG.userData.parts)m.visible=false;}
  let palG=null;if(isGar){palG=new T.Group();palG.visible=false;spine.add(palG);palG.position.set(34,DIM.torso*.55,0);palG.scale.setScalar(1.45);   // tarima de madera que carga al frente
    for(const y of[-17,0,17]){const s=r3Box(3,6,64,0x8a5a30,L,0,.4);s.position.set(-3,y,0);palG.add(s);}
    for(let k=0;k<5;k++){const s=r3Box(2.4,46,9,k%2?0xc99a62:0xb98650,L,0,.4);s.position.set(0,0,-26+k*13);palG.add(s);}}
  if(def.shadow)for(const m of L)m.userData.rim=1.6;
  root.scale.setScalar((def.body&&def.body.h)||1);root.visible=false;R3.scene.add(root);
  const OCC=r3OccInit(L,root,hips,spine,head,arm,leg,W,AR,isHum,isFel?1:isGar?.5:isAng||isMur?2:isBen||isEmm?1:.5);
  return{occ:OCC,root,hips,spine,neck,head,arm,leg,probes,mats:L,cur:null,lastF:-1,lids,lidC:0,brows,mouth,mC:0,bC:0,saw:sawG,mouse:mouseG,pie:pieG,ham:hamG,cig:cigG,drill:drillG,pal:palG,clip:clipG,helm:(typeof helmG!=='undefined'?helmG:null),bruise:brG,skinHex:C.skin};
}
// ---- poses (radianes). sp/hd: inclinación columna/cabeza (- = adelante); sy/hy: giro de torso/cadera (- = hombro de adelante al frente)
//      aFu/aFf: brazo/antebrazo de adelante (+ = al frente), aNu/aNf: de atrás; lFt/lFs, lNt/lNs: muslo/espinilla; rz: cuerpo completo
const PZ={};
PZ.guard={sp:-.12,sy:-.35,hd:.04,hy:-.18,rz:0,aFu:.78,aFf:2.32,aFx:.28,aNu:.58,aNf:2.48,aNx:.34,lFt:.34,lFs:-.36,lNt:-.3,lNs:-.24,lFx:.07,lNx:.07,ftF:0,ftN:-.6,wrF:0,wrN:0,pvF:-.12,pvN:-.62,shF:0,shN:0};
// pvF/pvN: giro del pie sobre la planta (+ = el talón sale hacia atrás/afuera como al soltar el recto; en guardia el pie de atrás apunta ~35° hacia afuera) y la rodilla lo acompaña; shF/shN: el hombro sube para cubrir la barbilla
const pz=o=>({...PZ.guard,...o});
Object.assign(PZ,{
  guard2:pz({sp:-.16,aFu:.82,aFf:2.28,aNu:.62,aNf:2.42,lFs:-.42,lNs:-.3}),
  jabW:pz({aFu:.95,aFf:1.9,sy:-.45}),jab:pz({aFu:1.52,aFf:.06,aFx:.12,sy:-.68,sp:-.2,hd:.04,shF:1,ftN:-.75}),
  crossW:pz({sy:-.55,aNu:.5,aNf:2.4}),cross:pz({aNu:1.52,aNf:.05,aNx:.3,sy:.55,sp:-.22,lNt:-.38,lNs:-.06,hy:.2,ftN:-.45,pvN:.08,shN:.9,hd:.04}),
  hookW:pz({sy:-.62,hy:-.32,aFu:1.1,aFf:1.55,aFx:.75,sp:-.2}),hook:pz({aFu:1.5,aFf:1.18,aFx:.95,sy:.85,sp:-.36,hy:.22,lFt:.5,lFs:-.7,hd:.06,ftF:-.45,pvF:-.75,shF:.55}),
  upW:pz({sp:-.38,sy:-.1,aNu:.15,aNf:1.95,lFt:.62,lFs:-.85,lNt:-.05,lNs:-.75}),
  upper:pz({aNu:2.42,aNf:.85,aNx:.22,sy:.5,sp:.08,hd:.18,lFt:.2,lFs:-.12,lNt:-.22,lNs:-.08,hy:.25,ftN:-.5,pvN:-.05}),
  chamber:pz({lNt:1.32,lNs:-1.95,sp:.12,hy:.4,sy:.15,lFt:.08,lFs:-.12,ftF:-.2,pvF:.45,ftN:-1}),
  lowkick:pz({lNt:.95,lNs:-.14,lNx:-.15,sp:.18,sy:.62,hy:.62,aNu:-.35,aNf:.85,lFt:.02,lFs:-.12,ftF:-.25,pvF:.7,ftN:-1.1}),
  bodykick:pz({lNt:1.62,lNs:-.06,lNx:-.32,sp:.32,sy:.92,hy:.85,aNu:-.75,aNf:.45,aFu:.95,aFf:2.35,lFt:-.04,lFs:-.05,ftF:-.35,pvF:1,ftN:-1.2}),
  highkick:pz({lNt:2.38,lNs:-.04,lNx:-.38,sp:.56,sy:1.0,hy:1.0,aNu:-1.0,aNf:.35,aFu:1.0,aFf:2.4,lFt:-.08,lFs:-.03,hd:-.1,ftF:-.45,pvF:1.2,ftN:-1.25}),
  crouch:pz({lFt:1.28,lFs:-2.05,lNt:.92,lNs:-1.95,sp:-.42,hd:.25,hy:-.1}),
  cjab:pz({lFt:1.28,lFs:-2.05,lNt:.92,lNs:-1.95,sp:-.3,hd:.2,aFu:1.42,aFf:.06,sy:-.6}),
  ccross:pz({lFt:1.28,lFs:-2.05,lNt:.92,lNs:-1.95,sp:-.3,hd:.2,aNu:1.38,aNf:.08,aNx:.3,sy:.5}),
  cpoke:pz({lFt:1.32,lFs:-2.25,lNt:1.48,lNs:-.06,lNx:-.12,sp:-.1,hd:.15,hy:.3}),
  sweep:pz({lFt:1.6,lFs:-2.5,lNt:1.56,lNs:0,lNx:-.25,sp:-.58,hd:.35,hy:.5,sy:.5,aFu:1.05,aFf:.25,aNu:.5,aNf:2.2}),
  jumpUp:pz({lFt:.9,lFs:-1.4,lNt:.5,lNs:-1.25,sp:-.05}),jumpTop:pz({lFt:1.5,lFs:-2.2,lNt:1.32,lNs:-2.2,sp:-.22}),jumpFall:pz({lFt:.65,lFs:-.85,lNt:.22,lNs:-.6,sp:-.08}),
  airP:pz({lFt:1.4,lFs:-2.1,lNt:1.1,lNs:-1.9,sp:-.3,aFu:1.15,aFf:.1,sy:-.5}),airP2:pz({lFt:1.4,lFs:-2.1,lNt:1.1,lNs:-1.9,sp:-.3,aNu:1.15,aNf:.1,aNx:.3,sy:.45}),
  airElbow:pz({lFt:1.3,lFs:-2,lNt:1.0,lNs:-1.8,sp:-.35,aNu:1.1,aNf:2.75,aNx:.35,sy:.55}),
  airK:pz({lNt:1.12,lNs:-.05,lFt:1.5,lFs:-2.3,sp:.22,hy:.3}),airKnee:pz({lNt:1.95,lNs:-2.45,lFt:.25,lFs:-.6,sp:-.25,aFu:1.2,aFf:.5,aNu:1.2,aNf:.5}),
  block:pz({aFu:1.08,aFf:2.62,aFx:.48,aNu:.98,aNf:2.68,aNx:.48,sp:-.28,hd:-.22,sy:-.1}),
  cblock:pz({lFt:1.28,lFs:-2.05,lNt:.92,lNs:-1.95,sp:-.5,hd:-.1,aFu:1.1,aFf:2.6,aFx:.45,aNu:1.0,aNf:2.65,aNx:.45}),
  hitHigh:pz({sp:.42,hd:.75,sy:.28,hy:.08,aFu:1.45,aFf:2.3,aFx:.28,aNu:1.32,aNf:2.4,aNx:.32,lFt:.24,lFs:-.3,lNt:-.12,lNs:-.2}),   // golpe en la cara: cabeza para atrás y manos a la cara
  hitMid:pz({sp:-.9,hd:.42,aFu:.62,aFf:1.95,aFx:.42,aNu:.52,aNf:2.05,aNx:.45,lFt:.58,lFs:-.85,lNt:-.08,lNs:-.62}),   // golpe en la panza: se dobla y se abraza la panza
  hitLow:pz({lFt:.65,lFs:-1.05,sp:-.18,hd:.12,aFu:.5,aFf:1.9}),
  lowRun:pz({sp:-.78,hd:-.35,sy:.05,aFu:-.25,aFf:.15,aFx:.12,aNu:-.4,aNf:.1,aNx:.12,lFt:.95,lFs:-1.25,lNt:-.25,lNs:-.9}),   // agachado, brazos colgando
  sitP:pz({sp:-.12,hd:.22,sy:-.15,aFu:.95,aFf:1.75,aFx:.25,aNu:.85,aNf:1.9,aNx:.3,lFt:1.5,lFs:-1.45,lNt:1.4,lNs:-1.5}),   // sentado tecleando
  stagB:pz({sp:.75,hd:.6,sy:.1,aFu:1.35,aFf:.7,aFx:-.25,aNu:1.1,aNf:.6,aNx:-.25,lFt:-.35,lFs:-.35,lNt:.45,lNs:-.5}),
  crumple:pz({lFt:1.55,lFs:-2.62,lNt:1.2,lNs:-2.6,sp:-.95,hd:.35,aFu:.25,aFf:2.0,aNu:.2,aNf:2.0,sy:0}),
  down:pz({rz:1.5,sp:.12,hd:.25,sy:0,hy:0,aFu:.5,aFf:.4,aFx:-.5,aNu:.2,aNf:.3,aNx:-.4,lFt:.38,lFs:-.62,lNt:.1,lNs:-.12}),
  kneel:pz({lFt:1.5,lFs:-2.5,lNt:.4,lNs:-2.2,sp:-.35,hd:.2,aFu:.6,aFf:1.6,aNu:.3,aNf:1.2}),
  juggle:pz({rz:.75,sp:.32,hd:.45,aFu:2.0,aFf:.6,aNu:1.2,aNf:.4,lFt:.6,lFs:-.85,lNt:.2,lNs:-.3}),
  dodge:pz({lFt:.95,lFs:-1.45,lNt:.62,lNs:-1.32,sp:-.78,sy:-.65,hd:.4,aFu:1.05,aFf:2.6,aFx:.45,aNu:.95,aNf:2.65,aNx:.45}),
  victory:pz({aNu:3.02,aNf:.25,aNx:-.2,aFu:.12,aFf:.35,sp:.08,hd:.22,sy:-.1,lFt:.18,lFs:-.12,lNt:-.16,lNs:-.08}),
  grab:pz({aFu:1.35,aFf:.7,aFx:.5,aNu:1.38,aNf:.7,aNx:.5,sp:-.22,sy:0}),throw:pz({aFu:1.6,aFf:.4,aNu:.6,aNf:1.2,sp:-.35,sy:1.15,hy:.7}),
  charge:pz({sp:-.48,hd:-.15,aFu:1.1,aFf:2.62,aFx:.48,aNu:1.0,aNf:2.66,aNx:.48,lFt:.62,lFs:-.7,lNt:-.35,lNs:-.5}),
  hookFB:pz({aFu:1.48,aFf:1.18,aFx:.95,sy:.85,sp:-.4,hd:-.02,hy:.2,lFt:.6,lFs:-.85}),
  hookNB:pz({aNu:.75,aNf:1.62,aNx:-.82,sy:-.65,sp:-.48,hd:-.05,lNt:-.1,lNs:-.6}),
  ram:pz({sp:-.58,sy:-.9,aFu:.5,aFf:2.6,aNu:.62,aNf:2.4,lFt:.62,lFs:-.42,lNt:-.62,lNs:-.2}),
  dizzy:pz({aFu:.32,aFf:1.2,aNu:.22,aNf:1.1,sp:.05,hd:.3}),
  bodyjab:pz({aFu:1.38,aFf:.08,aFx:.12,sy:-.7,sp:-.5,hd:.18,lFt:.62,lFs:-.9,lNt:-.25,lNs:-.5}),
  headhook:pz({aFu:1.58,aFf:1.12,aFx:1.15,sy:.78,sp:-.18,hy:.2,lFt:.4,lFs:-.5,hd:.06,ftF:-.4,pvF:-.75,shF:.55}),
  bolW:pz({sy:-.75,hy:-.35,sp:.06,aNu:1.55,aNf:2.3,aNx:-.35,lNt:-.42,lNs:-.32,hd:.05}),
  bolado:pz({aNu:2.1,aNf:.5,aNx:.55,sy:.9,hy:.42,sp:-.58,hd:.22,lFt:.62,lFs:-.85,lNt:-.38,lNs:-.05,ftN:-1.6,aFu:.7,aFf:2.4}),
  knee:pz({lNt:1.75,lNs:-2.35,sp:-.22,hy:.35,sy:.3,aFu:1.25,aFf:.9,aFx:.4,aNu:1.25,aNf:.9,aNx:.4,lFt:.05,lFs:-.1,ftF:-.8,pvF:.35,ftN:-1.1,hd:.1}),
  teepW:pz({lFt:1.45,lFs:-2.1,sp:.08,aFu:.9,aFf:2.3}),teep:pz({lFt:1.52,lFs:-.05,sp:.32,hd:-.08,lNt:-.12,lNs:-.12,aFu:.9,aFf:2.3,ftF:.6,pvN:-.75}),
  spinW:pz({sy:-1.7,hy:-1.45,sp:-.18,hd:.3,lFt:.25,lFs:-.4}),
  spin:pz({sy:-2.95,hy:-2.9,lNt:-1.6,lNs:-.04,lFt:.12,lFs:-.18,sp:-.4,hd:.25,aFu:.4,aFf:1.8,aNu:.5,aNf:1.9}),
  bodycross:pz({aNu:1.32,aNf:.06,aNx:.3,sy:.6,sp:-.52,hd:.15,lFt:.62,lFs:-.88,lNt:-.38,lNs:-.3,hy:.22,ftN:-1,pvN:.08,shN:.6}),
  shovel:pz({aFu:.95,aFf:1.25,aFx:-.55,sy:.55,sp:-.5,hy:.15,lFt:.62,lFs:-.9,hd:.12}),
  smash:pz({aNu:1.95,aNf:1.05,aNx:-.25,sy:.62,sp:-.08,hd:.15,hy:.32,lFt:.3,lFs:-.3,lNt:-.2,lNs:-.1,ftN:-1.3}),
  hbW:pz({sp:.25,hd:.38,sy:-.4,aFu:.4,aFf:1.8,aNu:.3,aNf:1.8,lFt:.3,lFs:-.4,lNt:-.35,lNs:-.3}),
  hb:pz({sp:-.92,hd:-.3,sy:-.2,aFu:.15,aFf:1.2,aNu:.05,aNf:1.2,lFt:.75,lFs:-.95,lNt:-.4,lNs:-.2,ftN:-1.4}),
  buttW:pz({sy:-1.6,hy:-1.5,sp:-.2,lFt:.5,lFs:-.7,lNt:-.2,lNs:-.5}),
  butt:pz({sy:-2.95,hy:-3.0,sp:-.72,hd:.3,lFt:.65,lFs:-.95,lNt:-.05,lNs:-.75,aFu:.6,aFf:.4,aNu:.6,aNf:.4}),
  elbowP:pz({aNu:1.45,aNf:2.85,aNx:-.3,sy:.75,hy:.3,sp:-.25,hd:.1}),
  taunt:pz({sp:.1,hd:.22,sy:-.75,hy:-.3,aNu:.8,aNf:2.75,aNx:.45,aFu:.2,aFf:1.5,aFx:-.5,lFt:.2,lFs:-.15,lNt:-.15,lNs:-.1}),
  slapW:pz({sy:-.85,hy:-.3,sp:.1,hd:-.25,aNu:2.25,aNf:1.0,aNx:-.4,aFu:.3,aFf:1.2,lFt:.15,lFs:-.12,lNt:-.12,lNs:-.08}),
  slap:pz({sy:.25,hy:0,sp:-.15,hd:-.3,aNu:1.35,aNf:.35,aNx:.45,aFu:.4,aFf:1.6,aFx:-.3,lFt:.25,lFs:-.2,lNt:-.15,lNs:-.08}),
  slapF:pz({sy:-.7,sp:-.1,hd:-.3,aFu:1.45,aFf:.35,aFx:-.5,aNu:.5,aNf:1.6,lFt:.25,lFs:-.2,lNt:-.15,lNs:-.08}),
  phoneW:pz({sp:.18,hd:.1,sy:-.6,aNu:2.95,aNf:1.5,aNx:-.1,aFu:.6,aFf:1.4,lFt:.15,lFs:-.12,lNt:-.12,lNs:-.08}),
  phone:pz({sp:-.5,hd:.12,sy:.2,aNu:1.25,aNf:.15,aNx:.2,aFu:.4,aFf:1.2,lFt:.5,lFs:-.55,lNt:-.25,lNs:-.12}),
  shove:pz({sp:-.3,sy:-.3,aFu:1.5,aFf:.2,aFx:.2,aNu:1.5,aNf:.25,aNx:.2,lFt:.55,lFs:-.6,lNt:-.35,lNs:-.12}),
  answer:pz({sp:.04,hd:.12,sy:-.95,hy:-.35,aNu:1.15,aNf:2.75,aNx:1.0,aFu:-.2,aFf:1.65,aFx:-.8,lFt:.12,lFs:-.08,lNt:-.12,lNs:-.06}),
  scared:pz({sp:.18,hd:-.35,sy:-.9,aFu:1.6,aFf:2.4,aFx:.4,aNu:1.5,aNf:2.5,aNx:.45,lFt:.12,lFs:-.15,lNt:-.25,lNs:-.12}),
  puff:pz({sp:-.3,hd:-.3,sy:-.45,aFu:-.05,aFf:.4,aFx:.25,aNu:.05,aNf:.35,aNx:.2,lFt:.35,lFs:-.35,lNt:-.2,lNs:-.1}),
  lhW:pz({sy:-.7,hy:-.25,aFu:.25,aFf:1.6,aFx:-.6,aNu:.05,aNf:.35,aNx:.2,sp:-.05}),
  lh:pz({sy:.05,hy:.1,aFu:1.35,aFf:1.5,aFx:1.3,aNu:.05,aNf:.35,aNx:.2,sp:-.15,hd:.05}),
  lhN:pz({sy:-.85,hy:-.2,aNu:1.3,aNf:1.5,aNx:-1.0,aFu:-.05,aFf:.4,aFx:.25,sp:-.15}),
  light:pz({sp:.05,hd:.25,sy:-.8,hy:-.3,aNu:.85,aNf:2.7,aNx:.5,aFu:.7,aFf:2.4,aFx:.6,lFt:.15,lFs:-.1,lNt:-.12,lNs:-.06}),
  spinEnd:pz({sy:-.35-Math.PI*2,hy:-.18-Math.PI*2})
});
// ---- estilo de cada peleador: guardia, vaivén y qué tan marcados son los golpes ----
// pose de hadouken (sólo la pose, sin bola de poder)
PZ.hadoW=pz({sp:-.22,sy:-1.3,hy:-.6,hd:.18,aFu:-.6,aFf:1.25,aFx:.12,aNu:-.5,aNf:1.35,aNx:.16,lFt:.72,lFs:-.95,lNt:-.5,lNs:-.5,wrF:.6,wrN:.6});
PZ.hado=pz({sp:.12,sy:-.12,hy:-.05,hd:-.05,aFu:1.48,aFf:.08,aFx:.02,aNu:1.42,aNf:.14,aNx:.04,lFt:.85,lFs:-.55,lNt:-.62,lNs:-.18,wrF:-1.15,wrN:-1.15});
const STYLE={
  ricardo:{ // SHOTOKAN (Ryu): de lado, puño de adelante a la altura de la barbilla, el de atrás al pecho, rodillas dobladas y rebote
    guard:{sp:-.06,hd:.1,sy:-.62,hy:-.36,aFu:.98,aFf:1.75,aFx:.32,aNu:.55,aNf:2.35,aNx:.4,lFt:.44,lFs:-.52,lNt:-.38,lNs:-.36,wrF:0,wrN:0},
    block:{sp:-.16,hd:.28,sy:-.5,aFu:1.2,aFf:2.35,aFx:.32,aNu:1.15,aNf:2.45,aNx:.36},
    weave:{sy:.08,sp:.05,spd:.1},amp:1.12,twist:1.25},
  samuel:{ // BOXEO ESTILISTA (philly shell): de lado, mano de adelante baja cruzando la panza, la de atrás en la barbilla, hombro arriba y rebote
    guard:{sp:.04,hd:.2,sy:-.72,hy:-.42,aFu:.28,aFf:1.62,aFx:.55,aNu:.92,aNf:2.5,aNx:.36,lFt:.22,lFs:-.3,lNt:-.2,lNs:-.22,wrF:.2,wrN:.3},
    block:{sp:-.08,hd:.3,sy:-.9,aFu:1.1,aFf:2.3,aFx:.35,aNu:1.2,aNf:2.5,aNx:.36},
    weave:{sy:.12,sp:.04,spd:.11},amp:1.15,twist:1.42},
  garnacho:{ // bufón: guardia de chiste (como en su foto), un puño más arriba, flojito y brincando
    guard:{sp:-.14,hd:.12,sy:-.32,hy:-.1,aFu:1.05,aFf:2.05,aFx:.38,aNu:.78,aNf:2.25,aNx:.46,lFt:.3,lFs:-.42,lNt:-.28,lNs:-.3,wrF:-.3,wrN:-.2},
    block:{sp:-.3,hd:.3,sy:-.1,aFu:1.25,aFf:2.4,aFx:.3,aNu:1.2,aNf:2.45,aNx:.32},
    weave:{sy:.3,sp:.12,spd:.12},amp:1.25,twist:1.3},
  angel:{ // estilo Choi Bounge: agachadito y brincando, manos abiertas en garra al frente
    guard:{sp:-.45,hd:.3,sy:-.32,hy:-.2,aFu:1.15,aFf:1.55,aFx:.1,aNu:.7,aNf:1.4,aNx:.2,lFt:.62,lFs:-.95,lNt:-.42,lNs:-.78,wrF:.45,wrN:.4},
    block:{sp:-.5,hd:.35,sy:-.15,aFu:1.2,aFf:2.3,aFx:.3,aNu:1.15,aNf:2.4,aNx:.32},
    weave:{sy:.3,sp:.12,spd:.13},amp:1.1,twist:1.12},
  fel:{ // ESTILO K' (KOF 2002): parado relajado y medio de lado, un poco echado para atrás, mano de adelante baja y suelta, la de atrás cerca de la cadera
    guard:{sp:.07,hd:.12,sy:-.5,hy:-.3,aFu:.42,aFf:1.15,aFx:.28,aNu:.12,aNf:1.95,aNx:.5,lFt:.2,lFs:-.2,lNt:-.18,lNs:-.14,wrF:.2,wrN:.1},
    block:{sp:-.12,hd:.25,sy:-.2,aFu:1.35,aFf:2.4,aFx:.32,aNu:1.25,aNf:2.45,aNx:.36},
    weave:{sy:.04,sp:.02,spd:.05},amp:1.32,twist:1.38},
  benja:{ // sin técnica: manos en las bolsas, encorvado, fumando
    guard:{sp:.04,hd:.06,sy:-.55,hy:-.28,aFu:-.06,aFf:.38,aFx:.28,aNu:.04,aNf:.34,aNx:.22,lFt:.14,lFs:-.12,lNt:-.12,lNs:-.08,wrF:0,wrN:0,ftN:0},
    block:{sp:.12,hd:-.3,sy:-.85,aFu:1.4,aFf:2.3,aFx:.4,aNu:1.3,aNf:2.4,aNx:.45},
    weave:{sy:.03,sp:.02,spd:.03},amp:1.1,twist:1.1},
  inge:{ // oficinista: sin guardia, de pie relajado y nervioso; se cubre asustado
    guard:{sp:.03,hd:.02,sy:-.62,hy:-.3,aFu:.12,aFf:.45,aFx:.1,aNu:.35,aNf:1.5,aNx:.25,lFt:.12,lFs:-.1,lNt:-.12,lNs:-.08,wrF:0,wrN:0,ftN:0},
    block:{sp:.18,hd:-.35,sy:-.9,aFu:1.6,aFf:2.4,aFx:.4,aNu:1.5,aNf:2.5,aNx:.45},
    weave:{sy:.04,sp:.015,spd:.04},nervous:true,amp:1.1,twist:1.1},
  emmanuel:{ // callejero: guardia baja y confiada, se mece con valentía
    guard:{sp:-.14,hd:.04,sy:-.45,hy:-.2,aFu:.55,aFf:2.15,aFx:.2,aNu:.38,aNf:2.25,aNx:.15,lFt:.36,lFs:-.42,lNt:-.3,lNs:-.3,wrF:0,wrN:0},
    block:{sp:-.36,hd:.26,sy:-.15,aFu:1.15,aFf:2.4,aFx:.3,aNu:1.1,aNf:2.45,aNx:.32},
    weave:{sy:.2,sp:.06,spd:.06},amp:1.25,twist:1.3},
  murillo:{ // estilo Tyson: muy agachado, guantes pegados a las mejillas con los nudillos hacia la cara, bob & weave
    guard:{sp:-.4,hd:.26,sy:-.18,hy:-.1,aFu:1.02,aFf:2.42,aFx:.3,aNu:.95,aNf:2.48,aNx:.32,lFt:.56,lFs:-.86,lNt:-.3,lNs:-.62,wrF:1.45,wrN:1.45},
    block:{sp:-.5,hd:.34,sy:-.1,aFu:1.25,aFf:2.34,aFx:.32,aNu:1.22,aNf:2.38,aNx:.34},
    weave:{sy:.34,sp:.14,spd:.11},amp:1.25,twist:1.28}};
// LUIS ALBERTO: guardia y vaivén mezcla de Murillo (boxeador agachado) y Garnacho (bufón)
{const mix=(a,b)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=typeof a[k]==='number'&&typeof b[k]==='number'?(a[k]+b[k])/2:(a[k]??b[k]);return o;};
  const A=STYLE.murillo,Bq=STYLE.garnacho;STYLE.luis={guard:mix(A.guard,Bq.guard),block:mix(A.block,Bq.block),weave:mix(A.weave,Bq.weave),amp:(A.amp+Bq.amp)/2,twist:(A.twist+Bq.twist)/2};}
// ESTILO RAMÓN (KOF 2002): luchador — agachadito y abierto, brazos al frente con las manos abiertas listas para agarrar, rebotando de puntitas
{const RG={guard:{sp:-.36,hd:.24,sy:-.36,hy:-.16,aFu:1.2,aFf:1.25,aFx:.28,aNu:.95,aNf:1.35,aNx:.34,lFt:.55,lFs:-.85,lNt:-.4,lNs:-.75,wrF:.55,wrN:.5},
  block:{sp:-.42,hd:.32,sy:-.12,aFu:1.22,aFf:2.35,aFx:.3,aNu:1.18,aNf:2.4,aNx:.32},weave:{sy:.26,sp:.1,spd:.14},amp:1.2,twist:1.25};
 STYLE.garnacho=RG;STYLE.luis={...RG,amp:1.15};}
// golpe relativo a la guardia del estilo: conserva su agachado/guardia y marca más el movimiento
function relP(f,P){const S=STYLE[f.def.sty||f.def.look];if(!S||!P)return P;const c=f.def._rc||(f.def._rc=new Map());let r=c.get(P);if(r)return r;
  const G=guardOf(f),B=PZ.guard;r={};for(const k in G){const d=(P[k]??B[k])-B[k];const turn=Math.abs(P.hy??0)>1.4,amp=(k[0]==='l'||k==='ftF'||k==='ftN'||k==='rz'||(turn&&(k==='sy'||k==='hy')))?1:(k==='sy'||k==='hy'||k==='sp')?S.twist:S.amp;r[k]=G[k]+d*amp;}
  if(P===PZ.crouch||P===PZ.cblock)r.wrF=r.wrN=0;c.set(P,r);return r;}
const blockOf=f=>{const S=STYLE[f.def.sty||f.def.look];return S&&S.block?(f.def._B||(f.def._B={...guardOf(f),...S.block})):PZ.block;};
const guardOf=f=>{const D=f.def;if(D._G)return D._G;const S=STYLE[D.sty||D.look];let G=S?pz(S.guard):{...PZ.guard};
  const A=D.gAdj;if(A){G={...G};G.sp+=A.lean*.22;G.hd-=A.lean*.1;G.aFu+=A.hand*.3;G.aNu+=A.hand*.26;G.aFf-=A.hand*.15;G.aNf-=A.hand*.12;
    G.lFt+=A.wide*.16;G.lFs-=A.wide*.22;G.lNt-=A.wide*.12;G.lNs-=A.wide*.18;}
  return D._G=G;};
function styleMove(f,p,base){const S=STYLE[f.def.sty||f.def.look];if(!S)return p;const o={...p};
  const m=f.move;if(m&&(m.id==='rafaga'||m.super)){const w=Math.sin(f.mf*.32);o.sy+=.45*w;o.sp-=.18*Math.abs(w);o.hd+=.12*Math.abs(w);}
  o.aFf=Math.max(.02,Math.min(2.9,o.aFf));o.aNf=Math.max(.02,Math.min(2.9,o.aNf));
  if(!(m&&/spinkick|butt|colmillazo/.test(m.id)))o.sy=Math.max(-1.05,Math.min(1.15,o.sy));
  return o;}
// Garnacho: pastel (plato atrás → embarrado de frente) y martillo de juguete (arriba → abajo)
Object.assign(PZ,{pieW:pz({aFu:.85,aFf:1.95,aFx:.55,sy:-.6,sp:.05}),pie:pz({aFu:1.7,aFf:.12,aFx:.12,sy:-.75,sp:-.28,hd:.1}),hamW:pz({aFu:2.7,aFf:.7,aFx:.1,sy:-.35,sp:.12,hd:-.12}),ham:pz({aFu:1.15,aFf:.12,aFx:.05,sy:.25,sp:-.38,hd:.12})});
// Murillo: brazos abiertos (Yujiro), golpes en el piso y fumada de victoria
Object.assign(PZ,{demon:pz({sp:.22,hd:-.2,sy:.15,hy:0,aFu:2.05,aFf:.55,aFx:1.0,aNu:-.75,aNf:.45,aNx:1.0,lFt:.45,lFs:-.6,lNt:-.45,lNs:-.6,wrF:.6,wrN:.6}),
  gpW:pz({rz:0,sp:-.75,hd:.45,lFt:.1,lFs:-1.7,lNt:.1,lNs:-1.7,ftF:.9,ftN:.9,aFu:1.9,aFf:2.3,aFx:.1,aNu:1.0,aNf:2.1}),
  gp:pz({rz:0,sp:-.95,hd:.5,sy:-.3,lFt:.1,lFs:-1.7,lNt:.1,lNs:-1.7,ftF:.9,ftN:.9,aFu:.45,aFf:.15,aFx:.05,aNu:1.1,aNf:2.1}),
  smokeUp:pz({aFu:1.6,aFf:2.75,aFx:.6,aNu:.15,aNf:.35,aNx:.1,sp:.06,hd:-.1,lFt:.22,lFs:-.15,lNt:-.2,lNs:-.1}),
  smokeDn:pz({aFu:.55,aFf:1.25,aFx:.35,aNu:.15,aNf:.35,aNx:.1,sp:.04,hd:.06,lFt:.22,lFs:-.15,lNt:-.2,lNs:-.1})});
function demonPose(f,m,base){const t=f.mf;if(m.demon){const a=ease(Math.min(1,t/m.startup)),b=t>m.total-10?ease((m.total-t)/10):1,P=mixP(base,PZ.demon,a*b);P.sp+=.02*Math.sin(frame*.08);return P;}
  if(t<14)return mixP(base,PZ.grab||PZ.demon,ease(Math.min(1,t/6)));
  if(t<72){const k=[26,38,50,62],n=k.find(x=>t<=x+5)||62,i=k.indexOf(n),u=t<n?Math.max(0,1-(n-t)/6):Math.max(0,1-(t-n)/5);let P=mixP(PZ.gpW,PZ.gp,t<n?u*.2:u);
    if(i%2){P={...P,aFu:P.aNu,aFf:P.aNf,aNu:P.aFu,aNf:P.aFf};}if(t>=n-2&&f.dm&&f.dm.o)f.ikT={o:f.dm.o,side:i%2?'n':'f',w:u};return t<20?mixP(PZ.gpW,P,(t-14)/6):P;}
  if(t<78)return mixP(PZ.gpW,PZ.chamber,(t-72)/6);
  if(t<90)return mixP(PZ.chamber,PZ.highkick,Math.min(1,(t-77)/3));
  if(t<97)return mixP(PZ.highkick,PZ.teepW||PZ.chamber,(t-90)/7);
  if(t<110)return mixP(PZ.teepW||PZ.chamber,PZ.teep||PZ.highkick,Math.min(1,(t-96)/3));
  return mixP(PZ.teep||PZ.highkick,base,(t-110)/14);}
// POSES DE VICTORIA (una para cada quien) y de DERROTA por tiempo
// POSES DE ARRANQUE (antes del conteo, mientras dice su frase)
function introPose(f){const L=f.def.look,c=frame+(f===P1?0:29),s=Math.sin(c*.14),s2=Math.sin(c*.3),G=guardOf(f),P=k=>({...G,sy:0,hy:0,rz:0,by:0,...k});
  switch(L){
    case 'fel':return P({aNu:1.6,aNf:.08,aNx:.05,wrN:0,aFu:.3,aFf:1.0,aFx:-.35,sp:.1,hd:-.14,sy:-.32,hy:-.1,lFt:.2,lFs:-.2,lNt:-.14,lNs:-.12});   // señala al contrincante
    case 'murillo':return P({aFu:1.15,aFf:2.2+.15*s2,aFx:.55,aNu:1.15,aNf:2.2-.15*s2,aNx:.55,sp:-.08,hd:-.1,lFt:.3,lFs:-.45,lNt:-.25,lNs:-.4});   // truena los nudillos
    case 'emmanuel':return P({aFu:1.2,aFf:2.4,aFx:.4,aNu:1.25,aNf:1.9+.5*Math.max(0,s2),aNx:.45,sp:-.1,hd:-.15,lFt:.3,lFs:-.4,lNt:-.3,lNs:-.4});   // puño contra la palma
    case 'inge':return P({...PZ.phone,sp:.05,hd:.25,sy:.1});                                                                   // terminando de mandar el correo
    case 'benja':return P({aFu:2.7,aFf:1.6,aFx:.5,aNu:2.7,aNf:1.6,aNx:.5,sp:.18+.05*s,hd:-.2,lFt:.15,lNt:-.15});                  // se estira
    case 'angel':return P({...G,by:7*Math.abs(Math.sin(c*.22)),aFu:1.3+.3*s2,aFf:1.6,aNu:1.3-.3*s2,aNf:1.6,sp:-.15});              // brinca y tira golpes al aire
    case 'garnacho':{const p={...PZ.intim};p.sp+=.015*Math.sin(frame*.06);return p;}                                          // serio e intimidante
    case 'luis':return P({aFu:.45,aFf:1.85,aFx:-.95,aNu:.45,aNf:1.85,aNx:-.95,sp:.16,hd:-.18,lFt:.25,lFs:-.15,lNt:-.25,lNs:-.12});   // manos en la cintura: ¿quién sigue?
    case 'samuel':return P({aNu:1.05,aNf:.6+.9*Math.max(0,Math.sin(c*.45)),aNx:-.1,aFu:.35,aFf:1.2,sp:.1,hd:-.15,sy:-.1});       // te llama con la mano
    case 'ricardo':return P({aNu:1.3,aNf:2.0,aNx:.15,aFu:1.05,aFf:2.25,aFx:.25,hd:.38,sp:-.08});                                    // revisa su carpeta
  }
  return G;}
function winPose(f){const L=f.def.look,c=frame+(f===P1?0:37),s=Math.sin(c*.12),s2=Math.sin(c*.24),G=PZ.victory,P=k=>({...G,sy:0,hy:0,rz:0,by:0,...k});
  switch(L){
    case 'murillo':return smokePose(f);                                                                                       // fuma su cigarro
    case 'samuel':return P({aFu:2.85+.12*s2,aFf:.55,aFx:-.25,aNu:2.85-.12*s2,aNf:.55,aNx:-.25,sp:.12,hd:-.2,lFt:.2,lFs:-.35,lNt:-.15,lNs:-.3,by:4*Math.abs(s2)});   // boxeador: los dos puños arriba, brincando
    case 'fel':return P({aFu:.25,aFf:1.0,aFx:-.35,aNu:2.15,aNf:2.6,aNx:.1,hd:-.12+.04*s,sy:-.3,sp:.06,lFt:.12,lFs:-.15,lNt:-.12,lNs:-.12});   // mano en la bolsa y se acomoda el pelo, frío
    case 'emmanuel':return P({aFu:1.55,aFf:2.55+.15*Math.abs(s2),aFx:-1.2,aNu:1.55,aNf:2.55+.15*Math.abs(s2),aNx:-1.2,sp:.08,hd:-.15,lFt:.28,lFs:-.3,lNt:-.28,lNs:-.3});   // saca los dos bíceps
    case 'inge':return P({...PZ.phone,sp:.06,hd:.05*s,sy:.1*s});                                                            // contesta el teléfono: "sí, ya quedó"
    case 'benja':return P({aNu:1.6,aNf:.12,aNx:-.1,aFu:.45,aFf:1.85,aFx:-.95,sp:.1,hd:-.15,sy:-.2,lFt:.22,lFs:-.25,lNt:-.12,lNs:-.12});   // te señala con una mano en la cintura
    case 'angel':return P({aFu:2.9+.1*s2,aFf:.4+.3*Math.abs(s2),aFx:-.4,aNu:2.9-.1*s2,aNf:.4+.3*Math.abs(s2),aNx:-.4,hd:-.25,sp:.15,by:12*Math.abs(Math.sin(c*.15)),lFt:.3,lFs:-.6,lNt:.2,lNs:-.5});   // brinca con los brazos arriba
    case 'garnacho':{const b=(c%120)<50,k=Math.sin(c*.45);return b?P({sp:-.62,hd:.35,aFu:-.35,aFf:.4,aNu:1.3,aNf:1.4,aNx:.3,lFt:.12,lNt:-.2,sy:.1}):P({aFu:1.15+.25*k,aFf:2.35,aNu:1.15-.25*k,aNf:2.35,sp:.12,hd:-.2,sy:.12*k,lFt:.45,lFs:-.75,lNt:-.45,lNs:-.75,by:5*Math.abs(k)});}   // reverencia de payaso y se golpea el pecho como mandril
    case 'luis':return P({aFu:1.35,aFf:2.45,aFx:.55,aNu:1.25,aNf:2.5,aNx:.6,sp:.14,hd:-.18+.03*s,lFt:.18,lFs:-.15,lNt:-.18,lNs:-.12});   // brazos cruzados, como jefe
    case 'ricardo':return P({aNu:1.3,aNf:2.0,aNx:.1,aFu:1.0,aFf:2.15+.18*Math.sin(c*.6),aFx:.25,hd:.32,sp:-.1,lFt:.1,lNt:-.1});   // firma su hoja de calidad
    case 'shadow':case 'sombra':return P({aFu:.8,aFf:1.2,aFx:-1.25,aNu:.8,aNf:1.2,aNx:-1.25,sp:-.15,hd:.1,lFt:.3,lFs:-.4,lNt:-.3,lNs:-.4});   // amenazante
  }
  return G;}
function losePose(f){const c=frame+(f===P1?0:23),b=Math.sin(c*.2);   // se acabó el tiempo y perdió: manos en las rodillas, jadeando
  return {...PZ.victory,sy:0,hy:0,rz:0,by:0,sp:-.72+.07*b,hd:.25+.06*b,aFu:.55,aFf:.25,aFx:-.15,aNu:.55,aNf:.25,aNx:-.15,lFt:.55,lFs:-.85,lNt:.42,lNs:-.75};}
function smokePose(f){const c=frame%150,u=c<50?ease(Math.min(1,c/14))*(c<38?1:1-(c-38)/12):0;return mixP(PZ.smokeDn,PZ.smokeUp,u);}
// Garnacho: bolita para la maroma y golpes en el pecho como mandril (piernas abiertas y flexionadas)
Object.assign(PZ,{tuck:pz({sp:-.7,hd:.55,lFt:2.2,lFs:-2.4,lNt:2.1,lNs:-2.4,aFu:1.1,aFf:2.1,aNu:1.1,aNf:2.1}),
  beatA:pz({sp:.16,hd:-.28,sy:-.1,aFu:.85,aFf:2.65,aFx:.15,aNu:.55,aNf:1.0,aNx:.7,lFt:.75,lFs:-1.1,lNt:-.55,lNs:-1.0}),
  beatB:pz({sp:.16,hd:-.24,sy:.1,aNu:.85,aNf:2.65,aNx:.15,aFu:.55,aFf:1.0,aFx:.7,lFt:.75,lFs:-1.1,lNt:-.55,lNs:-1.0})});
// Garnacho en la presentación: brazos cruzados, piernas abiertas, barbilla abajo y mirada fija
Object.assign(PZ,{intim:pz({sp:.06,hd:.2,sy:-.12,hy:-.05,aFu:.75,aFf:2.55,aFx:-.45,aNu:.8,aNf:2.6,aNx:-.5,lFt:.32,lFs:-.18,lNt:-.3,lNs:-.16,wrF:.2,wrN:.2})});
// serrucho de Benja: brazo de adelante estirado (empuja), recogido (jala) y tajo final
Object.assign(PZ,{sawF:pz({aFu:1.5,aFf:.14,aFx:.1,sy:-.55,sp:-.18,hd:.06,aNu:.55,aNf:1.5}),sawB:pz({aFu:1.2,aFf:1.55,aFx:.25,sy:-.15,sp:-.05,aNu:.55,aNf:1.5}),sawF2:pz({aFu:1.85,aFf:.12,aFx:.05,sy:-.8,sp:-.32,hd:.1,aNu:.6,aNf:1.4})});
const MULTI3_SAM={samEstilo:{seq:['jab','jab','cross','headhook'],mid:'jabW'},samCuerpo:{seq:['bodyjab','hookFB','upper'],mid:'jabW'},samShow:{seq:['jab','cross','jab','cross','hookFB','hookNB','jab','cross','upper'],mid:'jabW',alt:true}};
const MOVE3={ryJab:['jabW','jab'],ryStrong:['crossW','cross'],ryFierce:['crossW','cross'],ryShort:['chamber','lowkick'],ryForward:['chamber','bodykick'],ryRound:['chamber','highkick'],ryCollar:['hbW','hb'],rySweep:['crouch','sweep'],ryJoudan:['teepW','teep'],ryShoryu:['crouch','upper'],ryTatsu:['airK','airK'],ricTatsu:['airK','airK'],ricHado:['hadoW','hado'],ricShin:['crouch','upper'],rChop:['slapW','slap'],rElbow:['crossW','elbowP'],rBigChop:['hbW','hb'],rLowKick:['chamber','lowkick'],rMidKick:['chamber','bodykick'],rSobat:['spinW','highkick'],rFlyBody:['jumpUp','airP'],rNeck:['jabW','grab'],rFeint:['dodge','dodge'],rTigerRoad:['lowRun','hb'],rDropKick:['jumpUp','airK'],rSomer:['crouch','sweep'],samTaladro:['jab','jab'],samTaladroMax:['jabW','jab'],samHombro:['crossW','cross'],kJab:['jabW','jab'],kStraight:['crossW','cross'],kUpper:['upW','upper'],kLowKick:['chamber','lowkick'],kMidKick:['chamber','bodykick'],kHighKick:['chamber','highkick'],blackout:['crouch','crouch'],oneInch:['jabW','cross'],secondShell:['crouch','upper'],kSweep:['crouch','sweep'],secondShoot:['spinW','highkick'],minuteSpike:['teepW','teep'],narrowSpike:['jumpTop','airK'],einTrigger:['crossW','cross'],crowBites:['upW','upper'],kHook:['hookW','headhook'],kKnee:['chamber','knee'],blowback:['teepW','teep'],gazelle:['upW','upper'],shin:['crouch','sweep'],zancadilla:['crouch','sweep'],pataFloja:['teepW','teep'],cachetada:['slapW','slap'],zape:['hamW','ham'],pastel:['pieW','pie'],pisoton:['chamber','lowkick'],trompetilla:['jabW','jab'],martillo:['hamW','ham'],tope:['teepW','teep'],platano:['jabW','jab'],sokTat:['crossW','elbowP'],khaoLoi:['chamber','knee'],mouse:['phoneW','slap'],escritorio:['jabW','grab'],zarpa:['jabW','jab'],rayo:['chamber','lowkick'],piquete:['jabW','bodyjab'],garra:['hookW','shovel'],barrida:['crouch','sweep'],rodillaA:['chamber','knee'],patvol:['teepW','teep'],ganchito:['lhW','lh'],bocanada:['lhW','puff'],patadita:['chamber','lowkick'],hombro:['guard','shove'],quemon:['crossW','cross'],higado:['hookW','hookFB'],rodilla:['chamber','knee'],cajetilla:['phoneW','phone'],slap:['slapW','slap'],phone:['phoneW','phone'],kicky:['chamber','lowkick'],shove:['guard','shove'],swing:['bolW','bolado'],poke:['jabW','jab'],knee2:['chamber','knee'],panic:['shove','shove'],headbutt:['hbW','hb'],butt:['buttW','butt','spinEnd'],stomp:['chamber','lowkick'],eyepoke:['jabW','jab'],elbow:['crossW','elbowP'],haymaker:['bolW','bolado'],shin:['chamber','lowkick'],tope:['hbW','hb'],bodyjab:['jabW','bodyjab'],bodycross:['crossW','bodycross'],shovel:['hookW','shovel'],checkhook:['guard','headhook'],smash:['upW','smash'],bolo:['bolW','bolado'],jab:['jabW','jab'],mpunch:['crossW','cross'],hook:['hookW','hookFB'],fjab:['jabW','bodyjab'],hook3:['hookW','headhook'],bolado:['bolW','bolado'],knee:['chamber','knee'],teep:['teepW','teep'],spinkick:['spinW','spin','spinEnd'],strong:['upW','upper'],cstrong:['crouch','upper'],
  short:['chamber','lowkick'],mkick:['chamber','bodykick'],kick:['chamber','highkick'],cjab:['crouch','cjab'],cmp:['crouch','ccross'],
  cshort:['crouch','cpoke'],cmk:['crouch','cpoke'],sweep:['crouch','sweep'],airlp:['jumpTop','airP'],airmp:['jumpTop','airP2'],airhp:['jumpTop','airElbow'],
  airlk:['jumpTop','airK'],airmk:['jumpTop','airK'],airhk:['jumpTop','airKnee'],grab:['guard','grab'],embestida:['crouch','ram']};
const MULTI3={...MULTI3_SAM,rySolar:{seq:['cross','hook'],mid:'crossW'},ricShin:{seq:['upper','upper','upper'],mid:'upper'},junta:{seq:['slap','slap','slap','slap','slap','slap','slap','ham'],mid:'slapW',alt:true},molino:{seq:['slap','slap','slap','slap','slap'],mid:'slapW',alt:true},funcion:{seq:['ham','ham','ham','ham','ham','ham'],mid:'hamW'},serrucho:{seq:['sawF','sawF','sawF2'],mid:'sawB',abs:true},zarpas:{seq:['jab','cross','jab'],mid:'jabW'},taladro:{seq:['teep','teep','teep','highkick'],mid:'teepW'},doble:{seq:['lowkick','bodykick'],mid:'chamber'},
  tornado:{seq:['spin','spinEnd','spin','highkick'],mid:'spinW'},corte:{seq:['spin','highkick'],mid:'spinW'},remolino:{seq:['spin','spinEnd','spin','spinEnd','highkick'],mid:'spinW'},
  huracan:{seq:['spin','spinEnd','spin','spinEnd','spin','spinEnd','spin','highkick'],mid:'spinW'},rafaga:{seq:['hookFB','hookNB','hookFB','upper'],mid:'charge'},onetwo:{seq:['jab','cross'],mid:'crossW'},djab:{seq:['jab','jab'],mid:'jabW'},
  metralla:{seq:['jab','cross','jab','cross','bodyjab','headhook'],mid:'guard2'},demoledor:{seq:['jab','jab','cross','headhook','hookFB','hookNB','upper','bolado'],mid:'charge'},
  ganchitos:{seq:['lh','lhN'],mid:'lhW'},nube:{seq:['puff','puff'],mid:'lhW'},lluvia:{seq:['puff'],mid:'phone'},
  slaps:{seq:['slap','slapF','slap'],mid:'slapW'},phone2:{seq:['phone','phone'],mid:'phoneW'},panico:{seq:['slap','slapF','slap','slapF','slap','phone'],mid:'slapW'},
  llamada:{seq:['slap','slapF','slap','slapF','phone','phone'],mid:'phoneW'},
  dhead:{seq:['hb','hb'],mid:'hbW'},colmillazo:{seq:['hb','butt','hb','hb','butt'],mid:'hbW'},
  tormenta:{seq:['jab','cross','hookFB','headhook','bodykick','upper','highkick'],mid:'charge'}};
const mixP=(a,b,t)=>{const o={};for(const k in a)o[k]=a[k]+((b[k]??a[k])-a[k])*t;return o;};
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
// golpes marcados: más anticipación, más extensión (abiertos) y una pausa en el punto de impacto para que se distinga cada uno
const EMP={L:1.3,M:1.34,H:1.45};
function emph(base,P,k){if(k===1)return P;const o={...P},kl=1+(k-1)*.45;for(const key in P){const b=base[key];if(b===undefined||typeof P[key]!=='number')continue;o[key]=b+(P[key]-b)*(key[0]==='l'||key==='ftF'||key==='ftN'?kl:key==='sp'||key==='hd'?1+(k-1)*.35:k);}return o;}
function swapArms(P){return{...P,aFu:P.aNu,aFf:P.aNf,aFx:P.aNx,aNu:P.aFu,aNf:P.aFf,aNx:P.aFx,wrF:P.wrN,wrN:P.wrF};}
function aimPose(f,m,P){if(!f.aimD||f.aimY==null)return;const ws=windows(m),w0=ws[0],wl=ws[ws.length-1],t=f.mf;
  const k=t<w0.s?ease(t/Math.max(1,w0.s)):t<=wl.e?1:Math.max(0,1-(t-wl.e)/10),d=f.aimD*k;if(!d)return;
  if(f.aimK==='P'){const eF=(P.aFu||0)-(P.aFf||0)*.5,eN=(P.aNu||0)-(P.aNf||0)*.5,s=eF>=eN?'F':'N';P['a'+s+'u']=(P['a'+s+'u']||0)+d;P.sp=(P.sp||0)+d*.15;P.hd=(P.hd||0)-d*.2;}
  else{const s=(P.lFt||0)>=(P.lNt||0)?'F':'N';P['l'+s+'t']=(P['l'+s+'t']||0)+d*1.5;if(d>0)P['l'+s+'s']=(P['l'+s+'s']||0)*(1-.5*Math.min(1,d/.6));const L='l'+s+'t',over=Math.max(0,P[L]-2.45);if(over>0){const r=Math.min(.26,over*.35);P.rz=(P.rz||0)+r;P.sp=(P.sp||0)-r*.7;}}}   // patada alta: la cadera se inclina para subir más la pierna
function movePose(f,m){const P=movePose0(f,m);if(!P||m.emb||m.drunk||m.monkey||m.daimonSeq||m.angelSeq||m.angelRun||m.sillaSeq||m.pelosSeq||m.ricSeq||m.ricRun)return P;aimPose(f,m,P);
  if(!m.special&&!m.super&&!m.grab&&!m.prov&&!m.taunt&&!m.airMove&&f.ground){const ws=windows(m);if(ws.length&&ws[0].box){const a=ws[0],z=ws[ws.length-1],t=f.mf,E=m.str==='H'?1:m.str==='M'?.75:.5,   // giro de cadera y hombros: el golpe sale del cuerpo
      k=(t<a.s?ease(t/Math.max(1,a.s)):t<=z.e?1:Math.max(0,1-(t-z.e)/10))*E;
      // cadena cinética: la cadera arranca primero (llega al 60% del arranque), los hombros van detrás y la alcanzan justo al impacto con un poco de sobre-giro en los fuertes; en los fuertes el hombro carga hacia atrás antes de soltar
      const S0=Math.max(1,a.s),hv=m.str==='H',kH=(t<a.s?ease(t/(S0*.6)):t<=z.e?1:Math.max(0,1-(t-z.e)/13))*E,
        kS=(t<a.s?ease((t-S0*.3)/(S0*.7)):t<=z.e?1+(hv?.16:.07)*Math.sin(Math.PI*Math.min(1,(t-a.s+1)/Math.max(2,z.e-a.s+2))):Math.max(0,1-(t-z.e)/9))*E,
        wd=hv&&t<a.s?Math.sin(Math.PI*Math.min(1,t/(S0*.55)))*E:0;
      if(k>0){if(f.aimK==='K'||/kick|teep|knee|spin|sweep/.test((MOVE3[m.id]||[])[1]||m.pose||'')){const s=(P.lFt||0)>=(P.lNt||0)?'F':'N';P.hy=(P.hy||0)+(s==='N'?.24:.12)*kH;P.sy=(P.sy||0)+(s==='N'?.14:.06)*kS-(s==='N'?.06:.03)*wd;P.sp=(P.sp||0)-.06*kS;}
        else{const eF=(P.aFu||0)-(P.aFf||0)*.5,eN=(P.aNu||0)-(P.aNf||0)*.5,rear=eN>eF;P.sy=(P.sy||0)+(rear?.24:-.13)*kS-(rear?.1:-.05)*wd;P.hy=(P.hy||0)+(rear?.17:-.07)*kH;P.sp=(P.sp||0)-.12*kS+(hv?.03:0)*wd;}}}}
  if(m.bigKick){const ws=windows(m),a=ws[0],z=ws[ws.length-1],t=f.mf,k=t<a.s?ease(t/Math.max(1,a.s)):t<=z.e?1:Math.max(0,1-(t-z.e)/8);if(k>0){const s=(P.lFt||0)>=(P.lNt||0)?'F':'N';P['l'+s+'s']=(P['l'+s+'s']||0)*(1-.6*k);P['l'+s+'t']=(P['l'+s+'t']||0)+.15*k;P.sy=(P.sy||0)+.25*k;}}   // patada fuerte: pierna bien estirada y cadera metida
  const c=(k,a,b)=>{if(typeof P[k]==='number')P[k]=Math.max(a,Math.min(b,P[k]));};
  c('sy',-1.15,1.15);c('hy',-.75,.75);c('sp',-.95,.5);c('hd',-.5,.6);for(const s of['F','N']){c('a'+s+'u',-.9,2.7);c('a'+s+'f',0,2.8);c('a'+s+'x',-1.1,1.6);}return P;}
// GARNACHO · Maestro borracho: se tambalea, manotazos, pompazo, giro, marometa, patada de mula, parada voladora y se duerme recargado en su mano
function drunkPose(f,m,G){const t=f.mf,K=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));let P;
  if(t<22){P=mixP(G,PZ.slapW,.35);P.rz=(P.rz||0)+.16*Math.sin(t*.3);P.sp=(P.sp||0)+.18;P.hd=(P.hd||0)+.22*Math.sin(t*.4+1);P.aFu=1.05;P.aFf=2.0;P.lFt=(P.lFt||0)+.12*Math.sin(t*.3);P.by=2*Math.abs(Math.sin(t*.3));}   // ¡hip! se tambalea
  else if(t<32){P=mixP(PZ.slapW,PZ.slap,ease(K(22,25)));P.rz=.08*Math.sin(t*.4);}                                    // manotazo
  else if(t<42){P=mixP(PZ.slap,PZ.slapF,ease(K(32,35)));P.rz=-.08*Math.sin(t*.4);}                                    // otro manotazo
  else if(t<56){P=mixP(PZ.buttW,PZ.butt,ease(K(42,48)));P.by=8*Math.sin(Math.PI*K(45,53));}                         // ¡pompazo!
  else if(t<70){const u=ease(K(56,66));P=mixP(PZ.slapF,PZ.spin,Math.sin(Math.PI*Math.min(1,u*1.2)));P.sy=-Math.PI*2*u;P.hy=-Math.PI*2*u;P.by=6*Math.sin(Math.PI*u);}   // giro completo con los brazos sueltos
  else if(t<92){const u=K(72,88);P=mixP(G,PZ.tuck,t<74?K(70,74):t>88?1-K(88,92):1);P.rz=-Math.PI*2*ease(u);P.by=34*Math.sin(Math.PI*u);}   // marometa hacia adelante
  else if(t<106){const k=Math.sin(Math.PI*K(96,105)),a=ease(K(92,96));                                                  // patada de mula: de espaldas, manos al piso y las dos piernas atrás
    P={...mixP(G,PZ.crouch,a)};P.sy=-Math.PI*a;P.hy=-Math.PI*a;P.sp=-.95*a;P.hd=.45*a;P.aFu=1.2*a;P.aFf=.1;P.aNu=1.2*a;P.aNf=.1;P.lFt=.2-2.0*k;P.lFs=-.5+.45*k;P.lNt=.2-1.8*k;P.lNs=-.5+.4*k;P.by=16*k;}
  else if(t<126){const u=K(106,124);P=mixP(mixP(PZ.crouch,PZ.jumpTop,ease(K(104,108))),PZ.airK,ease(K(108,113)));P.by=86*Math.sin(Math.PI*u);P.rz=-.15*Math.sin(Math.PI*u);}   // ¡parada voladora!
  else{const k=ease(K(124,136)),b=.04*Math.sin(t*.09);                                                                   // cae y se queda dormido de lado, recargado en su mano
    const S={...PZ.down,rz:1.5,sp:-.6+b,hd:.6,aFu:2.7,aFf:2.5,aNu:.3,aNf:.5,lFt:.55,lFs:-1.05,lNt:.15,lNs:-.25};   // torso levantado y la cabeza recargada en la mano, piernas cruzadas
    P=mixP(PZ.airK,S,k);if(t>m.total-18)P=mixP(P,G,ease(K(m.total-18,m.total)));}
  return P;}
// EMMANUEL · Embestida de chivo: se pone el casco verde, se lo acomoda (toc, toc) y embiste agachado con la cabeza de un lado de la pantalla al otro
const EMB_TICK={name:'Embestida',str:'M',special:true,super:true,dmg:12,hitstun:16,blockstun:12,push:0,level:'mid'},
  EMB_END={name:'¡Chivazo!',str:'H',special:true,super:true,dmg:135,hitstun:30,blockstun:18,push:22,level:'mid',hit:'kd'},
  EMB_BLK={name:'Embestida',str:'H',special:true,super:true,dmg:70,hitstun:24,blockstun:22,push:20,level:'mid',hit:'kd'};
function embPose(f,m,G){const t=f.mf,K=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),E=f.emb;let P;
  if(t<14){P=mixP(G,{...G,aFu:2.5,aFf:2.3,aNu:2.4,aNf:2.2,hd:-.15,sp:.05},ease(K(0,10)));}                                       // sube las manos con el casco
  else if(t<26){P={...G,aFu:2.65,aFf:2.55,aNu:2.6,aNf:2.5,hd:.15*Math.sin(K(14,26)*Math.PI),sp:.04};}                              // se lo encaja
  else if(t<34){P={...G,aFu:2.55,aFf:2.3+.35*Math.abs(Math.sin((t-26)*.8)),aNu:.6,aNf:1.6,hd:.05};}                                // toc, toc
  else if(!E||!E.done){const k=ease(K(32,38)),ph=(E?E.run:0)*.42,s=Math.sin(ph),c=Math.cos(ph);                                   // ¡a embestir! corre agachado, cabeza al frente
    // zancada real: pierna adelante se estira y la de atrás empuja; brazos opuestos a las piernas y el torso gira con ellos
    const C={sp:-.82+.06*Math.abs(c),hd:.55,sy:.32*s,hy:-.18*s,rz:.05*s,
      aFu:.15-1.05*s,aFf:1.25+.35*Math.max(0,s),aFx:.15,aNu:.15+1.05*s,aNf:1.25+.35*Math.max(0,-s),aNx:.15,
      lFt:.55+.95*s,lFs:-.55-.9*Math.max(0,c)-.25*Math.max(0,-s),lNt:.55-.95*s,lNs:-.55-.9*Math.max(0,-c)-.25*Math.max(0,s),by:7*Math.abs(c)};
    P=mixP(G,C,k);if(t<36)P={...mixP(G,PZ.crouch,K(32,36))};}
  else{const k=ease(Math.min(1,(t-(E.endT||t))/10));const Cg={...G,sp:-.9,hd:.5,sy:0,hy:0,rz:0,by:0,aFu:-.6,aFf:1.1,aNu:-.6,aNf:1.1,lFt:.8,lFs:-1.2,lNt:.3,lNs:-.6};P=E.carry?mixP(Cg,{...G,aNu:3,aNf:.3},k)   // remata y presume
      :mixP(Cg,{...G,...PZ.dizzy,rz:.08*Math.sin(t*.3)},k);}   // falló: se queda mareado
  return P;}
function embTick(f,m){const t=f.mf,o=f===P1?P2:P1,say=(tx,c,y)=>pops.push({x:f.x,y:f.y-(y||235),t:0,txt:tx,c:c||'#5ce07a'});
  if(t<36){f.emb=null;if(t===2)say('¡CASCO DE SEGURIDAD!');if(t===14){say('¡CLIC!','#ffffff',205);burst(f.x+f.facing*6,f.y-205,12,['#2fbf4a','#5ce07a','#ffffff'],2.4);sfx('hit',.3);}
    if(t===27||t===32){say('TOC','#e8e8e8',215);sfx('hit',.2);}return;}
  if(!f.emb)f.emb={run:0,carry:false,last:f.x,stuck:0,done:false,hitT:0};const E=f.emb;
  if(!E.done){E.run++;f.vx=13.5*f.facing;if(E.run===1)say('¡EMBESTIDA DE CHIVO!','#5ce07a');
    if(E.run%3===0)burst(f.x-f.facing*20,GY-4,4,DUST,1.6);
    const dx=(o.x-f.x)*f.facing;
    if(!E.carry&&dx>0&&dx<84&&!(o.invuln>0)&&!(o.down>0)&&Math.abs(o.y-f.y)<130&&!o.def.static){
      if(o.blocking&&o.ground&&!(o.hitstun>0)){applyHit(f,o,EMB_BLK,o.x-f.facing*24,f.y-110);E.done=true;E.endT=t;f.vx=-5*f.facing;say('¡LO AGUANTÓ!','#ffd166');}
      else{E.carry=true;E.hitT=0;say('¡ARRÁSTRALO!','#ffd166');shake=Math.max(shake,6);}}
    if(E.carry&&!E.done){o.x=f.x+f.facing*66;o.y=GY;o.ground=true;o.juggle=false;o.vx=f.vx;o.vy=0;o.blocking=false;o.hitstun=Math.max(o.hitstun||0,14);o.crumple=0;
      if(E.hitT--<=0){E.hitT=8;applyHit(f,o,EMB_TICK,o.x-f.facing*22,f.y-115);hitstop=Math.min(hitstop,3);}}
    const mv=Math.abs(f.x-E.last);E.last=f.x;E.stuck=E.run>4&&mv<2?E.stuck+1:0;
    if(E.stuck>=2||E.run>=90||(E.carry&&o.hp<=0)){E.done=true;E.endT=t;
      if(E.carry){if(o.hp>0)applyHit(f,o,EMB_END,o.x-f.facing*22,f.y-120);shake=16;hitstop=Math.max(hitstop,18);say('¡CHIVAZO!','#ffd166',250);burst(o.x,o.y-110,34,['#ffffff','#fff3b0','#5ce07a','#2fbf4a'],5);CROWD.h=1;}
      else say('¡NO LE ATINÓ!','#b9c3cf');}}
  if(E.done){f.vx*=.6;if(!E.jump){E.jump=1;f.mf=Math.max(f.mf,m.total-(E.carry?26:40));E.endT=f.mf;}}}
function drunkTick(f,m){const t=f.mf,o=f===P1?P2:P1,say=(tx,c)=>pops.push({x:f.x,y:f.y-235,t:0,txt:tx,c:c||'#c86bff'});
  if(t===6)say('¡HIP!');if(t===14)say('¡…HIP!');if(t===44)say('¡POMPAZO!','#ffb3d9');if(t===57)say('¡GIRO BORRACHO!');if(t===73)say('¡MAROMA!');
  if(t===95)say('¡PATADA DE MULA!','#ffd166');if(t===107)say('¡PARADA VOLADORA!','#ffd166');if(t===124){burst(f.x,GY-6,14,DUST,2.6);shake=Math.max(shake,5);}
  if(t>=134&&t<m.total-18&&(t-134)%22===0)pops.push({x:f.x+f.facing*30,y:f.y-90-((t-134)/22)*12,t:0,txt:'Zzz…',c:'#cfd8ff'});
  if(t>=124)f.vx*=.6;}
function movePose0(f,m){
  if(m.blow==='P'){const t=f.mf,W=relP(f,PZ.crossW),Hh=emph(guardOf(f),relP(f,PZ.cross),1.45);return t<=m.startup?mixP(guardOf(f),t<8?W:Hh,t<8?ease(t/8):ease((t-8)/(m.startup-8))):mixP(Hh,guardOf(f),Math.max(0,(t-m.startup-m.active)/m.recovery));}
  if(m.monkey)return changoPose(f,m,guardOf(f));
  if(m.drunk)return drunkPose(f,m,guardOf(f));
  if(m.emb)return embPose(f,m,guardOf(f));
  if(m.angelRun)return angelRunPose(f,m,guardOf(f));
  if(m.angelSeq)return angelSeqPose(f,m,guardOf(f));
  if(m.sillaSeq)return sillaPose(f,m,guardOf(f));
  if(m.palSpin)return palPose(f,m,guardOf(f));
  if(m.pelosSeq)return pelosPose(f,m,guardOf(f));
  if(m.ricSeq)return ricSeqPose(f,m,guardOf(f));
  if(m.ricRun)return angelRunPose(f,m,guardOf(f));
  if(m.burla){const G0=guardOf(f),t=f.mf,a=ease(Math.min(1,t/8)),b=t>m.total-10?ease((m.total-t)/10):1,P=mixP(G0,PZ.smokeDn||G0,a*b);P.aFu=1.25*a*b+P.aFu*(1-a*b);P.aFf=.6+.9*Math.max(0,Math.sin(t*.45))*a*b;P.sp=(P.sp||0)+.1*a;P.hd=(P.hd||0)-.15*a;return P;}   // te llama con el cigarrito
  if(m.demon||m.daimonSeq)return demonPose(f,m,m.crouch?PZ.crouch:guardOf(f));
  const t=f.mf,base=m.crouch?PZ.crouch:guardOf(f),EK=m.grab||m.prov||m.taunt&&t<m.taunt?1:EMP[m.str||STR[m.id]]||1.25;
  if(m.taunt&&t<m.taunt){const p={...(f.def.look==='inge'?PZ.answer:f.def.look==='benja'?PZ.light:PZ.taunt)};if(f.def.look==='benja'&&t===3)pops.push({x:f.x,y:f.y-215,t:0,txt:'*CLIC*',c:'#ffb74d'});if(f.def.look==='inge'&&t===2)pops.push({x:f.x,y:f.y-215,t:0,txt:'¿BUENO?',c:'#7fd3ff'});p.hd+=.06*Math.sin(t*.9);p.aNf+=.08*Math.sin(t*1.3);return p;} // provoca: se agarra el colmillo
  if(m.id==='lluvia'&&t<70){const k=(t-26)%7;return relP(f,k<3?PZ.phoneW:PZ.phone);}
  if(MULTI3[m.id]){const seq=MULTI3[m.id].seq,RP=MULTI3[m.id].abs?(f,x)=>x:relP,MID=RP(f,PZ[MULTI3[m.id].mid]),ws=windows(m);
    if(t<ws[0].s)return mixP(base,MID,ease(t/Math.max(1,ws[0].s-2)));
    for(let i=0;i<ws.length;i++){const w=ws[i],nxt=ws[i+1];let P=emph(base,RP(f,PZ[seq[i]]||PZ.jab),EK);if(MULTI3[m.id].alt&&i%2)P=swapArms(P);
      if(t<=w.e)return t<w.s?mixP(MID,P,ease((t-(w.s-5))/5)):P;
      if(!nxt||t<nxt.s){if(!nxt)return mixP(P,base,ease((t-w.e)/Math.max(1,moveLen(m)-w.e)));return mixP(P,MID,ease((t-w.e)/Math.max(1,nxt.s-w.e)));}}
    return base;}
  const k=MOVE3[m.id];if(!k)return mixP(base,PZ.cross,.6);
  const Wp=emph(base,relP(f,PZ[k[0]]),1+(EK-1)*1.3),Hp=emph(base,relP(f,PZ[k[1]]),EK),Rp=k[2]?relP(f,PZ[k[2]]):base,s=m.startup,a=m.active;
  if(m.airMove){const u=ease(t/Math.max(1,s));return mixP(Wp,Hp,u);}
  if(t<=s){const u=t/Math.max(1,s);return u<.62?mixP(base,Wp,ease(u/.62)):mixP(Wp,Hp,Math.pow((u-.62)/.38,.6));}   // sale disparado
  if(t<=s+a){if((m.str||STR[m.id])==='H'){const u=1-(t-s)/Math.max(1,a);return mixP(base,Hp,1+.1*u);}return Hp;}
  const ur=(t-s-a)/Math.max(1,m.recovery);return ur<.3?Hp:mixP(Hp,Rp,ease((ur-.3)/.7));                      // se queda marcado un instante
}
// ---- caminado realista: pies plantados en el piso (no patinan), IK de pierna, peso y rebote según el estilo ----
const STY={ricardo:{lean:.02,hd:.1,bob:4,liftF:10,liftN:9,roll:.1,weave:.06},samuel:{lean:.02,hd:.1,bob:5,liftF:9,liftN:8,roll:.12,weave:.08},garnacho:{lean:-.06,hd:.12,bob:5,liftF:12,liftN:10,roll:.14,weave:.08,sneak:1,sashay:1},angel:{lean:-.12,hd:.1,bob:8,liftF:10,liftN:8,roll:.16,weave:.1},benja:{lean:.03,hd:.02,bob:3,liftF:5,liftN:5,roll:.08,weave:0,casual:true,pockets:true},inge:{lean:.02,hd:0,bob:3,liftF:7,liftN:7,roll:.12,weave:0,casual:true},emmanuel:{lean:-.04,hd:0,bob:5,liftF:9,liftN:6,roll:.2,weave:.05},murillo:{lean:-.17,hd:.17,bob:5,liftF:6,liftN:4,roll:.14,weave:.09},fel:{lean:.04,hd:.06,bob:2,liftF:7,liftN:6,roll:.1,weave:0},dummy:{lean:-.1,hd:.04,bob:2.5,liftF:9,liftN:7,roll:.05,weave:0}};
{const a=STY.murillo,b=STY.garnacho,o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=typeof a[k]==='number'&&typeof b[k]==='number'?(a[k]+b[k])/2:(a[k]??b[k]);o.sashay=1;o.sneak=0;STY.luis=o;}
STY.garnacho={...STY.garnacho,lean:-.1,bob:8,roll:.16};STY.luis={...STY.luis,lean:-.1,bob:7};   // rebote de luchador (Ramón)   // Luis: vaivén de boxeador con caminado meneadito
function legIK(x,y){ // x adelante, y arriba (negativo = abajo), relativo a la articulación de la cadera
  const L1=DIM.thigh,L2=DIM.shin;let d=Math.hypot(x,y);d=Math.min(L1+L2-.6,Math.max(20,d));
  const k=Math.acos(Math.max(-1,Math.min(1,(L1*L1+L2*L2-d*d)/(2*L1*L2))));
  const a=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));
  return[Math.atan2(x,-y)+a,-(Math.PI-k)];}
const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
function walkPose(f){
  const G=guardOf(f),st=STY[f.def.sty||f.def.look]||STY.dummy,dir=f.walking,u=((f.stepT%1)+1)%1;
  const S=(dir>0?f.def.walk*16:f.def.back*20)*Math.sqrt(BODY(f).w);           // avance real por ciclo (px) = lo que recorre el cuerpo
  const xF0=st.casual?-3:13,xN0=st.casual?-9:-31,H0=st.casual?78:f.def.look==='murillo'?69:f.def.look==='fel'?71:74;                              // posición de los tobillos en guardia
  // adelante: pie de adelante da el paso (0–.45) y el de atrás lo alcanza (.5–.95). Atrás: al revés.
  const wF=dir>0?[0,.45]:[.5,.95],wN=dir>0?[.5,.95]:[0,.45];
  const gF=v=>v<wF[0]?0:v>wF[1]?1:sm((v-wF[0])/(wF[1]-wF[0])),gN=v=>v<wN[0]?0:v>wN[1]?1:sm((v-wN[0])/(wN[1]-wN[0]));
  const mF=1-(wF[0]+wF[1])/2,mN=1-(wN[0]+wN[1])/2;        // promedio para centrar cada pie
  const sw=(v,w)=>v>w[0]&&v<w[1]?Math.sin(Math.PI*(v-w[0])/(w[1]-w[0])):0;
  const sF=sw(u,wF),sN=sw(u,wN),sgn=dir>0?1:-1;
  const xF=xF0+sgn*S*(gF(u)-u-mF+.5),xN=xN0+sgn*S*(gN(u)-u-mN+.5);
  // el cuerpo baja cuando la postura está abierta y sube al juntar pies
  const open=(xF-xN-(xF0-xN0))/Math.max(1,S),drop=st.bob*(.5+.5*Math.max(-1,Math.min(1,open*2)));
  const H=H0+2-drop-(st.sneak?17:0);
  const [tF,kF]=legIK(xF,-(H-sF*st.liftF)),[tN,kN]=legIK(xN,-(H-sN*st.liftN));
  const p={...G};p.lFt=tF;p.lFs=kF;p.lNt=tN;p.lNs=kN;
  // punta/talón: el pie de atrás despega en la punta y el de adelante aterriza con el talón
  p.ftF=sF*(dir>0?.8:-.7);p.ftN=-.6+sN*(dir>0?-1.1:.6);
  // peso: se inclina hacia donde va, el torso rota con el paso, la cabeza se mueve (fajador: cabeza baja y en vaivén)
  const ph=u*Math.PI*2;p.sp=G.sp+st.lean*(dir>0?1:.4)-drop*.012;p.hd=G.hd+st.hd;
  p.sy=G.sy+st.roll*Math.sin(ph)*sgn;p.hy=G.hy+st.roll*.3*Math.sin(ph)*sgn;p.sp+=st.weave*Math.sin(ph*2);p.hd-=st.weave*.8*Math.sin(ph*2);
  p.aFu=G.aFu+.05*Math.sin(ph+1);p.aNu=G.aNu-.05*Math.sin(ph+1);
  {const kT=(st.casual?.085:st.sneak?.05:.065)*Math.min(1.25,Math.sqrt(BODY(f).w));p.hx=kT*(sN-sF);p.hz=1.3*(sF-sN);}   // peso: la cadera se ladea y cae del lado del pie que va en el aire, y se recarga sobre el pie de apoyo
  if(st.sneak){p.sp=-.48+.04*Math.sin(ph*2);p.hd=.5;p.aFu=.6+.14*Math.sin(ph);p.aFf=.4;p.aFx=1.15;p.aNu=.55-.14*Math.sin(ph);p.aNf=.4;p.aNx=1.15;p.sy=G.sy*.4+.1*Math.sin(ph)*sgn;}   // agachadito, manos abiertas, de puntitas
  if(st.casual){const sw=(xF-xN)/Math.max(10,S);if(st.pockets){p.aNu=G.aNu+.08*sw;p.aFu=G.aFu-.08*sw;p.aNf=G.aNf;p.aFf=G.aFf;}else{p.aNu=.2+.55*sw;p.aFu=.15-.55*sw;p.aNf=.6;p.aFf=.45;}p.ftN=sN*(dir>0?-1:.6);p.sp=G.sp+.02;}  // caminado normal: braceo opuesto a las piernas
  return p;
}
// caída realista: el cuerpo azota y rebota contra el piso, cabeza/brazos/piernas llegan después (inercia) y quedan flojos;
// al levantarse: se sienta apoyando la mano, pasa a rodilla y se para (mismos cuadros de juego). Peso: los pesados rebotan menos y más lento.
PZ.downR=pz({rz:1.5,sp:.1,hd:.3,sy:.12,hy:0,aFu:-.35,aFf:.5,aFx:-.6,aNu:-.2,aNf:.35,aNx:-.5,lFt:.42,lFs:-.7,lNt:.08,lNs:-.16,ftF:.4,ftN:.5});
PZ.situp=pz({rz:.8,sp:-.6,hd:.35,sy:.15,aFu:.7,aFf:1.4,aNu:-1.05,aNf:.08,aNx:.25,lFt:1.9,lFs:-2.3,lNt:1.6,lNs:-1.2});   // sentado, mano atrás en el piso
// montada: hincado con las dos rodillas sobre el rival, inclinado hacia su cara
PZ.mount=pz({rz:0,sp:-.7,hd:.4,sy:0,hy:0,lFt:.1,lFs:-1.7,lNt:.1,lNs:-1.7,ftF:.9,ftN:.9,aFu:1.0,aFf:2.1,aFx:0,aNu:1.15,aNf:1.95,aNx:0});
const ARMK=['aFu','aFf','aFx','aNu','aNf','aNx','sy','hy'];
function mountPose(f,G){const M=f.mount,t=M.t,S=mountOf(f),K=relP(f,PZ[S.k]||PZ.lowkick);
  if(t<=6)return mixP(G,K,ease(t/6));
  if(t<=12)return K;
  if(t<=22)return mixP(K,PZ.mount,ease((t-12)/10));
  const fin=t>=M.len-12,ph=fin?Math.max(0,t-(M.len-6)):(t-22)%S.every,H=PZ[fin?S.hit[2]||S.hit[0]:S.hit[M.n%S.hit.length]]||PZ.jab;
  const ext=fin?(t<M.len-6?0:Math.max(0,1-ph/5)):ph<3?1-ph/3:0,cock=fin?(t<M.len-6?ease((t-(M.len-12))/6):0):ph>S.every-4?(ph-(S.every-4))/4:0;
  const p={...PZ.mount};for(const k of ARMK)p[k]=PZ.mount[k]+((H[k]||0)-PZ.mount[k])*ext;
  if(ext>0)f.ikT={o:M.v,side:(H.aNu||0)>(H.aFu||0)?'n':'f',w:ext};
  p.sp+=-.25*ext*(fin?1.6:1)+.22*cock;p.hd+=.12*cock;p.sy+=(-.45)*cock;                               // carga hacia atrás y descarga con el torso
  p.rz=Math.sin(frame*.25)*.03;return p;}
function downPose(f,G){
  const t=f.downT||0,w=BODY(f).w,sw=Math.sqrt(w);
  if(!f.koed&&f.down<14)return mixP(PZ.kneel,G,ease(1-f.down/14));
  if(!f.koed&&f.down<24)return mixP(PZ.situp,PZ.kneel,ease(Math.max(0,1-(f.down-14)/5)));
  const p={...PZ.downR},e=Math.exp(-t/(4.5*sw)),q=.55/sw,s=Math.sin(t*q);
  p.by=Math.max(0,9/sw*e*s);p.sp+=.22*e*s;p.hd+=.5*e*Math.sin(t*q-.9);                     // rebote del torso y cabeza con retraso
  p.aFu+=.9*e*Math.sin(t*q*.8-1.2);p.aNu+=.7*e*Math.sin(t*q*.8-1.6);p.aFf+=.4*e*Math.sin(t*q-1.8);  // brazos que azotan después
  p.lFt+=.45*e*Math.sin(t*q-.6);p.lNt+=.35*e*Math.sin(t*q-1);p.lFs-=.3*e*Math.abs(s);       // piernas rebotan y se aflojan
  if(f.down<30&&!f.koed){const k=ease(Math.max(0,1-(f.down-24)/6));p.rz-=.25*k;p.sp-=.25*k;p.lFt+=.5*k;p.lFs-=.8*k;}  // prepara levantarse
  if(f.pinned){p.aFu=1.9;p.aFf=2.5;p.aFx=-.2;p.aNu=1.7+.15*Math.sin(frame*.4);p.aNf=2.4;p.aNx=-.2;p.hd+=.15*Math.sin(frame*.33);p.lFt+=.25+.2*Math.sin(frame*.3);p.lNt+=.25+.2*Math.sin(frame*.3+2);}  // se cubre y forcejea
  if(f.koed&&t>36){p.sp+=.035*Math.sin(frame*.07);p.hd+=.02*Math.sin(frame*.07-.6);}       // K.O.: solo respira
  return p;
}
// ===== PUÑO A LA CARA: el brazo que pega se ajusta (IK) para que el puño llegue al rostro real del rival =====
// las poses de secuencias (montada, derribe, ráfaga, greñas) marcan f.ikT={o:rival,side:'f'|'n',w:0..1}; draw3D mide mano y cara del modelo 3D y corrige brazo, codo y torso
const IKV=[];
function r3Img(obj,lx,ly,lz){const v=IKV[0]||(IKV[0]=new R3.T.Vector3());v.set(lx,ly,lz);obj.localToWorld(v);v.project(R3.cam);return{x:(v.x+1)/2*R3.CW,y:(1-v.y)/2*R3.CH};}
function r3FacePos(f,M){const q=r3Img(M.head,11,11,0);return{x:f.x+(q.x-R3.ax)*f.facing,y:f.y+(q.y-R3.ay)};}
function r3IK(f,M,T){const o=T.o,tg=o&&o.headG;if(!tg)return null;const s=T.side==='n'?'N':'F',A=M.arm[T.side==='n'?'n':'f'];
  const tx=(tg.x+(T.dx||0)-f.x)*f.facing+R3.ax,ty=tg.y+(T.dy||0)-f.y+R3.ay,P={...M.cur};P['a'+s+'f']=Math.min(P['a'+s+'f']||0,.6);
  const err=()=>{r3Apply(M,P);M.root.updateMatrixWorld(true);const h=r3Img(A.hand,0,-4,0);return Math.hypot(h.x-tx,h.y-ty);};
  const keys=['a'+s+'u','a'+s+'f','sp','a'+s+'x'];let best=err(),st=.3;
  for(let it=0;it<7&&best>2;it++){let imp=false;for(const k of keys){for(const d of[st,-st]){const old=P[k]||0;P[k]=old+(k==='sp'?d*.6:k.endsWith('x')?d*.5:d);const e=err();if(e<best-.3){best=e;imp=true;}else P[k]=old;}}if(!imp)st*=.5;}
  return P;}
// ===== ALCANCE REAL: el puño o el pie de verdad llega a donde pega el golpe (y sólo conecta si toca) =====
function strikeIK(f){const m=f.move;if(!m||m.special||m.super||m.grab||m.cgrab||m.prov||m.taunt||m.burla||m.palSpin||m.drill||m.blow||!f.def||f.def.static)return null;
  const ws=windows(m);if(!ws.length)return null;const a=ws[0],z=ws[ws.length-1],t=f.mf;if(!a.box||a.box.x<-500)return null;
  const pn=((MOVE3[m.id]||[])[1]||m.pose||'')+' '+m.id;if(/knee|rodill|tope|elbow|codazo|hombro|shoulder/i.test(pn))return null;
  const w0=ws.find(w=>t<=w.e+2)||z,bx=w0.box;if(!bx||bx.w>=100&&bx.h>=80)return null;   // ataques con todo el cuerpo: no
  const k=t<a.s?ease(Math.max(0,(t-a.s*.45)/Math.max(1,a.s*.55))):t<=z.e+2?1:Math.max(0,1-(t-z.e-2)/8);if(k<=.02)return null;
  const sp=(MOVE3[m.id]||[])[1]||m.pose||'',punchP=/jab|cross|hook|upper|body(jab|cross)|shovel|smash|chop|slap|^hb|strong|straight|fierce|bolado|hado|shove|onetwo|gazelle/i.test(sp),kickP=/kick|teep|sweep|airK|spin|sobat|axe/i.test(sp);
  const kick=kickP?true:punchP?false:(/kick|teep|sweep|airK|spin|sobat|patada|barrida|round|forward|short|joudan|geri|tatsu/i.test(pn)||f.aimK==='K');
  let x=f.x+f.facing*(bx.x+bx.w-6),y=f.y+bx.y+bx.h/2;const o=f===P1?P2:P1,h=o&&hurtRaw(o);
  if(h&&Math.abs(o.y-f.y)<160){const near=f.facing>0?h.x:h.x+h.w,c=near+f.facing*12;if((c-f.x)*f.facing<(x-f.x)*f.facing&&(c-f.x)*f.facing>20)x=c;}   // si está más cerca, el golpe se queda en su cuerpo
  return{x,y,k,kick};}
function r3IKpt(f,M,S){const leg=S.kick,cur=M.cur,side=leg?((cur.lFt||0)>=(cur.lNt||0)?'f':'n'):(((cur.aNu||0)-(cur.aNf||0)*.5)>((cur.aFu||0)-(cur.aFf||0)*.5)?'n':'f'),s=side==='n'?'N':'F';
  const tx=(S.x-f.x)*f.facing+R3.ax,ty=S.y-f.y+R3.ay,P={...cur};
  const end=leg?()=>r3Img(M.leg[side].ft,15,-DIM.foot*.5,0):()=>r3Img(M.arm[side].hand,0,-4,0);
  const err=()=>{r3Apply(M,P);M.root.updateMatrixWorld(true);const q=end();return Math.hypot(q.x-tx,q.y-ty);};
  const keys=leg?['l'+s+'t','l'+s+'s','sp']:['a'+s+'u','a'+s+'f','a'+s+'x','sp'];let best=err(),st=.35;
  for(let it=0;it<7&&best>3;it++){let imp=false;for(const k of keys){for(const d of[st,-st]){const old=P[k]||0;P[k]=old+(k==='sp'?d*.5:d);
    if(k==='sp'&&Math.abs(P[k]-(cur.sp||0))>.45){P[k]=old;continue;}const e=err();if(e<best-.3){best=e;imp=true;}else P[k]=old;}}if(!imp)st*=.5;}
  P._keys=keys;return P;}
// ¿el puño/pie/codo/rodilla de verdad toca al rival? (si no hay dibujo reciente, se usa la caja de siempre)
function limbTouch(a,ah,h){const L=a.lb,m=ah.mv;if(h.down)return true;if(!L||frame-L.fr>3||!m||m.special||m.super||m.grab||m.cgrab||m.palSpin||m.drill||a.def.static)return true;
  if(ah.r.w>=100&&ah.r.h>=80)return true;
  const px=8,py=12;for(const q of[...L.h,...L.k,...L.e])if(q[0]>=h.x-px&&q[0]<=h.x+h.w+px&&q[1]>=h.y-py&&q[1]<=h.y+h.h+py)return true;
  return false;}
// sin técnica (Jesús, Benja, Angelito): al cubrirse o recibir en la cara levantan las manos abiertas, palmas hacia el rival y dedos abiertos
const NO_TECH={inge:1,benja:1,angel:1};
function pose3(f){const P=pose3raw(f);
  if(P&&NO_TECH[f.def.look]&&!f.move&&!(f.down>0)&&(f.blockstun>0||(f.blocking&&Math.abs(f.vx)<1)||(f.hitstun>0&&f.hitLv!=='low')))
    return {...P,opn:1,aFu:Math.max(P.aFu||0,1.45),aFf:Math.min(P.aFf||0,1.35),aFx:-.15,aNu:Math.max(P.aNu||0,1.35),aNf:Math.min(P.aNf||0,1.4),aNx:-.15,hd:(P.hd||0)+.12};
  return P;}
function pose3raw(f){
  const G=guardOf(f);f.ikT=null;
  if(introT>175&&introMax>200&&mode!=='reto'&&scene==='fight'&&!f.move&&!f.npc)return introPose(f);   // presentación: pose de arranque
  if(introT>0&&f.def.look==='garnacho'&&scene==='fight'&&!f.move&&!f.npc){const P={...PZ.intim};P.sp+=.015*Math.sin(frame*.06);return P;}   // en la presentación: serio e intimidante
  if(f.down>0)return downPose(f,G);
  if(f.mount)return mountPose(f,G);
  if(f.swap){const k=f.swap.t/f.swap.len;return k<.6?mixP(G,PZ.grab,ease(Math.min(1,k/.25))):mixP(PZ.grab,G,ease((k-.6)/.4));}
  if(f.thrown)return PZ.hitHigh;
  if(f.throwing&&f.throwing.t<14){const o=f===P1?P2:P1;f.ikT={o,side:'f',w:Math.min(.85,f.throwing.t/5),dy:34};}   // agarre: la mano va al cuello del rival
  if(f.throwing&&f.def.smokeGrab)return relP(f,PZ.puff);
  if(f.throwing&&f.def.phoneGrab)return f.throwing.t<8?PZ.grab:f.throwing.t<14?PZ.phoneW:PZ.phone;
  if(f.throwing)return f.def.gasGrab?(f.throwing.t<8?PZ.grab:relP(f,PZ.butt)):f.throwing.t<12?PZ.grab:mixP(PZ.grab,PZ.throw,ease((f.throwing.t-12)/8));
  if(f.crumple>0&&f.crK==='back'){const L=f.crL||28,k=1-f.crumple/L;
    if(k<.5){const p=mixP(PZ.hitHigh,PZ.stagB,ease(k/.5));p.aFu+=.25*Math.sin(k*9);p.aNu+=.25*Math.sin(k*9+1.3);return p;}   // pierde el balance, brazos al aire
    const u=(k-.5)/.5,p=mixP(PZ.stagB,PZ.downR,ease(u)),b=Math.sin(Math.PI*u);p.lFt+=.35*b;p.lFs-=.7*b;p.lNt+=.2*b;p.lNs-=.5*b;p.aFu+=.5*b;p.aNu+=.45*b;p.hd+=.2*b;return p;}   // rodillas que ceden y brazos que se sueltan al caer                                                                     // se va de espaldas al piso
  if(f.crumple>0)return mixP(PZ.hitMid,PZ.crumple,ease((50-f.crumple)/14));
  if(f.juggle)return PZ.juggle;
  if(f.dizzy>0){const p={...PZ.dizzy};p.rz=Math.sin(frame*.1)*.08;p.sp+=Math.sin(frame*.07)*.08;return p;}
  if(f.hitstun>0){const P=f.hitLv==='high'?PZ.hitHigh:f.hitLv==='low'?PZ.hitLow:PZ.hitMid;const k=Math.min(1,f.hitstun/6);return mixP(f.crouch&&f.ground?PZ.crouch:G,P,k);}
  if(f.dodge&&f.dodge.roll){const t=f.dodge.t,u=Math.min(1,t/19),P=mixP(G,PZ.tuck,t<4?t/4:t>19?1-(t-19)/5:1);P.rz=t<=19?-Math.PI*2*u*f.dodge.dir:0;P.by=(P.by||0)-14*Math.sin(Math.PI*u);return P;}
  if(f.dodge){const t=f.dodge.t,len=f.dodge.len,b=mixP(G,PZ.dodge,t<6?ease(t/6):t>len-6?ease((len-t)/6):1);
    if(f.dodge.dir!==0||t<11)return b;const g=(t-13+40)%5,J=relP(f,(Math.floor((t-11)/5)%2)?PZ.cross:PZ.jab);   // golpes fantasma: amagos rápidos desde abajo
    return mixP(b,J,g<2?.62:g<3?.35:.12);}
  if(f.blockstun>0||(f.blocking&&!f.move&&Math.abs(f.vx)<1))return f.crouch?PZ.cblock:blockOf(f);
  if(f.move){f.seqBy=0;const P=styleMove(f,movePose(f,f.move),f.move.crouch?PZ.crouch:guardOf(f));if(f.seqBy)P.by=(P.by||0)+f.seqBy;return P;}
  if(f.jsq>0)return mixP(G,PZ.crouch,.45);
  if(f.landLag>0)return mixP(G,PZ.crouch,.5);
  if(!f.ground){const D=f.def,u=Math.max(0,Math.min(1,(f.vy-D.jump)/(-2*D.jump)));let p=u<.45?mixP(PZ.jumpUp,PZ.jumpTop,u/.45):mixP(PZ.jumpTop,PZ.jumpFall,(u-.45)/.55);
    if(f.jt==='hop')p=mixP(p,PZ.jumpTop,.45);                                                     // salto corto: bolita compacta
    else if(f.jt==='hhop'||f.jt==='hyper'){p={...p};const k=f.jumpDir?1:.3;p.sp-=.42*k;p.hd+=.2*k;p.lFt+=.2;p.lNt-=.45*k;p.lNs-=.35;p.aFu+=.25;p.aNu-=.35*k;p.aNf-=.4*k;}  // súper salto: se tira de frente
    return p;}
  if(f.crouch)return PZ.crouch;
  if(f.dash&&f.dash.stop){const k=Math.min(1,f.dash.stop/3);return mixP(G,pz({sp:.18,hd:.1,lFt:.85,lFs:-.35,lNt:-.55,lNs:-.6,ftF:-.6,aFu:1.2,aFf:1.6,aNu:.4,aNf:1.9,rz:-.06}),1-.3*Math.max(0,f.dash.stop-4)/2*k);}   // derrape
  if(f.dash&&f.dash.run&&f.dash.t>3){const d=f.dash,ph=(d.t-3)*.44,s=Math.sin(ph),c=Math.cos(ph),st=STY[f.def.sty||f.def.look]||STY.dummy,k=f.def.look==='angel'?1.15:BODY(f).w>1.2?.82:1;   // sprint: zancada, braceo y fase de vuelo
    if(st.sashay){const s2=Math.sin(ph*1.5),c2=Math.cos(ph*1.5),fl=Math.sin(ph*3);   // carrerita de pasarela: pasitos cortos, cadera de lado a lado, muñecas flojas aleteando
      return{...G,sp:.02,hd:-.12+.05*fl,sy:-.32*s2,hy:.45*s2,rz:0,lFt:.25+.55*s2,lFs:-.35-1.0*Math.max(0,c2),lNt:.25-.55*s2,lNs:-.35-1.0*Math.max(0,-c2),ftF:.7,ftN:.7,by:2.2*Math.abs(s2),
        aFu:.22+.12*s2,aFf:2.35,aFx:.75,aNu:.22-.12*s2,aNf:2.35,aNx:.75,wrF:1.2+.55*fl,wrN:1.2-.55*fl};}
    const p={...G,sp:-.6*k,hd:.34,sy:G.sy*.4+.16*s,hy:.1*s,rz:0,
      lFt:.32+.95*k*s,lFs:-.22-1.65*k*Math.max(0,c),lNt:.32-.95*k*s,lNs:-.22-1.65*k*Math.max(0,-c),ftF:.5*s,ftN:-.5*s,by:4.5*k*Math.abs(s)};
    if(st.pockets){p.aFu=G.aFu+.1*s;p.aNu=G.aNu-.1*s;}else{p.aFu=.55-.85*s;p.aNu=.55+.85*s;p.aFf=1.75;p.aNf=1.75;p.aFx=.1;p.aNx=.1;p.wrF=p.wrN=0;}
    return p;}
  if(f.dash){const d=f.dash,ph=d.t/2.2,R=d.run&&d.t>4;const p=pz({sp:d.dir>0?(R?-.62:-.48):.05,hd:d.dir>0?(R?.34:.25):0});
    const s=Math.sin(ph);p.lFt=.3+.9*s;p.lNt=-.3-.9*s;p.lFs=-.4-.9*Math.max(0,-s);p.lNs=-.4-.9*Math.max(0,s);
    if(d.dir>0){p.aFu=.6-.7*s;p.aFf=2.1;p.aNu=.6+.7*s;p.aNf=2.1;}else Object.assign(p,{aFu:1.05,aFf:2.6,aNu:.98,aNf:2.66});return p;}
  if(f.walking&&f.ground)return walkPose(f);
  if(f.lose>0)return losePose(f);
  if(f.victory>0)return winPose(f);
  const S=STYLE[f.def.sty||f.def.look];
  if(S){const w=S.weave,t=frame*w.spd+(f===P1?0:2),p={...G};p.sy+=w.sy*Math.sin(t);p.sp+=-w.sp*.5+w.sp*.5*Math.cos(2*t);p.hd+=.08*Math.cos(2*t);
    p.aFu+=.04*Math.sin(t);p.aNu-=.04*Math.sin(t);if(S.nervous){p.hd+=.06*Math.sin(frame*.7)+.15*Math.sin(frame*.023);p.aNf+=.06*Math.sin(frame*1.3);p.sy+=.1*Math.sin(frame*.031);return p;}p.lFs-=.06*(1-Math.cos(2*t));p.lNs-=.06*(1-Math.cos(2*t));return p;}
  const b=(Math.sin(frame*.09)+1)/2;return mixP(G,PZ.guard2,b);
}
const JL={aFu:[-1.1,3.15],aNu:[-1.1,3.15],aFf:[.02,2.95],aNf:[.02,2.95],aFx:[-1.6,1.6],aNx:[-1.6,1.6],lFt:[-1.2,2.5],lNt:[-1.2,2.5],lFs:[-2.65,-.02],lNs:[-2.65,-.02],sp:[-1.15,.75],hd:[-.75,.75],ftF:[-1.8,1.2],ftN:[-1.8,1.2],pvF:[-1.3,1.4],pvN:[-1.3,1.4],shF:[0,1],shN:[0,1]};
const ELBOW_OUT=.45;
let WR_FIST=1.57,WR_OPEN=0,PRON=1.3;   // giro de muñeca: puño con los dedos hacia la cara · mano abierta con la palma hacia el rival
function guardK(u,f){return Math.max(0,Math.min(1,(f-1.3)/.6))*Math.max(0,Math.min(1,(u+.2)/.5))*Math.max(0,Math.min(1,(2.6-u)/.5));}   // los codos se abren un poco hacia afuera al levantar los brazos
function r3Apply(M,p){p={...p};for(const k in JL)if(p[k]!=null)p[k]=Math.max(JL[k][0],Math.min(JL[k][1],p[k]));   // límites del cuerpo humano
  const H=M.hips,A=M.arm,Lg=M.leg;
  H.rotation.set(p.hx||0,p.hy,p.rz);H.position.z=p.hz||0;M.spine.rotation.set(-(p.hx||0)*1.15,p.sy-p.hy,p.sp);   // hombros que se ladean al revés de la cadera
  {const b=p.br||0,sx=1+.034*b,sy=1+.012*b,sz=1+.02*b;M.spine.scale.set(sx,sy,sz);M.neck.scale.set(1/sx,1/sy,1/sz);   // respiración: el pecho se llena y los hombros suben
    for(const s of['f','n']){const U=A[s].up;if(U.userData.y0==null){U.userData.y0=U.position.y;U.userData.x0=U.position.x;U.userData.z0=U.position.z;}U.scale.set(1/sx,1/sy,1/sz);U.position.y=U.userData.y0+.75*b;}}{const st=(p.stab||0)*(1-Math.min(1,Math.max(0,(Math.abs(p.rz||0)-.6)/.5)));if(st>.001){const tl=(p.rz||0)+p.sp+p.hd;p.hd=Math.max(-.85,Math.min(.85,p.hd+Math.max(-.4,Math.min(.4,.4*(-.1-tl)))*st));}}   // el cuello nivela la mirada: compensa parte de la inclinación del tronco para seguir viendo al rival
  M.neck.rotation.set(0,0,p.hd*.4);M.head.rotation.set(0,-p.sy*.35+(p.hw||0),p.hd*.6);
  // hombro: primero abre/cierra el brazo hacia el lado y luego lo sube; así el codo apunta abajo/afuera y no se tuerce hacia adentro
  A.f.up.rotation.order='ZYX';A.n.up.rotation.order='ZYX';const EO=ELBOW_OUT*Math.min(1,Math.max(0,p.aFu)/.6),EN=ELBOW_OUT*Math.min(1,Math.max(0,p.aNu)/.6);
  A.f.up.rotation.set(-(p.aFx-EO),0,p.aFu);A.f.fo.rotation.set(0,0,p.aFf);
  A.n.up.rotation.set(p.aNx-EN,0,p.aNu);A.n.fo.rotation.set(0,0,p.aNf);
  // ritmo escápulo-humeral: el hombro sube al levantar el brazo, se adelanta al estirarlo al frente y se retrae al llevarlo atrás (la clavícula y la escápula acompañan al húmero)
  const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},PR={};
  for(const [S,u,fl] of [[A.f,p.aFu,p.aFf],[A.n,p.aNu,p.aNf]]){const U=S.up,d=R3.sv||(R3.sv=new R3.T.Vector3());d.set(0,-1,0).applyEuler(U.rotation);
    const el=Math.acos(Math.max(-1,Math.min(1,-d.y))),ext=1-ss(.45,1.5,fl),ud=U.userData;
    U.position.y+=2.3*ss(1.25,2.9,el);U.position.x=(ud.x0||0)+1.1*Math.max(0,d.x)*ext*ss(.7,1.4,el)-.9*Math.max(0,-d.x);U.position.z=(ud.z0||0)*(1-.05*ss(1.6,2.9,el));
    PR[S===A.f?'f':'n']=ext*ss(1.05,1.5,el)*(1-ss(2.2,2.7,el));
    U.position.y+=1.9*((S===A.f?p.shF:p.shN)||0);}   // hombro arriba (trapecio) para cubrir la barbilla en el jab y el recto   // cuánto prona el antebrazo (golpe recto)
  {const gF=(p.wrF||0)+WR_FIST*guardK(p.aFu,p.aFf)+PRON*PR.f,gN=(p.wrN||0)+WR_FIST*guardK(p.aNu,p.aNf)+PRON*PR.n,op=!!p.opn;   // en guardia los nudillos miran al frente y los dedos hacia la cara
    for(const [S,g] of [[A.f,gF],[A.n,gN]]){S.hand.rotation.y=op&&S.handO?0:g;if(S.handO){S.handO.visible=op;S.hand.visible=!op;S.handO.rotation.set(0,WR_OPEN,0);}else S.hand.visible=true;}}
  {const hx=p.hx||0,sub=(a,t)=>Math.max(-.38,Math.min(.38,-a))*(1-ss(.9,1.6,Math.abs(t)));   // tobillo (subastragalina): la planta queda plana al abrir la pierna o ladear la cadera, con el rango real de inversión/eversión
  Lg.f.ft.rotation.order='ZYX';Lg.n.ft.rotation.order='ZYX';
  Lg.f.th.rotation.set(p.lFx||0,.42*(p.pvF||0),p.lFt);Lg.f.sh.rotation.set(0,0,p.lFs);Lg.f.ft.rotation.set(sub(hx+(p.lFx||0),p.lFt),.58*(p.pvF||0),-(p.lFt+p.lFs)+(p.ftF||0)*.35);
  Lg.n.th.rotation.set(-(p.lNx||0),.42*(p.pvN||0),p.lNt);Lg.n.sh.rotation.set(0,0,p.lNs);Lg.n.ft.rotation.set(sub(hx-(p.lNx||0),p.lNt),.58*(p.pvN||0),-(p.lNt+p.lNs)+(p.ftN||0)*.35);
  if(Lg.f.hem)r3HemUpd(Lg.f.hem);if(Lg.n.hem)r3HemUpd(Lg.n.hem);}
  // apoyar el punto más bajo en el piso
  M.root.position.set(0,0,0);M.root.updateMatrixWorld(true);let minY=1e9;const v=new R3.T.Vector3();
  for(const q of M.probes){q.getWorldPosition(v);if(v.y<minY)minY=v.y;}
  M.root.position.y=-minY+(p.by||0);
}
// ojos: parpadeo natural + reacción (apretar al recibir golpe, entrecerrar mareado, cerrar en el suelo, esfuerzo al cargar)
function r3Eyes(f,M){
  if(f.blinkAt==null)f.blinkAt=frame+60+Math.floor(Math.random()*180);
  let c=0;const bt=frame-f.blinkAt;
  if(bt>=0&&bt<8)c=bt<3?bt/3:1-(bt-3)/5;else if(bt>=8){f.blinkAt=frame+120+Math.floor(Math.random()*180);if(Math.random()<.18)f.blinkAt=frame+12;}  // a veces parpadeo doble
  if(f.down>0)c=Math.max(c,.92);
  else if(f.hitstun>0||f.crumple>0||f.thrown)c=Math.max(c,f.lastHit<10?.95:.7);
  else if(f.dizzy>0)c=Math.max(c,.55+.25*Math.sin(frame*.06));
  else if(f.move&&f.move.str==='H'&&f.mf<(f.move.startup||0))c=Math.max(c,.3);
  M.lidC+=(c-M.lidC)*(c>M.lidC?.7:.35);
  const v=Math.max(.001,M.lidC);for(const g of M.lids){g.scale.y=v;g.visible=v>.03;}
}
// gestos: boca (o = apertura 0..1) y cejas (b: + = fruncidas/enojo, - = dolor/miedo) según lo que vive el peleador
function r3Face(f,M){
  const lk=f.def.look,m=f.move,boxer=lk==='fel'||lk==='murillo'||lk==='angel'||lk==='emmanuel';let o=0,b=lk==='murillo'?.5:lk==='fel'?.35:lk==='inge'?-.45:0;
  if(f.down>0){o=f.koed?.6:.35;b=-.6;}
  else if(f.hitstun>0||f.crumple>0||f.thrown){o=f.lastHit<9?1:.55;b=-1;}
  else if(f.dizzy>0){o=.45+.15*Math.sin(frame*.09);b=-.75;}
  else if(f.victory>0){o=.75+.15*Math.sin(frame*.3);b=.4;}
  else if(m){const s=m.startup||0,t=f.mf,heavy=(m.str||STR[m.id])==='H';
    if(m.taunt&&t<m.taunt){o=lk==='inge'?.25+.3*Math.abs(Math.sin(t*.55)):lk==='emmanuel'?.55:.2;b=lk==='inge'?-.6:.6;}
    else if(lk==='inge'){o=.75;b=-1;}                                        // manotea gritando de miedo
    else if(lk==='benja'){o=t<s?0:.3;b=.3;}
    else if(t<s){o=0;b=heavy?1:.7;}                                          // aprieta los dientes al cargar
    else if(t<=s+(m.active||0)+4){o=heavy?.55:boxer?.3:.2;b=.9;}             // exhala al soltar el golpe
    else{o=.1;b=.5;}}
  else if(f.blockstun>0||f.blocking){o=0;b=lk==='inge'||lk==='benja'?-.8:.85;}
  else if(f.st<35){o=.22+.18*Math.sin(frame*.21);b=-.3;}                     // jadea cansado
  M.mC+=(o-M.mC)*(o>M.mC?.55:.25);M.bC+=(b-M.bC)*.3;
  const mo=M.mouth;if(mo){const v=M.mC,h=Math.max(.05,v*mo.h);mo.g.visible=v>.06;
    mo.cav.scale.y=h;mo.cav.position.y=-h/2;mo.tongue.position.y=-h+.35;mo.tongue.visible=v>.4;mo.teeth.visible=v>.15;mo.lo.position.y=-h-.3;}
  for(const B of M.brows){const sg=B.z>0?1:-1,k=M.bC;B.m.rotation.x=B.rx-sg*.28*k;B.m.position.y=B.y+(k>0?-.55*k:-.7*k);}
}
// respiración por persona: rt = ritmo (rad/cuadro), am = hondura, sg = suspiro ocasional, nv = nervioso (irregular)
