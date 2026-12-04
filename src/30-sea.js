function drawSea(ctx,t){
  const W=view.W,H=view.H,z=pxPerUnit(),hz=horizonY();
  const g=ctx.createLinearGradient(0,hz,0,hz+250*z);
  g.addColorStop(0,css(P.sf));g.addColorStop(0.16,css(mixc(P.sf,P.sn,0.5)));g.addColorStop(1,css(P.sn));
  ctx.fillStyle=g;ctx.fillRect(0,hz,W,H-hz+2);
  const sh=250*z;ctx.lineCap='round';
  for(let i=0;i<28;i++){
    const f=(i+0.5)/28,y=hz+Math.pow(f,1.75)*sh,p=lerp(0.03,0.45,f),sp=lerp(26,150,f)*z,len=lerp(5,40,f)*z,lw=lerp(0.5,2.0,f)*z;
    const a=lerp(0.44,0.26,f)*(1-P.oc*0.4);
    ctx.strokeStyle=css(mixc(P.sf,[255,255,255],0.5),a);ctx.lineWidth=lw;
    const off=view.camX*p*z+t*lerp(3,16,f)*z;const k0=Math.floor((off-W/2)/sp)-1,k1=Math.floor((off+W/2)/sp)+1;
    ctx.beginPath();
    for(let k=k0;k<=k1;k++){const h1=hash2(k,i*7+1);if(h1<0.28)continue;const x=k*sp+h1*sp*0.9-off+W/2;const l=len*(0.4+hash2(k,i*7+2)*0.9);const yy=y+Math.sin(t*1.3+hash2(k,i)*TAU)*lw*1.2;ctx.moveTo(x,yy);ctx.quadraticCurveTo(x+l*0.5,yy-lw*1.4,x+l,yy);}
    ctx.stroke();
  }
  const g2=ctx.createLinearGradient(0,hz-2,0,hz+10*z);g2.addColorStop(0,css(mixc(P.sf,[255,255,255],0.4),0));g2.addColorStop(0.2,css(mixc(P.sf,[255,255,255],0.4),0.35));g2.addColorStop(1,css(P.sf,0));ctx.fillStyle=g2;ctx.fillRect(0,hz-2,W,12*z);
}
function drawGlitter(ctx,t){
  const s=sunPos(),m=moonPos();const z=pxPerUnit(),hz=horizonY(),sh=250*z;
  const sv=(s.d>-0.02&&s.d<1.02)?sstep(-0.02,0.1,s.alt)*(1-s.alt*0.5):0;
  const mv=(m.m>0.03&&m.m<0.97)?sstep(0.03,0.15,m.m)*(1-P.oc)*0.55:0;
  if(sv<0.02&&mv<0.02)return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const glit=(x,c,str)=>{for(let i=0;i<96;i++){const r1=hash(i*3.1+1),r2=hash(i*5.7+2),r3=hash(i*9.3+3);const f=Math.pow(r1,1.6);const y=hz+2+f*sh*0.95;const spread=(10+f*150)*z;const fl=0.5+0.5*Math.sin(t*(2+r3*4)+r2*TAU);const a=str*fl*(1-f*0.5)*0.9;if(a<0.02)continue;const w=(4+f*26)*z*(0.4+r3);const xx=x+(r2-0.5)*spread+Math.sin(t*1.1+i)*3*z;ctx.fillStyle=css(c,a);ctx.fillRect(xx-w/2,y,w,Math.max(1,z*(0.8+f*1.6)));}};
  if(sv>0.02)glit(s.x,P.sun,sv*(1-P.oc*0.9));
  if(mv>0.02)glit(m.x,[200,214,255],mv*0.6);
  ctx.restore();
}
function drawBoats(ctx,t){
  const p=0.07,cell=640,z=pxPerUnit();const off=view.camX*p-t*2.5;
  const i0=Math.floor((off-view.W/2/z)/cell)-1,i1=Math.floor((off+view.W/2/z)/cell)+1;
  for(let i=i0;i<=i1;i++){
    if(hash2(i,21)<0.5)continue;const r=rng(i*13+21);const lx=i*cell+r()*cell;const sc=(0.7+r()*0.6);const x=sx(lx,p);const y=horizonY()+(10+r()*42)*z+Math.sin(t*1.4+i)*1.2*z;
    ctx.save();ctx.translate(x,y);ctx.scale(sc*z,sc*z);ctx.rotate(Math.sin(t*1.1+i*2)*0.04);
    ctx.fillStyle=LC('#f4f1ea',0.25);ctx.beginPath();ctx.moveTo(-13,0);ctx.lineTo(13,0);ctx.lineTo(9,5);ctx.lineTo(-10,5);ctx.closePath();ctx.fill();
    ctx.fillStyle=LC('#c0392b',0.25);ctx.fillRect(-12,0.5,24,1.6);
    ctx.strokeStyle=LC('#5a4a3a',0.25);ctx.lineWidth=0.9;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-24);ctx.stroke();
    ctx.fillStyle=LC('#ffffff',0.2);ctx.beginPath();ctx.moveTo(1.2,-23);ctx.quadraticCurveTo(11,-10,11,-2);ctx.lineTo(1.2,-2);ctx.closePath();ctx.fill();
    ctx.fillStyle=LC('#f6e7c8',0.2);ctx.beginPath();ctx.moveTo(-1.2,-20);ctx.quadraticCurveTo(-9,-9,-9,-2);ctx.lineTo(-1.2,-2);ctx.closePath();ctx.fill();
    if(P.n>0.3){ctx.fillStyle=css([255,214,140],P.n);ctx.beginPath();ctx.arc(0,-25,1.5,0,TAU);ctx.fill();}
    ctx.restore();
  }
}
function drawLighthouse(ctx,t){
  const p=0.035,cell=3800,z=pxPerUnit();const off=view.camX*p;
  const i0=Math.floor((off-view.W/2/z)/cell)-1,i1=Math.floor((off+view.W/2/z)/cell)+1;
  for(let i=i0;i<=i1;i++){
    const lx=i*cell+cell*0.5;const x=sx(lx,p);if(x<-500*z||x>view.W+500*z)continue;const y=horizonY();
    ctx.fillStyle=css(mixc(P.f2,P.sf,0.22));ctx.beginPath();ctx.moveTo(x-92*z,y+2);ctx.quadraticCurveTo(x-50*z,y-16*z,x-8*z,y-18*z);ctx.quadraticCurveTo(x+40*z,y-22*z,x+96*z,y+2);ctx.closePath();ctx.fill();
    const tx=x,ty=y-17*z,h=58*z,w=9*z;
    ctx.save();ctx.beginPath();ctx.moveTo(tx-w*0.75,ty);ctx.lineTo(tx-w*0.45,ty-h);ctx.lineTo(tx+w*0.45,ty-h);ctx.lineTo(tx+w*0.75,ty);ctx.closePath();ctx.clip();
    ctx.fillStyle=LC('#f5f2ec',0.3);ctx.fillRect(tx-w,ty-h,w*2,h);
    ctx.fillStyle=LC('#d6453d',0.3);ctx.fillRect(tx-w,ty-h*0.82,w*2,h*0.16);ctx.fillRect(tx-w,ty-h*0.46,w*2,h*0.16);
    ctx.restore();
    ctx.fillStyle=LC('#2f3a4a',0.3);ctx.fillRect(tx-w*0.7,ty-h-3*z,w*1.4,3*z);
    ctx.fillStyle=LC('#f5f2ec',0.3);ctx.fillRect(tx-w*0.4,ty-h-10*z,w*0.8,7*z);
    ctx.fillStyle=LC('#d6453d',0.3);ctx.beginPath();ctx.moveTo(tx-w*0.6,ty-h-10*z);ctx.lineTo(tx,ty-h-16*z);ctx.lineTo(tx+w*0.6,ty-h-10*z);ctx.closePath();ctx.fill();
    const lx2=tx,ly=ty-h-6.5*z;const n=P.n*(1-P.oc*0.8);
    if(n>0.05){ctx.save();ctx.globalCompositeOperation='lighter';const a=t*0.55,sw=Math.cos(a),k=0.25+0.75*Math.max(0,sw);
      let g=ctx.createRadialGradient(lx2,ly,0,lx2,ly,30*z);g.addColorStop(0,css([255,240,190],0.9*n*k));g.addColorStop(1,css([255,240,190],0));ctx.fillStyle=g;ctx.fillRect(lx2-30*z,ly-30*z,60*z,60*z);
      const L=430*z*(0.35+0.65*Math.abs(sw)),sgn=Math.sin(a)>=0?1:-1,wd=7*z*(0.4+0.6*Math.abs(sw));
      g=ctx.createLinearGradient(lx2,ly,lx2+sgn*L,ly);g.addColorStop(0,css([255,240,190],0.3*n*k));g.addColorStop(1,css([255,240,190],0));
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(lx2,ly-wd*0.3);ctx.lineTo(lx2+sgn*L,ly-wd*3.2);ctx.lineTo(lx2+sgn*L,ly+wd*3.2);ctx.lineTo(lx2,ly+wd*0.3);ctx.closePath();ctx.fill();
      ctx.restore();}
  }
}
const dol={t:-1,x:0,n:3};
function updDolphins(dt){if(dol.t<0){if(Math.random()<dt*0.085){dol.t=0;dol.x=view.camX*0.14+(Math.random()*1.1-0.1)*view.W/pxPerUnit();dol.n=2+Math.floor(Math.random()*3);}}else{dol.t+=dt;if(dol.t>4.4)dol.t=-1;}}
function drawDolphins(ctx){
  if(dol.t<0)return;const p=0.14,z=pxPerUnit(),hz=horizonY();const base=hz+66*z;
  for(let i=0;i<dol.n;i++){
    const u=(dol.t-i*0.3)/1.5;if(u<=0||u>=1)continue;const lx=dol.x+i*74;const x=sx(lx,p);const y=base-Math.sin(u*PI)*42*z;const ang=Math.atan2(-Math.cos(u*PI)*42,64);
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(z*0.9,z*0.9);
    ctx.fillStyle=LC('#5b7f9e',0.2);ctx.beginPath();ctx.moveTo(-24,0);ctx.bezierCurveTo(-14,-9,8,-10,22,-3);ctx.lineTo(30,-1);ctx.lineTo(22,1.5);ctx.bezierCurveTo(8,7,-12,6,-24,0);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(-2,-8);ctx.quadraticCurveTo(2,-17,8,-8);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(-24,0);ctx.lineTo(-34,-8);ctx.lineTo(-31,0);ctx.lineTo(-34,7);ctx.closePath();ctx.fill();
    ctx.restore();
    if(u<0.18||u>0.82){const k=u<0.18?u/0.18:(1-u)/0.18;ctx.strokeStyle=css([255,255,255],0.5*k);ctx.lineWidth=1.2*z;ctx.beginPath();ctx.ellipse(x,base+2*z,(6+16*k)*z,(2+5*k)*z,0,0,TAU);ctx.stroke();}
  }
}
