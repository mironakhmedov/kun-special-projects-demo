// Общая 3D-модель трансформатора для демо (схематичная)
function chtzMaterials(T){return{
 steel:new T.MeshStandardMaterial({color:0xc4cad6,metalness:.55,roughness:.42}),
 dark:new T.MeshStandardMaterial({color:0x8d95a5,metalness:.6,roughness:.5}),
 core:new T.MeshStandardMaterial({color:0x8791ab,metalness:.55,roughness:.4}),
 copper:new T.MeshStandardMaterial({color:0xd0803c,metalness:.85,roughness:.28}),
 porc:new T.MeshStandardMaterial({color:0x8a4a2a,metalness:.1,roughness:.35}),
 white:new T.MeshStandardMaterial({color:0xe4e8ef,metalness:.3,roughness:.4})}}
function chtzLabel(T){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.fillStyle='#0032A0';x.fillRect(0,0,256,128);x.fillStyle='#fff';x.font='800 78px Inter,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('ЧТЗ',128,68);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.Mesh(new T.PlaneGeometry(.9,.45),new T.MeshBasicMaterial({map:t}))}
function buildTransformer(T){const M=chtzMaterials(T),g=new T.Group(),P={};
 const box=(w,h,d,m,x,y,z,p)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const cyl=(r1,r2,h,m,x,y,z,p,seg=28)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg),m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
 // core
 P.core=new T.Group();[-1.2,0,1.2].forEach(x=>box(.42,2.1,.42,M.core,x,1.55,0,P.core));box(3.1,.36,.42,M.core,0,2.75,0,P.core);box(3.1,.36,.42,M.core,0,.38,0,P.core);
 // coils
 P.coil=new T.Group();[-1.2,0,1.2].forEach(x=>{cyl(.5,.5,1.75,M.copper,x,1.55,0,P.coil,40);for(let i=0;i<12;i++){const t=new T.Mesh(new T.TorusGeometry(.5,.035,8,40),M.copper);t.rotation.x=Math.PI/2;t.position.set(x,.76+i*.145,0);P.coil.add(t)}});
 // tank
 P.tank=new T.Group();const tm=M.steel.clone();tm.transparent=true;P.tankMat=tm;
 box(4.1,3.0,2.0,tm,0,1.6,0,P.tank);const lm=M.dark.clone();lm.transparent=true;P.lidMat=lm;box(4.3,.12,2.2,lm,0,3.16,0,P.tank);box(4.3,.14,2.2,lm,0,.07,0,P.tank);
 for(let i=0;i<7;i++){box(.06,2.9,.06,lm,-1.8+i*.6,1.6,1.02,P.tank)}
 const lb=chtzLabel(T);lb.position.set(0,1.7,1.06);P.tank.add(lb);P.label=lb;
 // radiators
 P.rad=new T.Group();[-1,1].forEach(s=>{for(let i=0;i<7;i++)box(.07,2.3,1.7,M.steel,s*(2.25+i*.15),1.65,0,P.rad);cyl(.07,.07,1.15,M.dark,s*2.62,2.7,0,P.rad).rotation.z=Math.PI/2;cyl(.07,.07,1.15,M.dark,s*2.62,.6,0,P.rad).rotation.z=Math.PI/2});
 // bushings + conservator
 P.bush=new T.Group();[-1.2,0,1.2].forEach(x=>{cyl(.08,.1,1.4,M.porc,x,3.9,.35,P.bush);for(let i=0;i<8;i++)cyl(.2,.24,.06,M.porc,x,3.4+i*.14,.35,P.bush);const s=new T.Mesh(new T.SphereGeometry(.11,16,12),M.white);s.position.set(x,4.66,.35);P.bush.add(s)});
 const cons=cyl(.4,.4,2.6,M.white,.4,4.15,-.55,P.bush,32);cons.rotation.z=Math.PI/2;[-.9,1.7].forEach(x=>{const e=new T.Mesh(new T.SphereGeometry(.4,24,16),M.white);e.position.set(x,4.15,-.55);P.bush.add(e)});cyl(.06,.06,1,M.dark,-.4,3.65,-.55,P.bush);cyl(.06,.06,1,M.dark,1.2,3.65,-.55,P.bush);
 ['core','coil','tank','rad','bush'].forEach(k=>g.add(P[k]));return{group:g,parts:P}}
function chtzScene(T,canvas,opt={}){const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;
 const s=new T.Scene(),c=new T.PerspectiveCamera(opt.fov||35,1,.1,200);
 s.add(new T.HemisphereLight(0xcfdcff,0x1a2450,1.6));const d=new T.DirectionalLight(0xffffff,2.6);d.position.set(6,10,7);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-8,right:8,top:8,bottom:-8});s.add(d);
 const rim=new T.PointLight(0x3d6bff,60,30);rim.position.set(-6,4,-5);s.add(rim);
 function size(){const w=canvas.clientWidth,h=canvas.clientHeight;r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()}addEventListener('resize',size);size();return{renderer:r,scene:s,camera:c,size,key:d}}
