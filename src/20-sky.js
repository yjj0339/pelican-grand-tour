const STARS=[];{const r=rng(77);for(let i=0;i<380;i++){const q=r();STARS.push({x:r(),y:Math.pow(r(),1.25),s:q*q*2.0+0.45,p:r()*TAU,f:0.7+r()*2.6,c:r()<0.16?[255,208,180]:(r()<0.34?[190,214,255]:[255,255,255])});}}
let shoot=null,shootT=4;
const moonSprite=document.createElement('canvas');moonSprite.width=moonSprite.height=256;
{const c=moonSprite.getContext('2d');c.translate(128,128);const R=96;
c.fillStyle='#f6f2e2';c.beginPath();c.arc(0,0,R,0,TAU);c.fill();
c.save();c.beginPath();c.arc(0,0,R,0,TAU);c.clip();
c.fillStyle='rgba(196,190,172,0.5)';for(const k of [[-30,-24,20],[24,16,26],[-10,40,14],[40,-34,12],[-46,20,11],[8,-52,9]]){c.beginPath();c.arc(k[0],k[1],k[2],0,TAU);c.fill();}
const g=c.createRadialGradient(-20,-24,10,0,0,R);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(110,116,150,0.38)');c.fillStyle=g;c.fillRect(-R,-R,2*R,2*R);
c.globalCompositeOperation='destination-out';c.beginPath();c.arc(48,-22,92,0,TAU);c.fill();
c.restore();}
function sunPos(){const d=(G.clock.h-6)/12;return{d:d,x:view.W*(0.05+0.9*d),y:horizonY()-Math.sin(d*PI)*view.H*0.52,alt:Math.sin(d*PI)};}
function moonPos(){const m=((G.clock.h+6)%24)/12;return{m:m,x:view.W*(0.14+0.72*m),y:horizonY()-Math.sin(m*PI)*view.H*0.46,alt:Math.sin(m*PI)};}
function drawSky(ctx){
  const W=view.W,H=view.H,hz=horizonY();
  const g=ctx.createLinearGradient(0,0,0,hz);
  g.addColorStop(0,css(P.t));g.addColorStop(0.58,css(P.m));g.addColorStop(1,css(P.b));
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  if(P.oc>0.02){const c=mixc(grayOf(P.m),grayOf(P.b),0.5);const g2=ctx.createLinearGradient(0,0,0,hz);g2.addColorStop(0,css(c,P.oc*0.62));g2.addColorStop(1,css(mixc(c,[255,255,255],0.18*0),P.oc*0.5));ctx.fillStyle=g2;ctx.fillRect(0,0,W,hz+2);}
}
function drawStars(ctx,t){
  if(P.n<0.03)return;const W=view.W,hz=horizonY(),z=pxPerUnit();
  ctx.save();
  if(P.n>0.4&&P.oc<0.3){ctx.save();ctx.translate(W*0.46,hz*0.34);ctx.rotate(-0.52);const g=ctx.createLinearGradient(0,-80*z,0,80*z);g.addColorStop(0,'rgba(180,196,255,0)');g.addColorStop(0.5,'rgba(190,204,255,'+(0.13*P.n*(1-P.oc))+')');g.addColorStop(1,'rgba(180,196,255,0)');ctx.fillStyle=g;ctx.fillRect(-W,-80*z,W*2,160*z);ctx.restore();}
  for(const s of STARS){
    const tw=0.5+0.5*Math.sin(t*s.f+s.p);const a=P.n*(0.35+0.65*tw)*(1-s.y*0.6);if(a<0.03)continue;
    let x=(s.x*W-view.camX*0.0016*z)%W;if(x<0)x+=W;const y=s.y*hz*0.98;
    ctx.fillStyle=css(s.c,a);ctx.beginPath();ctx.arc(x,y,s.s*z*0.8,0,TAU);ctx.fill();
    if(s.s>1.7){ctx.fillStyle=css(s.c,a*0.32);ctx.fillRect(x-s.s*z*2.6,y-0.4,s.s*z*5.2,0.8);ctx.fillRect(x-0.4,y-s.s*z*2.6,0.8,s.s*z*5.2);}
  }
  ctx.restore();
}
function updShoot(dt){
  shootT-=dt;
  if(shootT<=0&&P.n>0.5&&P.oc<0.2){shootT=4+Math.random()*9;const hz=horizonY();shoot={x:view.W*(0.2+Math.random()*0.7),y:hz*(0.06+Math.random()*0.32),vx:-430-Math.random()*260,vy:170+Math.random()*140,life:0.85};}
  if(shoot){shoot.x+=shoot.vx*dt;shoot.y+=shoot.vy*dt;shoot.life-=dt;if(shoot.life<=0)shoot=null;}
}
function drawShoot(ctx){
  if(!shoot)return;const a=clamp(shoot.life/0.85,0,1),L=0.17;
  const g=ctx.createLinearGradient(shoot.x,shoot.y,shoot.x-shoot.vx*L,shoot.y-shoot.vy*L);
  g.addColorStop(0,'rgba(255,255,255,'+(0.95*a)+')');g.addColorStop(1,'rgba(180,200,255,0)');
  ctx.strokeStyle=g;ctx.lineWidth=1.9*view.S;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(shoot.x,shoot.y);ctx.lineTo(shoot.x-shoot.vx*L,shoot.y-shoot.vy*L);ctx.stroke();
}
function drawMoon(ctx){
  const m=moonPos();if(m.m<=0.02||m.m>=0.98)return;const z=pxPerUnit();const a=(1-P.oc*0.85)*sstep(0.02,0.12,m.m)*sstep(0.98,0.88,m.m);if(a<0.02)return;
  const R=22*z;ctx.save();ctx.globalAlpha=a;
  const g=ctx.createRadialGradient(m.x,m.y,0,m.x,m.y,R*7);g.addColorStop(0,'rgba(200,215,255,0.30)');g.addColorStop(0.3,'rgba(170,190,255,0.09)');g.addColorStop(1,'rgba(170,190,255,0)');
  ctx.fillStyle=g;ctx.fillRect(m.x-R*7,m.y-R*7,R*14,R*14);
  const d=R*2.67;ctx.drawImage(moonSprite,m.x-d/2,m.y-d/2,d,d);
  ctx.restore();
}
function drawSun(ctx,t){
  const s=sunPos();if(s.d<-0.12||s.d>1.12)return;const z=pxPerUnit();const vis=1-P.oc*0.92;if(vis<0.03)return;
  const R=30*z;ctx.save();
  if(s.alt<0.45&&s.alt>-0.13&&vis>0.3){ctx.globalCompositeOperation='lighter';const k=clamp(1-s.alt/0.5,0,1)*vis*0.085;const n=14;
    for(let i=0;i<n;i++){const a=i*TAU/n+t*0.02+hash(i)*0.3,w=0.045+hash(i+9)*0.07,L=R*(11+hash(i+3)*9);const gr=ctx.createRadialGradient(s.x,s.y,R,s.x,s.y,L);gr.addColorStop(0,css(P.sun,k));gr.addColorStop(1,css(P.sun,0));ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(s.x+Math.cos(a-w)*L,s.y+Math.sin(a-w)*L);ctx.lineTo(s.x+Math.cos(a+w)*L,s.y+Math.sin(a+w)*L);ctx.closePath();ctx.fill();}
    ctx.globalCompositeOperation='source-over';}
  ctx.globalCompositeOperation='lighter';
  const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,R*13);g.addColorStop(0,css(P.sun,0.5*vis));g.addColorStop(0.1,css(P.sun,0.28*vis));g.addColorStop(0.4,css(P.sun,0.09*vis));g.addColorStop(1,css(P.sun,0));
  ctx.fillStyle=g;ctx.fillRect(s.x-R*13,s.y-R*13,R*26,R*26);
  ctx.globalCompositeOperation='source-over';
  const g2=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,R*1.15);g2.addColorStop(0,css(mixc(P.sun,[255,255,255],0.8),vis));g2.addColorStop(0.7,css(P.sun,vis));g2.addColorStop(1,css(P.sun,0));
  ctx.fillStyle=g2;ctx.beginPath();ctx.arc(s.x,s.y,R*1.15,0,TAU);ctx.fill();
  ctx.restore();
}
const CLOUDS=[
{id:1,p:0.012,cell:430,dens:0.32,h0:215,hr:150,sc:1.55,wind:4,alpha:0.95},
{id:2,p:0.028,cell:520,dens:0.44,h0:140,hr:130,sc:1.1,wind:8,alpha:0.95},
{id:3,p:0.058,cell:600,dens:0.5,h0:55,hr:95,sc:0.72,wind:13,alpha:0.9}
];
function drawCloud(ctx,cx,cy,sc,seed,alpha,sunX){
  const r=rng(seed);const n=6+Math.floor(r()*4);const puffs=[];
  for(let i=0;i<n;i++){const u=(i+0.5)/n;const hgt=1-Math.abs(u*2-1);const px=(u*2-1)*64*sc+(r()-0.5)*9*sc;const py=-hgt*20*sc*(0.55+r()*0.7);const pr=(19+r()*13)*(0.5+hgt*0.62)*sc;puffs.push([px,py,pr]);}
  puffs.sort((a,b)=>b[1]-a[1]);
  const lit=mixc(P.cl,[255,255,255],0.12),sh=mixc(P.cl,P.cd,0.72);
  const dir=clamp((sunX-cx)/(view.W*0.6),-1,1);
  ctx.save();ctx.beginPath();ctx.rect(cx-150*sc,cy-170*sc,300*sc,178*sc);ctx.clip();ctx.globalAlpha=alpha;
  ctx.fillStyle=css(sh,0.5);ctx.beginPath();for(const p of puffs){ctx.moveTo(cx+p[0]+p[2]*0.8,cy+p[1]);ctx.arc(cx+p[0],cy+p[1],p[2]*0.8,0,TAU);}ctx.fill();
  for(const p of puffs){const x=cx+p[0],y=cy+p[1],pr=p[2];const g=ctx.createRadialGradient(x+dir*pr*0.28,y-pr*0.38,pr*0.12,x,y,pr);g.addColorStop(0,css(lit,1));g.addColorStop(0.55,css(mixc(lit,sh,0.3),0.95));g.addColorStop(1,css(sh,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,pr,0,TAU);ctx.fill();}
  ctx.restore();
}
function drawClouds(ctx,t,li){
  const L=CLOUDS[li];const z=pxPerUnit();const off=view.camX*L.p+t*L.wind*G.wind;
  const i0=Math.floor((off-view.W/2/z)/L.cell)-1,i1=Math.floor((off+view.W/2/z)/L.cell)+1;
  const s=sunPos();const sunX=s.d>-0.1&&s.d<1.1?s.x:(moonPos().x);
  for(let i=i0;i<=i1;i++){
    if(hash2(i,L.id)<L.dens)continue;const r=rng(i*31+L.id*977);
    const lx=i*L.cell+r()*L.cell*0.8;const sc=(0.62+r()*0.8)*L.sc*z;const ly=-150-(L.h0+r()*L.hr);
    drawCloud(ctx,sx(lx,L.p),sy(ly,L.p),sc,i*13+L.id*7,L.alpha,sunX);
  }
}
function drawBalloons(ctx,t){
  const p=0.018,cell=1500,z=pxPerUnit();const off=view.camX*p+t*3;
  const i0=Math.floor((off-view.W/2/z)/cell)-1,i1=Math.floor((off+view.W/2/z)/cell)+1;
  const pals=[['#e5484d','#fff3d6'],['#f2a33a','#fff3d6'],['#3d7bd9','#ffe9a8'],['#7c5cd6','#ffd6e8']];
  for(let i=i0;i<=i1;i++){
    if(hash2(i,5)<0.42)continue;const r=rng(i*77+5);const lx=i*cell+r()*cell*0.8;const ly=-150-200-r()*170+Math.sin(t*0.25+i)*6;const sc=(0.7+r()*0.6)*26*z;
    const x=sx(lx,p),y=sy(ly,p);const pal=pals[Math.floor(r()*4)];
    ctx.save();ctx.translate(x,y);
    ctx.strokeStyle=C('#6b5a4a',0,0.7);ctx.lineWidth=0.6*sc/26;ctx.beginPath();ctx.moveTo(-sc*0.16,sc*1.3);ctx.lineTo(-sc*0.12,sc*1.55);ctx.moveTo(sc*0.16,sc*1.3);ctx.lineTo(sc*0.12,sc*1.55);ctx.stroke();
    ctx.fillStyle=C('#8a5a3c');ctx.fillRect(-sc*0.15,sc*1.55,sc*0.3,sc*0.2);
    ctx.beginPath();ctx.moveTo(0,sc*1.3);ctx.bezierCurveTo(-sc*0.35,sc*0.9,-sc,sc*0.45,-sc,0);ctx.bezierCurveTo(-sc,-sc*0.75,-sc*0.45,-sc*1.05,0,-sc*1.05);ctx.bezierCurveTo(sc*0.45,-sc*1.05,sc,-sc*0.75,sc,0);ctx.bezierCurveTo(sc,sc*0.45,sc*0.35,sc*0.9,0,sc*1.3);ctx.closePath();
    ctx.fillStyle=C(pal[0],0,0.96);ctx.fill();
    ctx.save();ctx.clip();ctx.fillStyle=C(pal[1],0,0.96);ctx.beginPath();ctx.ellipse(0,-sc*0.1,sc*0.38,sc*1.3,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(-sc*0.76,-sc*0.12,sc*0.14,sc*0.95,0,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(sc*0.76,-sc*0.12,sc*0.14,sc*0.95,0,0,TAU);ctx.fill();
    const g=ctx.createLinearGradient(-sc,0,sc,0);g.addColorStop(0,'rgba(0,0,0,0.22)');g.addColorStop(0.45,'rgba(0,0,0,0)');g.addColorStop(0.8,'rgba(255,255,255,0.18)');g.addColorStop(1,'rgba(0,0,0,0.1)');ctx.fillStyle=g;ctx.fillRect(-sc,-sc*1.1,sc*2,sc*2.5);ctx.restore();
    if(P.n>0.3){ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(0,sc*1.2,0,0,sc*1.2,sc*0.5);g.addColorStop(0,css([255,170,80],0.7*P.n));g.addColorStop(1,css([255,170,80],0));ctx.fillStyle=g;ctx.fillRect(-sc*0.5,sc*0.7,sc,sc);ctx.globalCompositeOperation='source-over';}
    ctx.restore();
  }
}
