const PC={white:'#fbf8f1',shade:'#d8d2c5',leg:'#f28c28',legD:'#c96f1c'};
function drawLeg(ctx,far){
  const a=B.crank+(far?PI:0),px=Math.cos(a)*17,py=Math.sin(a)*17;
  const hip=bodyPt(-12+(far?4:0),-88);const ax=px-3,ay=py-5.5;
  const e=ik2(hip[0],hip[1],ax,ay,56,58,-1);const kx=e[0],ky=e[1];
  const col=C(PC.leg,far?-0.14:0);
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=C(far?'#e4dfd3':PC.white,far?-0.08:-0.02);ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(hip[0],hip[1]);ctx.lineTo(lerp(hip[0],kx,0.6),lerp(hip[1],ky,0.6));ctx.stroke();
  ctx.strokeStyle=col;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(lerp(hip[0],kx,0.48),lerp(hip[1],ky,0.48));ctx.lineTo(kx,ky);ctx.stroke();
  ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(kx,ky);ctx.lineTo(ax,ay);ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(kx,ky,4.6,0,TAU);ctx.fill();
  ctx.save();ctx.translate(px,py);ctx.rotate(Math.sin(a)*0.22+0.05);
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-9,-6);ctx.lineTo(1,-7.5);ctx.lineTo(15,-2.5);ctx.quadraticCurveTo(16,0,13.5,0.6);ctx.quadraticCurveTo(11,3.5,8.5,1.2);ctx.quadraticCurveTo(6,4.6,3.6,1.8);ctx.quadraticCurveTo(1,4.8,-1.5,2);ctx.lineTo(-9,1.5);ctx.closePath();ctx.fill();
  ctx.strokeStyle=C('#b85f14',0,0.55);ctx.lineWidth=0.8;ctx.beginPath();ctx.moveTo(1,-6);ctx.lineTo(13.5,0);ctx.moveTo(0,-4.5);ctx.lineTo(8.5,0.8);ctx.stroke();
  ctx.restore();
}
function drawBody(ctx){
  ctx.save();ctx.translate(0,R.bob);ctx.translate(R.hx,R.hy);ctx.rotate(R.bodyRot);ctx.translate(-R.hx,-R.hy);
  const fl=Math.sin(R.t*6)*0.04*R.speedN;
  for(let i=0;i<4;i++)feather(ctx,-48,-108+i*2.4,PI+0.32-i*0.17+fl,27-i*2.5,6.5,C(PC.white,-0.06),C('#3f3f47',0,0.85));
  ctx.beginPath();ctx.moveTo(-60,-104);ctx.bezierCurveTo(-58,-128,-44,-148,-18,-150);ctx.lineTo(4,-146);ctx.bezierCurveTo(24,-136,26,-110,12,-95);ctx.bezierCurveTo(-2,-82,-30,-78,-46,-86);ctx.bezierCurveTo(-54,-90,-59,-96,-60,-104);ctx.closePath();
  const g=ctx.createLinearGradient(-20,-150,-6,-80);g.addColorStop(0,C('#ffffff',0.03));g.addColorStop(0.5,C(PC.white));g.addColorStop(1,C(PC.shade,-0.05));ctx.fillStyle=g;ctx.fill();
  ctx.save();ctx.clip();
  const g2=ctx.createRadialGradient(8,-122,2,8,-122,30);g2.addColorStop(0,C('#ffffff',0.05,0.9));g2.addColorStop(1,C('#ffffff',0,0));ctx.fillStyle=g2;ctx.fillRect(-30,-160,70,80);
  ctx.strokeStyle=C('#b5ae9f',0,0.5);ctx.lineWidth=1;ctx.beginPath();
  for(let j=0;j<4;j++)for(let i=0;i<6;i++){const x=-44+i*9+(j%2)*4.5,y=-128+j*8.5;ctx.moveTo(x+4.3,y);ctx.arc(x+4,y,4.5,PI*0.95,PI*0.05,false);}
  ctx.stroke();ctx.restore();
  ctx.strokeStyle=C('#8f897e',0,0.42);ctx.lineWidth=1.1;ctx.stroke();
  ctx.restore();
}
function neckPts(){
  const nb=bodyPt(-1,-144),hr=R.headRot;
  const hx=nb[0]+26*Math.cos(hr)+44*Math.sin(hr)+R.headDx,hy=nb[1]+26*Math.sin(hr)-44*Math.cos(hr)+R.headDy;
  return{nb:nb,hx:hx,hy:hy,hr:hr};
}
function drawNeckHead(ctx){
  const N=neckPts(),nb=N.nb,hx=N.hx,hy=N.hy,hr=N.hr;
  const p0=nb,p3=[hx-5,hy+7],c1=[nb[0]+21,nb[1]-16],c2=[hx-19,hy+25];
  const L=[],Rr=[],C0=[];const n=16;
  for(let i=0;i<=n;i++){
    const t=i/n,u=1-t;
    const x=u*u*u*p0[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*p3[0],y=u*u*u*p0[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*p3[1];
    const dx=3*u*u*(c1[0]-p0[0])+6*u*t*(c2[0]-c1[0])+3*t*t*(p3[0]-c2[0]),dy=3*u*u*(c1[1]-p0[1])+6*u*t*(c2[1]-c1[1])+3*t*t*(p3[1]-c2[1]);
    const l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,w=lerp(13.5,9.2,t)+1.6*Math.sin(PI*t);
    L.push([x+nx*w,y+ny*w]);Rr.push([x-nx*w,y-ny*w]);C0.push([x,y,nx,ny,w]);
  }
  ctx.beginPath();ctx.moveTo(L[0][0],L[0][1]);for(let i=1;i<=n;i++)ctx.lineTo(L[i][0],L[i][1]);for(let i=n;i>=0;i--)ctx.lineTo(Rr[i][0],Rr[i][1]);ctx.closePath();
  const g=ctx.createLinearGradient(Rr[8][0],Rr[8][1],L[8][0],L[8][1]);g.addColorStop(0,C(PC.shade,-0.02));g.addColorStop(0.45,C(PC.white));g.addColorStop(1,C('#ffffff',0.03));ctx.fillStyle=g;ctx.fill();
  ctx.strokeStyle=C('#8f897e',0,0.3);ctx.lineWidth=1;ctx.stroke();
  if(R.gulp>=0){const gt=clamp(1-R.gulp,0,1),gi=gt*n,i0=Math.floor(gi),f=gi-i0,a=C0[i0],b=C0[Math.min(n,i0+1)];const gx=lerp(a[0],b[0],f),gy=lerp(a[1],b[1],f),gr=8.5*Math.sin(PI*clamp(R.gulp,0,1))+2;ctx.fillStyle=C(PC.white);ctx.beginPath();ctx.arc(gx,gy,gr,0,TAU);ctx.fill();ctx.strokeStyle=C('#b5ae9f',0,0.45);ctx.lineWidth=1;ctx.beginPath();ctx.arc(gx,gy,gr,0.3,PI-0.3);ctx.stroke();}
  const sc=C0[3];ctx.strokeStyle=C('#e5484d');ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(sc[0]-sc[2]*(sc[4]+1),sc[1]-sc[3]*(sc[4]+1));ctx.lineTo(sc[0]+sc[2]*(sc[4]+1),sc[1]+sc[3]*(sc[4]+1));ctx.stroke();
  ctx.strokeStyle=C('#c2353b');ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(sc[0]-sc[2]*(sc[4]-2),sc[1]-sc[3]*(sc[4]-2)+3);ctx.lineTo(sc[0]+sc[2]*(sc[4]-2),sc[1]+sc[3]*(sc[4]-2)+3);ctx.stroke();
  ctx.fillStyle=C('#c2353b');ctx.beginPath();ctx.arc(sc[0]-sc[2]*(sc[4]+2),sc[1]-sc[3]*(sc[4]+2),5.6,0,TAU);ctx.fill();
  ctx.save();ctx.translate(hx,hy);ctx.rotate(hr*0.6);
  for(let i=0;i<3;i++)feather(ctx,-11,-5,PI+0.5-i*0.3+Math.sin(R.t*7+i)*0.06*(0.4+R.speedN),13-i*1.5,3.6,C(PC.white,-0.03),null);
  const gh=ctx.createRadialGradient(-3,-6,2,0,0,17);gh.addColorStop(0,C('#ffffff',0.04));gh.addColorStop(1,C(PC.white,-0.04));ctx.fillStyle=gh;ctx.beginPath();ctx.ellipse(0,0,15.5,14.2,0,0,TAU);ctx.fill();ctx.strokeStyle=C('#8f897e',0,0.35);ctx.lineWidth=1;ctx.stroke();
  ctx.save();ctx.translate(0,-1);ctx.rotate(-0.1);
  ctx.beginPath();ctx.moveTo(-14.5,-6);ctx.bezierCurveTo(-14,-21,11,-23.5,15.5,-8.5);ctx.quadraticCurveTo(0,-11,-14.5,-6);ctx.closePath();ctx.fillStyle=C('#2c4f96');ctx.fill();
  ctx.save();ctx.clip();ctx.fillStyle=C('#ffffff',0,0.92);ctx.fillRect(-3.2,-26,6.4,24);ctx.fillStyle=C('#e5484d',0,0.9);ctx.fillRect(-14.6,-9.4,30,2.6);ctx.restore();
  ctx.fillStyle=C('#1e3a72');ctx.beginPath();ctx.moveTo(13,-9.5);ctx.bezierCurveTo(18,-14.5,25,-14,27.5,-10.5);ctx.bezierCurveTo(24,-8,18,-7,14.5,-6.5);ctx.closePath();ctx.fill();
  ctx.restore();
  ctx.fillStyle=C('#f8e2b8');ctx.beginPath();ctx.ellipse(7.5,-1,8.6,7.2,0.15,0,TAU);ctx.fill();
  const ex=8.5,ey=-3;
  ctx.lineCap='round';ctx.strokeStyle='#1c1a19';ctx.lineWidth=1.7;
  if(R.happy>0.5){ctx.beginPath();ctx.arc(ex,ey+2.4,4,PI*1.15,PI*1.85);ctx.stroke();}
  else if(R.blink>0.4){ctx.beginPath();ctx.arc(ex,ey-2.2,4,PI*0.15,PI*0.85);ctx.stroke();}
  else{const r=3.4+R.wide*0.9;if(R.wide>0.2){ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(ex,ey,r+1.8,0,TAU);ctx.fill();}ctx.fillStyle='#1c1a19';ctx.beginPath();ctx.arc(ex,ey,r,0,TAU);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(ex+1.2,ey-1.3,1.15,0,TAU);ctx.fill();}
  ctx.save();ctx.translate(12.5,2);ctx.rotate(0.2+hr*0.9+R.headTilt*0.6);
  const op=R.open,d=R.pouch;
  ctx.save();ctx.rotate(op*0.42);
  const gp=ctx.createLinearGradient(0,6,0,10+d);gp.addColorStop(0,C('#f7c85a'));gp.addColorStop(1,C('#ef9a3c'));
  ctx.fillStyle=gp;ctx.beginPath();ctx.moveTo(-3,6);ctx.lineTo(60,7);ctx.bezierCurveTo(44,9+d*1.12,14,10+d*1.05,-3,10);ctx.closePath();ctx.fill();
  ctx.strokeStyle=C('#d9832a',0,0.45);ctx.lineWidth=0.8;ctx.beginPath();ctx.moveTo(4,9);ctx.quadraticCurveTo(18,10+d*0.75,34,9+d*0.5);ctx.moveTo(10,8.5);ctx.quadraticCurveTo(26,9+d*0.4,46,8.5);ctx.stroke();
  ctx.fillStyle=C('#eeb04e');ctx.beginPath();ctx.moveTo(-3,4.5);ctx.lineTo(61,6);ctx.quadraticCurveTo(63.5,7,61,8.6);ctx.lineTo(-3,8);ctx.closePath();ctx.fill();
  ctx.restore();
  if(op>0.04){const ua=-op*0.15,la=op*0.42;ctx.fillStyle=C('#b8452c',0,0.95);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(ua)*64-Math.sin(ua)*2,Math.sin(ua)*64+Math.cos(ua)*2);ctx.lineTo(Math.cos(la)*58-Math.sin(la)*7,Math.sin(la)*58+Math.cos(la)*7);ctx.closePath();ctx.fill();}
  ctx.save();ctx.rotate(-op*0.15);
  const gu=ctx.createLinearGradient(0,0,72,0);gu.addColorStop(0,C('#f8dc96'));gu.addColorStop(0.55,C('#f6ae48'));gu.addColorStop(1,C('#ee7f34'));
  ctx.fillStyle=gu;ctx.beginPath();ctx.moveTo(-3,-6.5);ctx.bezierCurveTo(18,-9.5,48,-7.5,67,-1.5);ctx.bezierCurveTo(72,1,73,7,69,11);ctx.bezierCurveTo(67,8.4,64.5,6.8,61,6.4);ctx.lineTo(-3,4.6);ctx.closePath();ctx.fill();
  ctx.fillStyle=C('#d9532b');ctx.beginPath();ctx.moveTo(63,-3);ctx.bezierCurveTo(71,0,73,7,69,11);ctx.bezierCurveTo(67,8.4,64.5,6.8,62,6.5);ctx.bezierCurveTo(65.5,4,65.5,0,63,-3);ctx.closePath();ctx.fill();
  ctx.strokeStyle=C('#fff3c8',0,0.6);ctx.lineWidth=1.2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(6,-5.6);ctx.quadraticCurveTo(34,-7.2,58,-2.6);ctx.stroke();
  ctx.restore();ctx.restore();ctx.restore();
}
function drawWing(ctx,far){
  const sh=bodyPt(-4+(far?4:0),-132+(far?-2:0));const sp=R.wingSpread;
  const a=-2.2+Math.sin(R.flap)*0.6;
  const tx=lerp(BK.GRIP[0]+(far?-3:0),sh[0]+Math.cos(a)*66,sp),ty=lerp(BK.GRIP[1]+(far?1:0),sh[1]+Math.sin(a)*66,sp);
  const e=ik2(sh[0],sh[1],tx,ty,42*(1+0.42*sp),44*(1+0.42*sp),1);const ex=e[0],ey=e[1],wx=e[2],wy=e[3];
  const side=lerp(1,-1,sp),fk=0.3+0.7*Math.abs(side);
  const fa=Math.atan2(wy-ey,wx-ex);const base=far?C('#e6e1d6',-0.06):C(PC.white);const tipC=C('#3c3c44',far?-0.1:0,0.9),edge=C('#a9a295',0,far?0.28:0.5);
  const n=8+Math.round(3*sp);
  for(let i=0;i<n;i++){const u=i/(n-1),bx=lerp(ex,wx,u*0.95),by=lerp(ey,wy,u*0.95),ang=fa+side*(PI/2+0.42+u*0.62+sp*(0.15+u*0.5)),L=(30+u*22)*fk*(1+sp*0.95)*(far?0.9:1);feather(ctx,bx,by,ang,L,L*0.21,base,i>=n-3?tipC:null,edge);}
  const ua=Math.atan2(ey-sh[1],ex-sh[0]);const m=4+Math.round(3*sp);
  for(let i=0;i<m;i++){const u=(i+0.5)/m,bx=lerp(sh[0],ex,u),by=lerp(sh[1],ey,u);feather(ctx,bx,by,ua+side*(PI/2+0.3+sp*(0.25+u*0.55)),(16+i*3)*fk*(1+sp*2.2),6*(1+sp*1.2),base,null,edge);}
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=C('#a9a295',0,far?0.3:0.55);ctx.lineWidth=16.6;ctx.beginPath();ctx.moveTo(sh[0],sh[1]);ctx.lineTo(ex,ey);ctx.stroke();ctx.lineWidth=12.6;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(wx,wy);ctx.stroke();
  ctx.strokeStyle=base;ctx.lineWidth=15;ctx.beginPath();ctx.moveTo(sh[0],sh[1]);ctx.lineTo(ex,ey);ctx.stroke();
  ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(wx,wy);ctx.stroke();
  ctx.strokeStyle=C('#b5ae9f',0,far?0.25:0.45);ctx.lineWidth=1;ctx.beginPath();ctx.arc(sh[0],sh[1],7,0.4,2.6);ctx.stroke();ctx.beginPath();ctx.arc(sh[0]+3,sh[1]+2,6,0.5,2.5);ctx.stroke();
  if(sp<0.5){ctx.fillStyle=base;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(wx+2+i*3.2,wy+1.5,2.4,5.2,0.3,0,TAU);ctx.fill();}}
  else{feather(ctx,wx,wy,fa+side*0.5,22*fk,5,base,tipC,edge);feather(ctx,wx,wy,fa-side*0.2,20*fk,5,base,tipC,edge);}
}
function pelFar(ctx){drawLeg(ctx,true);drawWing(ctx,true);}
function pelNear(ctx){
  drawLeg(ctx,false);
  drawBody(ctx);
  drawNeckHead(ctx);
  ctx.fillStyle=C('#7a4b2e');rr(ctx,55,-95.2,12,6.2,3);ctx.fill();
  drawWing(ctx,false);
}
const SC=[{n:10,col:'#e5484d',w:6.5,p:[]},{n:9,col:'#c8373d',w:5.5,p:[]}];
function updScarf(dt){
  const a=bodyPt(-13,-145),w=l2w(a[0],a[1]);
  const sN=clamp(G.speed/260,0,1.25);
  for(let k=0;k<2;k++){
    const s=SC[k],p=s.p,n=s.n;let x=w[0],y=w[1]+k*2.5;
    while(p.length<n)p.push({x:x,y:y});
    const base=lerp(1.36,0.07,sN>1?1:sN)+k*0.13;
    for(let i=0;i<n;i++){
      p[i].x=x;p[i].y=y;
      const u=i/(n-1);
      const wave=Math.sin(G.t*(11+k*2.6)-i*0.95)*(0.14+0.3*u)*(0.3+sN)+Math.sin(G.t*23-i*1.9)*0.07*u;
      const ang=base+wave+clamp(B.vy*0.0011,-0.8,0.8)*u;
      x-=Math.cos(ang)*7.2;y+=Math.sin(ang)*7.2;
    }
  }
}
function drawScarf(ctx){
  const z=pxPerUnit();
  for(let k=1;k>=0;k--){
    const s=SC[k],p=s.p,n=s.n,A=[],Bq=[];
    for(let i=0;i<n;i++){const x=sx(p[i].x,1),y=sy(p[i].y,1),a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)];let tx=b.x-a.x,ty=b.y-a.y;const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const w=s.w*(1-i/(n-1)*0.5)*z;A.push([x-ty*w,y+tx*w]);Bq.push([x+ty*w,y-tx*w]);}
    ctx.beginPath();ctx.moveTo(A[0][0],A[0][1]);for(let i=1;i<n;i++)ctx.lineTo(A[i][0],A[i][1]);for(let i=n-1;i>=0;i--)ctx.lineTo(Bq[i][0],Bq[i][1]);ctx.closePath();ctx.fillStyle=C(s.col,k?-0.08:0);ctx.fill();
    ctx.strokeStyle=C('#ffffff',0,0.75);ctx.lineWidth=1.5*z;ctx.beginPath();ctx.moveTo(A[n-2][0],A[n-2][1]);ctx.lineTo(Bq[n-2][0],Bq[n-2][1]);ctx.stroke();
    ctx.strokeStyle=C(s.col,k?-0.2:-0.12);ctx.lineWidth=1.1*z;ctx.beginPath();ctx.moveTo(A[n-1][0],A[n-1][1]);ctx.lineTo(A[n-1][0]+(A[n-1][0]-Bq[n-1][0])*0.55,A[n-1][1]+(A[n-1][1]-Bq[n-1][1])*0.55);ctx.moveTo(Bq[n-1][0],Bq[n-1][1]);ctx.lineTo(Bq[n-1][0]+(Bq[n-1][0]-A[n-1][0])*0.55,Bq[n-1][1]+(Bq[n-1][1]-A[n-1][1])*0.55);ctx.stroke();
  }
}
function drawRider(ctx,t){
  ctx.save();ctx.translate(sx(B.x,1),sy(B.y,1));const z=pxPerUnit();ctx.scale(z,z);ctx.rotate(B.ang);ctx.scale(1+R.squash*0.5,1-R.squash);ctx.translate(64,-34);
  bikeBack(ctx,t);pelFar(ctx);bikeFront(ctx);pelNear(ctx);drawHeadlight(ctx);
  ctx.restore();
}
function drawShadow(ctx){
  const z=pxPerUnit();const gx=B.x+67*Math.cos(B.ang),gy=ground(gx)+16;const k=clamp(1-B.air/170,0.2,1);const a=(0.10+0.24*P.day)*k*(1-P.oc*0.5);
  const x=sx(gx,1),y=sy(gy,1);
  ctx.save();ctx.translate(x,y);ctx.scale(1,0.15);const g=ctx.createRadialGradient(0,0,0,0,0,118*z);g.addColorStop(0,'rgba(10,14,30,'+a+')');g.addColorStop(0.6,'rgba(10,14,30,'+(a*0.5)+')');g.addColorStop(1,'rgba(10,14,30,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,118*z,0,TAU);ctx.fill();ctx.restore();
}
