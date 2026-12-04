function ridge(ctx,p,base,off,amp,freq,seed,topCol,botCol){
  const z=pxPerUnit(),step=16;const x0=view.camX*p-view.W/2/z-step*2,x1=view.camX*p+view.W/2/z+step*2;
  ctx.beginPath();ctx.moveTo(sx(x0,p),sy(base,p)+3);let top=1e9;
  for(let x=x0;x<=x1;x+=step){const y=base-off-amp*fbm(x*freq+seed,4);if(y<top)top=y;ctx.lineTo(sx(x,p),sy(y,p));}
  ctx.lineTo(sx(x1,p),sy(base,p)+3);ctx.closePath();
  const g=ctx.createLinearGradient(0,sy(top,p),0,sy(base,p));g.addColorStop(0,topCol);g.addColorStop(1,botCol);ctx.fillStyle=g;ctx.fill();
}
function drawMountains(ctx){
  ridge(ctx,0.045,-148,18,120,0.0021,3,css(P.f1),css(mixc(P.f1,P.sf,0.78)));
  ridge(ctx,0.085,-148,10,84,0.0030,40,css(P.f2),css(mixc(P.f2,P.sf,0.66)));
  const hz=horizonY(),z=pxPerUnit();const g=ctx.createLinearGradient(0,hz-62*z,0,hz+4);g.addColorStop(0,css(P.sf,0));g.addColorStop(1,css(P.sf,P.fa*1.4));ctx.fillStyle=g;ctx.fillRect(0,hz-62*z,view.W,66*z);
}
function cityMask(x){return fbm(x*0.0012+3,2);}
function drawMidShore(ctx,t){
  const p=0.18,z=pxPerUnit(),base=-144;const x0=view.camX*p-view.W/2/z-20,x1=view.camX*p+view.W/2/z+20;
  const cw=8,c0=Math.floor(x0/cw),c1=Math.ceil(x1/cw);
  for(let k=c0;k<=c1;k++){
    const lx=k*cw,m=cityMask(lx);if(m<0.5)continue;const h1=hash2(k,3),h2=hash2(k,4);const hh=10+h1*34*sstep(0.5,0.7,m),ww=5+h2*4;const x=sx(lx,p),y=sy(base,p);
    ctx.fillStyle=LC(hash2(k,5)<0.5?'#7c8aa0':'#66748c',0.45);ctx.fillRect(x,y-hh*z,ww*z,hh*z+2);
    if(P.n>0.25){ctx.fillStyle=css([255,214,140],P.n*0.85);for(let wy=3;wy<hh-2;wy+=4)for(let wx=1;wx<ww-1;wx+=2.4)if(hash2(k*7+wx*3,wy)<0.42)ctx.fillRect(x+wx*z,y-(wy+2)*z,1.2*z,1.6*z);}
  }
  ctx.beginPath();ctx.moveTo(sx(x0,p),sy(base,p)+4);
  for(let x=x0;x<=x1;x+=12)ctx.lineTo(sx(x,p),sy(base-4-46*fbm(x*0.0042+9,3),p));
  ctx.lineTo(sx(x1,p),sy(base,p)+4);ctx.closePath();ctx.fillStyle=LC('#4f8a78',0.42);ctx.fill();
  const tc=250;for(let k=Math.floor(x0/tc);k<=Math.ceil(x1/tc);k++){
    const lx=k*tc+hash2(k,71)*120;if(fbm(lx*0.0017+7,2)<0.5)continue;const hy=base-4-46*fbm(lx*0.0042+9,3);const x=sx(lx,p),y=sy(hy,p),th=34*z;
    ctx.strokeStyle=LC('#f4f6f8',0.35);ctx.lineWidth=1.6*z;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-th);ctx.stroke();
    const a=t*1.7+k;ctx.lineWidth=1.2*z;ctx.beginPath();for(let b=0;b<3;b++){const an=a+b*TAU/3;ctx.moveTo(x,y-th);ctx.lineTo(x+Math.cos(an)*15*z,y-th+Math.sin(an)*15*z);}ctx.stroke();
    if(P.n>0.4){ctx.fillStyle=css([255,80,70],P.n*(0.5+0.5*Math.sin(t*3+k)));ctx.beginPath();ctx.arc(x,y-th,1.3*z,0,TAU);ctx.fill();}
  }
}
function headH(x){return Math.max(0,fbm(x*0.0024+20,3)-0.47)*300;}
function drawHeadlands(ctx){
  const p=0.5,z=pxPerUnit(),base=-92,step=12;const x0=view.camX*p-view.W/2/z-step*2,x1=view.camX*p+view.W/2/z+step*2;
  ctx.beginPath();let pen=false;
  for(let x=x0;x<=x1;x+=step){const h=headH(x);if(h>1.5){const X=sx(x,p);if(!pen){ctx.moveTo(X,sy(base+1,p));pen=true;}ctx.lineTo(X,sy(base-h,p));}else if(pen){ctx.lineTo(sx(x-step,p),sy(base+1,p));pen=false;}}
  if(pen)ctx.lineTo(sx(x1,p),sy(base+1,p));
  const g=ctx.createLinearGradient(0,sy(base-110,p),0,sy(base,p));g.addColorStop(0,LC('#4a9160',0.14));g.addColorStop(1,LC('#2f6a48',0.18));ctx.fillStyle=g;ctx.fill();
  const cw=15;for(let k=Math.floor(x0/cw);k<=Math.ceil(x1/cw);k++){
    const lx=k*cw+hash2(k,8)*cw,hh=headH(lx);if(hh<8)continue;const th=9+hash2(k,9)*11;const x=sx(lx,p),y=sy(base-hh,p);
    ctx.fillStyle=LC(hash2(k,10)<0.5?'#2c6646':'#33704a',0.14);ctx.beginPath();ctx.moveTo(x,y+2*z);ctx.lineTo(x,y-th*z);ctx.lineTo(x+th*0.36*z,y+2*z);ctx.closePath();ctx.fill();
  }
  const hc=260;for(let k=Math.floor(x0/hc);k<=Math.ceil(x1/hc);k++){
    if(hash2(k,11)>0.42)continue;const lx=k*hc+hash2(k,12)*hc*0.7,hh=headH(lx);if(hh<26)continue;const x=sx(lx,p),y=sy(base-hh,p)+1,w=16*z,h=10*z;
    ctx.fillStyle=LC('#f3ead8',0.12);ctx.fillRect(x-w/2,y-h,w,h+2*z);
    ctx.fillStyle=LC(hash2(k,13)<0.5?'#c0503f':'#8a5a44',0.12);ctx.beginPath();ctx.moveTo(x-w*0.62,y-h);ctx.lineTo(x,y-h*1.75);ctx.lineTo(x+w*0.62,y-h);ctx.closePath();ctx.fill();
    ctx.fillStyle=P.n>0.2?css([255,206,120],0.35+0.65*P.n):LC('#5b7a99',0.1);ctx.fillRect(x-w*0.2,y-h*0.7,w*0.4,h*0.45);
  }
}
function drawPalm(ctx,x,y,z,seed,t,wind){
  const r=rng(seed);const hgt=(105+r()*45)*z;const lean=(r()-0.5)*0.36;const sw=Math.sin(t*1.2+seed)*0.03*wind;
  const tx=x+Math.sin(lean+sw)*hgt,ty=y-Math.cos(lean+sw)*hgt;const mx=x+Math.sin(lean*0.3)*hgt*0.55,my=y-hgt*0.55;
  ctx.strokeStyle=C('#8a6a4c');ctx.lineWidth=7*z;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(mx,my,tx,ty);ctx.stroke();
  ctx.strokeStyle=C('#6d5238',0,0.5);ctx.lineWidth=1.2*z;ctx.setLineDash([1.2*z,5*z]);ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(mx,my,tx,ty);ctx.stroke();ctx.setLineDash([]);
  const n=8;
  for(let i=0;i<n;i++){const a=-PI/2+(i-(n-1)/2)*0.46+(r()-0.5)*0.2+Math.sin(t*1.5+seed+i)*0.05*wind;const L=(46+r()*20)*z;
    const ex=tx+Math.cos(a)*L,ey=ty+Math.sin(a)*L+Math.abs(Math.cos(a))*L*0.42;const cx=tx+Math.cos(a)*L*0.55,cy=ty+Math.sin(a)*L*0.55-6*z;
    ctx.fillStyle=C(i%2?'#3f8f4f':'#2f7a45');ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo(cx,cy-5*z,ex,ey);ctx.quadraticCurveTo(cx,cy+7*z,tx,ty);ctx.closePath();ctx.fill();}
  ctx.fillStyle=C('#6b4a2e');for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(tx+(i-1)*4*z,ty+4*z,3*z,0,TAU);ctx.fill();}
}
function drawLamp(ctx,x,y,z,on){
  ctx.strokeStyle=C('#39424f');ctx.lineWidth=3*z;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-118*z);ctx.quadraticCurveTo(x,y-134*z,x+16*z,y-134*z);ctx.stroke();
  ctx.fillStyle=C('#2c3440');ctx.beginPath();ctx.ellipse(x+22*z,y-133*z,9*z,3.4*z,0,0,TAU);ctx.fill();
  ctx.fillStyle=on>0.05?css(mixc(hex('#aab4c0'),[255,236,180],on)):C('#aab4c0');ctx.beginPath();ctx.ellipse(x+22*z,y-131.4*z,6.5*z,2*z,0,0,TAU);ctx.fill();
  ctx.fillStyle=C('#2c3440');ctx.fillRect(x-3*z,y-8*z,6*z,8*z);
}
function drawPole(ctx,x,y,z){
  ctx.strokeStyle=C('#5b4a3c');ctx.lineWidth=3.4*z;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-128*z);ctx.stroke();
  ctx.lineWidth=2.4*z;ctx.beginPath();ctx.moveTo(x-14*z,y-116*z);ctx.lineTo(x+14*z,y-116*z);ctx.stroke();
  ctx.fillStyle=C('#d8dde4');for(const s of [-12,-5,5,12]){ctx.beginPath();ctx.arc(x+s*z,y-118.5*z,1.5*z,0,TAU);ctx.fill();}
}
function drawBush(ctx,x,y,z,seed){
  const r=rng(seed*7+3);const n=3+Math.floor(r()*3);
  for(let i=0;i<n;i++){const bx=x+(i-(n-1)/2)*11*z,rad=(9+r()*7)*z,by=y-rad*0.75;const g=ctx.createRadialGradient(bx-rad*0.3,by-rad*0.4,rad*0.1,bx,by,rad);g.addColorStop(0,C('#5fae62'));g.addColorStop(1,C('#2f7040',-0.05));ctx.fillStyle=g;ctx.beginPath();ctx.arc(bx,by,rad,0,TAU);ctx.fill();}
  if(r()<0.6)for(let i=0;i<5;i++){ctx.fillStyle=C(['#ff8fb1','#ffffff','#ffd84d'][i%3]);ctx.beginPath();ctx.arc(x+(r()-0.5)*30*z,y-(8+r()*14)*z,1.6*z,0,TAU);ctx.fill();}
}
function drawSign(ctx,x,y,z,seed){
  ctx.strokeStyle=C('#8d97a3');ctx.lineWidth=2.4*z;ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-56*z);ctx.stroke();
  const ty=y-66*z;
  if(seed%3===0){ctx.fillStyle=C('#2f6fd0');ctx.beginPath();ctx.arc(x,ty,13*z,0,TAU);ctx.fill();ctx.strokeStyle=C('#ffffff');ctx.lineWidth=1.6*z;ctx.stroke();
    ctx.strokeStyle=C('#ffffff');ctx.lineWidth=1.3*z;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.arc(x-5*z,ty+2.5*z,3.2*z,0,TAU);ctx.moveTo(x+8.2*z,ty+2.5*z);ctx.arc(x+5*z,ty+2.5*z,3.2*z,0,TAU);ctx.moveTo(x-5*z,ty+2.5*z);ctx.lineTo(x-1.5*z,ty-3.5*z);ctx.lineTo(x+3.5*z,ty-3.5*z);ctx.lineTo(x+5*z,ty+2.5*z);ctx.moveTo(x-1.5*z,ty-3.5*z);ctx.lineTo(x+0.5*z,ty+2.5*z);ctx.lineTo(x-5*z,ty+2.5*z);ctx.stroke();
  }else if(seed%3===1){ctx.save();ctx.translate(x,ty);ctx.rotate(PI/4);ctx.fillStyle=C('#f5c542');ctx.fillRect(-10*z,-10*z,20*z,20*z);ctx.strokeStyle=C('#2a2a2a');ctx.lineWidth=1.4*z;ctx.strokeRect(-8.6*z,-8.6*z,17.2*z,17.2*z);ctx.restore();
    ctx.fillStyle=C('#2a2a2a');ctx.font='bold '+(12*z)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',x,ty+1*z);
  }else{ctx.fillStyle=C('#f4f4f0');ctx.fillRect(x-5*z,ty,10*z,22*z);ctx.fillStyle=C('#d6453d');ctx.fillRect(x-5*z,ty,10*z,5*z);
    ctx.fillStyle=C('#333333');ctx.font='bold '+(6.5*z)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(String(Math.abs(seed)%90+1),x,ty+14*z);}
}
function drawBench(ctx,x,y,z){
  ctx.fillStyle=C('#6b6f78');ctx.fillRect(x-16*z,y-12*z,2.4*z,12*z);ctx.fillRect(x+13.6*z,y-12*z,2.4*z,12*z);
  ctx.fillStyle=C('#a8743f');rr(ctx,x-19*z,y-15*z,38*z,4*z,1.5*z);ctx.fill();rr(ctx,x-19*z,y-25*z,38*z,3.6*z,1.5*z);ctx.fill();ctx.fillRect(x-17*z,y-24*z,2*z,10*z);ctx.fillRect(x+15*z,y-24*z,2*z,10*z);
}
function drawBusStop(ctx,x,y,z){
  ctx.fillStyle=C('#bfe3f5',0,0.35);ctx.fillRect(x-27*z,y-48*z,54*z,34*z);
  ctx.fillStyle=C('#3d4654');ctx.fillRect(x-30*z,y-50*z,3*z,50*z);ctx.fillRect(x+27*z,y-50*z,3*z,50*z);
  ctx.fillStyle=C('#4d5868');rr(ctx,x-36*z,y-56*z,72*z,7*z,2*z);ctx.fill();
  ctx.fillStyle=C('#a8743f');ctx.fillRect(x-22*z,y-14*z,30*z,3.5*z);ctx.fillStyle=C('#6b6f78');ctx.fillRect(x-19*z,y-11*z,2*z,11*z);ctx.fillRect(x+5*z,y-11*z,2*z,11*z);
  ctx.strokeStyle=C('#8d97a3');ctx.lineWidth=2*z;ctx.beginPath();ctx.moveTo(x+44*z,y);ctx.lineTo(x+44*z,y-35*z);ctx.stroke();
  ctx.fillStyle=C('#2f6fd0');ctx.beginPath();ctx.arc(x+44*z,y-42*z,7*z,0,TAU);ctx.fill();
  ctx.fillStyle=C('#ffffff');ctx.font='bold '+(5.5*z)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('BUS',x+44*z,y-42*z);
}
function drawMailbox(ctx,x,y,z){
  ctx.fillStyle=C('#5d6673');ctx.fillRect(x-1.5*z,y-22*z,3*z,22*z);ctx.fillStyle=C('#2f6fd0');rr(ctx,x-9*z,y-34*z,18*z,13*z,5*z);ctx.fill();ctx.fillStyle=C('#ffffff',0,0.9);ctx.fillRect(x-5*z,y-29*z,10*z,2*z);
}
function drawRocks(ctx,x,y,z,seed){
  const r=rng(seed*5+9);const n=2+Math.floor(r()*2);
  for(let i=0;i<n;i++){const bx=x+(i-(n-1)/2)*13*z,rad=(6+r()*7)*z;ctx.fillStyle=C(i%2?'#8e949c':'#a3a9b0',-0.04);ctx.beginPath();ctx.moveTo(bx-rad,y+1);ctx.quadraticCurveTo(bx-rad*0.9,y-rad*1.1,bx-rad*0.1,y-rad*1.2);ctx.quadraticCurveTo(bx+rad*0.9,y-rad*1.1,bx+rad,y+1);ctx.closePath();ctx.fill();
    ctx.fillStyle=C('#ffffff',0,0.14);ctx.beginPath();ctx.ellipse(bx-rad*0.2,y-rad*0.85,rad*0.45,rad*0.18,-0.3,0,TAU);ctx.fill();}
}
function drawFlowers(ctx,x,y,z,seed){
  const r=rng(seed*3+11);const n=5+Math.floor(r()*5);
  for(let i=0;i<n;i++){const fx=x+(r()-0.5)*40*z,fh=(8+r()*14)*z,sw=Math.sin(G.t*2+i)*1.5*z;ctx.strokeStyle=C('#3f8f4f');ctx.lineWidth=1.3*z;ctx.beginPath();ctx.moveTo(fx,y);ctx.lineTo(fx+sw,y-fh);ctx.stroke();
    const col=['#ff6b8a','#ffd84d','#ffffff','#b79cff','#ff9a3c'][Math.floor(r()*5)];ctx.fillStyle=C(col);ctx.beginPath();ctx.arc(fx+sw,y-fh,2.6*z,0,TAU);ctx.fill();}
}
function drawProps(ctx,t){
  const z=pxPerUnit(),W=view.W;const x0=view.camX-W/2/z-220,x1=view.camX+W/2/z+220;
  ctx.lineCap='round';
  const gp=48,g0=Math.floor(x0/gp),g1=Math.ceil(x1/gp);
  ctx.strokeStyle=C('#aeb6c2');ctx.lineWidth=2.2*z;ctx.beginPath();let pen=false;
  for(let k=g0;k<=g1;k++){const lx=k*gp;if(hash2(Math.floor(lx/640),41)<0.6){const x=sx(lx,1),y=sy(ground(lx),1);if(!pen){ctx.moveTo(x,y-12*z);pen=true;}else ctx.lineTo(x,y-12*z);}else pen=false;}
  ctx.stroke();
  ctx.strokeStyle=C('#8f98a6');ctx.lineWidth=2.6*z;ctx.beginPath();
  for(let k=g0;k<=g1;k++){const lx=k*gp;if(hash2(Math.floor(lx/640),41)<0.6){const x=sx(lx,1),y=sy(ground(lx),1);ctx.moveTo(x,y+1);ctx.lineTo(x,y-13*z);}}
  ctx.stroke();
  const pk=420,p0=Math.floor((x0-210)/pk),p1=Math.ceil((x1-210)/pk);
  ctx.strokeStyle=C('#2f3540',0,0.7);ctx.lineWidth=1*z;
  for(let k=p0;k<=p1;k++){const xa=k*pk+210,xb=xa+pk,ya=ground(xa)-118,yb=ground(xb)-118;
    for(const s of [-11,11]){ctx.beginPath();ctx.moveTo(sx(xa+s,1),sy(ya,1));ctx.quadraticCurveTo(sx((xa+xb)/2+s,1),sy((ya+yb)/2+22,1),sx(xb+s,1),sy(yb,1));ctx.stroke();}}
  for(let k=p0;k<=p1;k++){const lx=k*pk+210;drawPole(ctx,sx(lx,1),sy(ground(lx),1),z);}
  const on=clamp(P.n*1.3,0,1);
  for(let k=Math.floor(x0/pk);k<=Math.ceil(x1/pk);k++){const lx=k*pk;drawLamp(ctx,sx(lx,1),sy(ground(lx),1),z,on);}
  for(let k=Math.floor(x0/140);k<=Math.ceil(x1/140);k++){
    const h=hash2(k,33);if(h<0.14)continue;const lx=k*140+10+hash2(k,34)*50;const x=sx(lx,1),y=sy(ground(lx),1);
    if(h<0.42)drawPalm(ctx,x,y,z,k*7+1,t,G.wind);
    else if(h<0.60)drawBush(ctx,x,y,z,k);
    else if(h<0.72)drawSign(ctx,x,y,z,k);
    else if(h<0.80)drawBench(ctx,x,y,z);
    else if(h<0.84)drawBusStop(ctx,x,y,z);
    else if(h<0.88)drawMailbox(ctx,x,y,z);
    else if(h<0.94)drawRocks(ctx,x,y,z,k);
    else drawFlowers(ctx,x,y,z,k);
  }
}
function drawLights(ctx){
  const n=clamp(P.n*1.25,0,1)*(1-P.oc*0.5);if(n<0.04)return;const z=pxPerUnit(),W=view.W,pk=420;const x0=view.camX-W/2/z-220,x1=view.camX+W/2/z+220;
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let k=Math.floor(x0/pk);k<=Math.ceil(x1/pk);k++){
    const lx=k*pk,x=sx(lx,1)+22*z,y=sy(ground(lx),1),ly=y-131*z;
    let g=ctx.createRadialGradient(x,ly,0,x,ly,58*z);g.addColorStop(0,css([255,226,160],0.75*n));g.addColorStop(0.25,css([255,214,140],0.26*n));g.addColorStop(1,css([255,214,140],0));ctx.fillStyle=g;ctx.fillRect(x-58*z,ly-58*z,116*z,116*z);
    g=ctx.createLinearGradient(0,ly,0,y);g.addColorStop(0,css([255,226,170],0.1*n));g.addColorStop(1,css([255,226,170],0.02*n));ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-5*z,ly+2*z);ctx.lineTo(x+5*z,ly+2*z);ctx.lineTo(x+72*z,y+26*z);ctx.lineTo(x-72*z,y+26*z);ctx.closePath();ctx.fill();
    ctx.save();ctx.translate(x,y+18*z);ctx.scale(1,0.2);g=ctx.createRadialGradient(0,0,0,0,0,92*z);g.addColorStop(0,css([255,224,170],0.32*n));g.addColorStop(1,css([255,224,170],0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,92*z,0,TAU);ctx.fill();ctx.restore();
    if(G.wx.rain>0.1){g=ctx.createLinearGradient(0,y+2*z,0,y+40*z);g.addColorStop(0,css([255,224,170],0.22*n*G.wx.rain));g.addColorStop(1,css([255,224,170],0));ctx.fillStyle=g;ctx.fillRect(x-5*z,y+2*z,10*z,38*z);}
  }
  ctx.restore();
}
function band(ctx,xs,a,b){ctx.beginPath();for(let i=0;i<xs.length;i++){const x=xs[i],y=sy(ground(x)+a,1);if(i===0)ctx.moveTo(sx(x,1),y);else ctx.lineTo(sx(x,1),y);}for(let i=xs.length-1;i>=0;i--){const x=xs[i];ctx.lineTo(sx(x,1),sy(ground(x)+b,1));}ctx.closePath();}
function strokeAlong(ctx,xs,a,w,col){ctx.beginPath();for(let i=0;i<xs.length;i++){const x=xs[i],y=sy(ground(x)+a,1);if(i===0)ctx.moveTo(sx(x,1),y);else ctx.lineTo(sx(x,1),y);}ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineJoin='round';ctx.stroke();}
function drawRoad(ctx,t){
  const z=pxPerUnit(),W=view.W,H=view.H,step=16;
  const x0=Math.floor((view.camX-W/2/z)/step)*step-step*2,x1=view.camX+W/2/z+step*2;const xs=[];for(let x=x0;x<=x1;x+=step)xs.push(x);
  ctx.beginPath();ctx.moveTo(sx(x0,1),H+6);for(const x of xs)ctx.lineTo(sx(x,1),sy(ground(x)+44,1));ctx.lineTo(sx(x1,1),H+6);ctx.closePath();
  const g=ctx.createLinearGradient(0,sy(44,1),0,sy(200,1));g.addColorStop(0,C('#63a257'));g.addColorStop(1,C('#356b3d'));ctx.fillStyle=g;ctx.fill();
  if(G.wx.snow>0.05){const gs=ctx.createLinearGradient(0,sy(44,1),0,sy(200,1));gs.addColorStop(0,'rgba(236,243,250,'+(0.55*G.wx.snow)+')');gs.addColorStop(1,'rgba(236,243,250,'+(0.3*G.wx.snow)+')');ctx.fillStyle=gs;ctx.fill();}
  const tc=13;ctx.lineCap='round';
  for(let k=Math.floor(x0/tc);k<=Math.ceil(x1/tc);k++){
    const h1=hash2(k,51),h2=hash2(k,52),h3=hash2(k,53);if(h1<0.3)continue;const lx=k*tc+h2*tc,d=48+h3*125;const x=sx(lx,1),y=sy(ground(lx)+d,1),s=(0.7+d/120)*z;
    if(h1<0.72){const sw=Math.sin(t*2.2+k)*0.25*G.wind;ctx.strokeStyle=C(h2<0.5?'#3f7d45':'#4d8f4c',-0.05);ctx.lineWidth=1.6*s;ctx.beginPath();ctx.moveTo(x-2*s,y);ctx.lineTo(x-3*s+sw*6*s,y-7*s);ctx.moveTo(x,y);ctx.lineTo(x+sw*8*s,y-9*s);ctx.moveTo(x+2*s,y);ctx.lineTo(x+4*s+sw*6*s,y-6*s);ctx.stroke();}
    else{const col=['#ffffff','#ffd84d','#ff8fb1','#b79cff'][Math.floor(h2*4)];ctx.fillStyle=C(col,-0.02);for(let q=0;q<3;q++){ctx.beginPath();ctx.arc(x+(q-1)*5*s,y-q*1.5*s,1.9*s,0,TAU);ctx.fill();}}
  }
  band(ctx,xs,-7,1);ctx.fillStyle=C('#4f8f4c');ctx.fill();
  band(ctx,xs,40,46);ctx.fillStyle=C('#c3c6cc');ctx.fill();
  band(ctx,xs,0,40);const g2=ctx.createLinearGradient(0,sy(0,1),0,sy(40,1));g2.addColorStop(0,C('#585d68'));g2.addColorStop(1,C('#474c56'));ctx.fillStyle=g2;ctx.fill();
  strokeAlong(ctx,xs,4,2.2*z,C('#f1f1ea',0,0.85));strokeAlong(ctx,xs,36,2.2*z,C('#f1f1ea',0,0.8));
  ctx.strokeStyle=C('#f4d35e',0,0.9);ctx.lineWidth=2.4*z;ctx.lineCap='butt';ctx.beginPath();const dc=58;
  for(let k=Math.floor(x0/dc);k<=Math.ceil(x1/dc);k++){const a=k*dc,b=a+30;ctx.moveTo(sx(a,1),sy(ground(a)+20,1));ctx.lineTo(sx(b,1),sy(ground(b)+20,1));}
  ctx.stroke();
  const sc=9;ctx.fillStyle=C('#2f333b',0,0.35);
  for(let k=Math.floor(x0/sc);k<=Math.ceil(x1/sc);k++){const h1=hash2(k,61),h2=hash2(k,62);if(h1<0.5)continue;const lx=k*sc+h2*sc;ctx.fillRect(sx(lx,1),sy(ground(lx)+3+h1*34,1),1.6*z,1.1*z);}
  if(G.wx.rain>0.05){band(ctx,xs,0,40);ctx.fillStyle='rgba(18,26,46,'+(0.24*G.wx.rain)+')';ctx.fill();}
  if(G.wx.snow>0.05){strokeAlong(ctx,xs,-1,2*z*G.wx.snow+1,C('#ffffff',0,0.9*G.wx.snow));strokeAlong(ctx,xs,45,3.5*z*G.wx.snow+1,C('#ffffff',0,0.85*G.wx.snow));}
}
function drawForeground(ctx,t){
  const p=1.6,z=pxPerUnit(),W=view.W,cell=46;const off=view.camX*p;
  const i0=Math.floor((off-W/2/z)/cell)-1,i1=Math.floor((off+W/2/z)/cell)+1;ctx.lineCap='round';
  for(let i=i0;i<=i1;i++){
    const r=rng(i*17+3);const lx=i*cell+r()*cell;const x=sx(lx,p);const y=sy(120+ground(lx)*0.6,p);const kind=r();
    if(kind<0.62){const n=5+Math.floor(r()*5);for(let k=0;k<n;k++){const bx=x+(k-n/2)*5*z+r()*3*z,hgt=(24+r()*38)*z,sw=Math.sin(t*2.1+i*1.3+k)*0.12*G.wind+0.1;ctx.strokeStyle=C(k%2?'#2f6a3c':'#3a7a44',-0.14);ctx.lineWidth=(2.6+r()*1.6)*z;ctx.beginPath();ctx.moveTo(bx,y);ctx.quadraticCurveTo(bx+sw*hgt*0.4,y-hgt*0.6,bx+sw*hgt,y-hgt);ctx.stroke();}}
    else if(kind<0.86){const n=2+Math.floor(r()*3);for(let k=0;k<n;k++){const bx=x+(k-(n-1)/2)*9*z,hgt=(22+r()*26)*z,sw=Math.sin(t*1.9+i+k)*0.1*G.wind;ctx.strokeStyle=C('#2f6a3c',-0.14);ctx.lineWidth=2*z;ctx.beginPath();ctx.moveTo(bx,y);ctx.quadraticCurveTo(bx+sw*hgt*0.5,y-hgt*0.6,bx+sw*hgt,y-hgt);ctx.stroke();
      const col=['#ff5d7a','#ffd84d','#ffffff','#ff9a3c'][Math.floor(r()*4)];ctx.fillStyle=C(col,-0.1);ctx.beginPath();ctx.arc(bx+sw*hgt,y-hgt,4.2*z,0,TAU);ctx.fill();ctx.fillStyle=C('#3a2a1a',-0.1);ctx.beginPath();ctx.arc(bx+sw*hgt,y-hgt,1.5*z,0,TAU);ctx.fill();}}
    else{const rad=(10+r()*12)*z;ctx.fillStyle=C('#5a6068',-0.16);ctx.beginPath();ctx.moveTo(x-rad,y+2);ctx.quadraticCurveTo(x-rad*0.9,y-rad*1.1,x-rad*0.1,y-rad*1.25);ctx.quadraticCurveTo(x+rad*0.9,y-rad*1.1,x+rad,y+2);ctx.closePath();ctx.fill();}
  }
}
