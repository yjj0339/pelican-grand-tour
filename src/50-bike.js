const BK={R:36,RH:[-64,-2],FH:[70,-2],SC:[-17,-64],HT:[46,-72],HB:[52,-42],GRIP:[61,-92]};
function tube(ctx,x1,y1,x2,y2,w,col){ctx.lineCap='round';ctx.lineWidth=w;ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function gloss(ctx,x1,y1,x2,y2,w){ctx.lineCap='round';ctx.lineWidth=w;ctx.strokeStyle=C('#ffffff',0,0.32);ctx.beginPath();ctx.moveTo(x1-0.8,y1-1);ctx.lineTo(x2-0.8,y2-1);ctx.stroke();}
function drawWheel(ctx,cx,cy,ang,blur){
  const R=36;ctx.save();ctx.translate(cx,cy);
  ctx.lineWidth=5.2;ctx.strokeStyle=C('#23262d',-0.1);ctx.beginPath();ctx.arc(0,0,R-2.6,0,TAU);ctx.stroke();
  ctx.lineWidth=1;ctx.strokeStyle=C('#3d424c',0,0.7);ctx.setLineDash([2.2,3.2]);ctx.lineDashOffset=-ang*R;ctx.beginPath();ctx.arc(0,0,R-1.2,0,TAU);ctx.stroke();ctx.setLineDash([]);
  ctx.lineWidth=2.2;ctx.strokeStyle=C('#cfd6de');ctx.beginPath();ctx.arc(0,0,R-6.6,0,TAU);ctx.stroke();
  ctx.lineWidth=0.9;ctx.strokeStyle=C('#e6ebf2',0,0.85*(1-blur*0.62));ctx.beginPath();
  for(let i=0;i<18;i++){const a=ang+i*TAU/18;ctx.moveTo(Math.cos(a)*3.2,Math.sin(a)*3.2);ctx.lineTo(Math.cos(a+0.14)*(R-7),Math.sin(a+0.14)*(R-7));}
  ctx.stroke();
  if(blur>0.05){ctx.strokeStyle=C('#ffffff',0,0.2*blur);ctx.lineWidth=1.3;for(let i=0;i<3;i++){const a=ang*0.33+i*TAU/3;ctx.beginPath();ctx.arc(0,0,R*0.62,a,a+1.1);ctx.stroke();ctx.beginPath();ctx.arc(0,0,R*0.4,a+0.5,a+1.4);ctx.stroke();}}
  const vx=Math.cos(ang)*(R-10),vy=Math.sin(ang)*(R-10);ctx.fillStyle=C('#f2c94c');ctx.fillRect(vx-1.5,vy-1.5,3,3);
  const rx=Math.cos(ang+2.1)*(R*0.55),ry=Math.sin(ang+2.1)*(R*0.55);ctx.fillStyle=C('#ff9f43');ctx.beginPath();ctx.ellipse(rx,ry,4.6,1.6,ang+2.1+PI/2,0,TAU);ctx.fill();
  ctx.fillStyle=C('#aab2bd');ctx.beginPath();ctx.arc(0,0,3.6,0,TAU);ctx.fill();
  ctx.restore();
}
function drawCrank(ctx,a,far){
  const px=Math.cos(a)*17,py=Math.sin(a)*17;
  ctx.lineCap='round';ctx.lineWidth=3.6;ctx.strokeStyle=C(far?'#7d8794':'#c9d0d9');ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(px,py);ctx.stroke();
  ctx.fillStyle=C(far?'#3a3f48':'#565c68');rr(ctx,px-8,py-2,16,4,1.5);ctx.fill();
  ctx.fillStyle=C('#f2c94c',0,0.9);ctx.fillRect(px-5,py-0.6,3,1.2);ctx.fillRect(px+2,py-0.6,3,1.2);
}
function drawBasket(ctx,t){
  const bx=64,by=-86,bw=27,bh=32;
  ctx.strokeStyle=C('#8d97a3');ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(61,-58);ctx.lineTo(55,-46);ctx.moveTo(57,-92);ctx.lineTo(67,-84);ctx.stroke();
  const n=Math.min(4,G.fish);
  for(let i=0;i<n;i++){const fx=bx+5+i*5.5,fy=by+2+Math.sin(t*3+i)*0.8;ctx.save();ctx.translate(fx,fy);ctx.rotate(-0.25+i*0.2+Math.sin(t*2.2+i)*0.06);
    ctx.fillStyle=C(i%2?'#6fb7e8':'#8fd0f5');ctx.beginPath();ctx.moveTo(0,-13);ctx.bezierCurveTo(4.5,-8,4.5,-1,0,4);ctx.bezierCurveTo(-4.5,-1,-4.5,-8,0,-13);ctx.closePath();ctx.fill();
    ctx.fillStyle=C('#3f8fd0');ctx.beginPath();ctx.moveTo(0,-13);ctx.lineTo(-4.5,-19);ctx.lineTo(0,-16.5);ctx.lineTo(4.5,-19);ctx.closePath();ctx.fill();ctx.restore();}
  ctx.fillStyle=C('#d2a566');rr(ctx,bx,by,bw,bh,3);ctx.fill();
  ctx.save();rr(ctx,bx,by,bw,bh,3);ctx.clip();
  ctx.strokeStyle=C('#a67c44',0,0.55);ctx.lineWidth=1;
  for(let y=by+4;y<by+bh;y+=4.5){ctx.beginPath();ctx.moveTo(bx,y);ctx.lineTo(bx+bw,y);ctx.stroke();}
  for(let x=bx+4;x<bx+bw;x+=5.5){ctx.beginPath();ctx.moveTo(x,by);ctx.lineTo(x,by+bh);ctx.stroke();}
  const g=ctx.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,'rgba(0,0,0,0.16)');g.addColorStop(0.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(255,255,255,0.14)');ctx.fillStyle=g;ctx.fillRect(bx,by,bw,bh);
  ctx.restore();
  ctx.fillStyle=C('#b98a4e');rr(ctx,bx-1.5,by-2,bw+3,5,2.4);ctx.fill();
}
function bikeBack(ctx,t){
  const R=36;
  drawCrank(ctx,B.crank+PI,true);
  drawWheel(ctx,-64,-2,B.wheel,B.blur);drawWheel(ctx,70,-2,B.wheel+0.7,B.blur);
  ctx.lineCap='round';ctx.lineWidth=3.2;ctx.strokeStyle=C('#f3ecdc');
  ctx.beginPath();ctx.arc(-64,-2,R+4.5,-3.55,-0.6);ctx.stroke();
  ctx.beginPath();ctx.arc(70,-2,R+4.5,-3.4,-0.85);ctx.stroke();
  ctx.lineWidth=1;ctx.strokeStyle=C('#aab2bd');
  ctx.beginPath();ctx.moveTo(-64,-2);ctx.lineTo(-64+Math.cos(-3.55)*(R+4.5),-2+Math.sin(-3.55)*(R+4.5));ctx.moveTo(70,-2);ctx.lineTo(70+Math.cos(-3.4)*(R+4.5),-2+Math.sin(-3.4)*(R+4.5));ctx.stroke();
  ctx.lineWidth=2.2;ctx.strokeStyle=C('#8d97a3');
  ctx.beginPath();ctx.moveTo(-42,-46);ctx.lineTo(-88,-46);ctx.moveTo(-46,-46);ctx.lineTo(-64,-2);ctx.moveTo(-82,-46);ctx.lineTo(-64,-2);ctx.moveTo(-42,-46);ctx.lineTo(-19,-58);ctx.stroke();
  ctx.fillStyle=C('#d8342c');rr(ctx,-93,-50,5,8,2);ctx.fill();
  const cr=11,cg=5.2;
  ctx.lineWidth=1.5;ctx.strokeStyle=C('#3d434d');ctx.beginPath();ctx.moveTo(0,-cr);ctx.lineTo(-64,-2-cg);ctx.moveTo(0,cr);ctx.lineTo(-64,-2+cg);ctx.stroke();
  ctx.setLineDash([2,2]);ctx.lineDashOffset=-B.chain;ctx.strokeStyle=C('#8d97a3');ctx.beginPath();ctx.moveTo(0,-cr);ctx.lineTo(-64,-2-cg);ctx.moveTo(0,cr);ctx.lineTo(-64,-2+cg);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle=C('#6f7885');ctx.beginPath();ctx.arc(-64,-2,cg,0,TAU);ctx.fill();
  const fc=C('#17a398'),fd=C('#0e7f77');
  tube(ctx,0,0,-64,-2,4.2,fd);tube(ctx,-17,-64,-64,-2,3.6,fd);
  tube(ctx,0,0,-17,-64,5.6,fc);tube(ctx,-17,-64,46,-68,5.6,fc);tube(ctx,0,0,52,-42,6,fc);tube(ctx,46,-74,52,-42,7,fc);
  ctx.lineCap='round';ctx.lineWidth=4.6;ctx.strokeStyle=fc;ctx.beginPath();ctx.moveTo(52,-42);ctx.quadraticCurveTo(58,-20,70,-2);ctx.stroke();
  gloss(ctx,0,0,-17,-64,1.5);gloss(ctx,-17,-64,46,-68,1.5);gloss(ctx,0,0,52,-42,1.6);gloss(ctx,52,-42,60,-22,1.3);
  tube(ctx,-17,-64,-21,-80,3.2,C('#c9d0d9'));
  ctx.fillStyle=C('#8a5a3c');ctx.beginPath();ctx.moveTo(-38,-84);ctx.bezierCurveTo(-38,-90,-30,-88,-22,-86.5);ctx.bezierCurveTo(-14,-85.5,-6,-86.5,-4,-82.5);ctx.bezierCurveTo(-6,-79.5,-16,-79,-24,-79);ctx.bezierCurveTo(-32,-79,-38,-80,-38,-84);ctx.closePath();ctx.fill();
  ctx.strokeStyle=C('#b98258',0,0.6);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-34,-86.4);ctx.quadraticCurveTo(-22,-85,-9,-84.4);ctx.stroke();
  tube(ctx,46,-74,44,-90,3.4,C('#c9d0d9'));
  ctx.lineCap='round';ctx.lineWidth=3.4;ctx.strokeStyle=C('#c9d0d9');ctx.beginPath();ctx.moveTo(44,-90);ctx.quadraticCurveTo(50,-93,57,-92);ctx.stroke();
  ctx.save();ctx.translate(24,-20);ctx.rotate(Math.atan2(-42,52));
  ctx.fillStyle=C('#f4f7fa');rr(ctx,-9,-12.5,18,7.5,3);ctx.fill();ctx.fillStyle=C('#2f8fe0');ctx.fillRect(-9,-11,18,2.6);rr(ctx,9,-11.9,4,6.3,1.5);ctx.fill();
  ctx.restore();
  ctx.fillStyle=C('#d8dde4');rr(ctx,87,-62,8,9.5,2.5);ctx.fill();ctx.fillStyle=C('#fff3c4');ctx.fillRect(93.6,-60.6,2,6.6);
  const bs=B.bellT>0?Math.sin(t*90)*0.8:0;
  ctx.fillStyle=C('#d8dde4');ctx.beginPath();ctx.arc(50+bs,-94.6,4.2,PI,0);ctx.closePath();ctx.fill();ctx.fillStyle=C('#8d97a3');ctx.fillRect(46.6+bs,-95.2,6.8,1.6);
  if(B.bellT>0){ctx.strokeStyle=C('#ffffff',0,0.8);ctx.lineWidth=0.9;ctx.beginPath();for(let i=0;i<3;i++){const a=-PI/2+(i-1)*0.5;ctx.moveTo(50+Math.cos(a)*6, -95+Math.sin(a)*6);ctx.lineTo(50+Math.cos(a)*9.5,-95+Math.sin(a)*9.5);}ctx.stroke();}
  drawBasket(ctx,t);
}
function bikeFront(ctx){
  const cr=11;
  ctx.save();ctx.translate(0,0);ctx.rotate(B.crank);
  ctx.lineWidth=1.6;ctx.strokeStyle=C('#8d97a3');ctx.setLineDash([1.4,1.7]);ctx.beginPath();ctx.arc(0,0,cr+0.8,0,TAU);ctx.stroke();ctx.setLineDash([]);
  ctx.lineWidth=2.2;ctx.strokeStyle=C('#c9d0d9');ctx.beginPath();ctx.arc(0,0,cr-0.6,0,TAU);ctx.stroke();
  ctx.lineWidth=1.5;ctx.strokeStyle=C('#c9d0d9');ctx.beginPath();for(let i=0;i<5;i++){const a=i*TAU/5;ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*(cr-1),Math.sin(a)*(cr-1));}ctx.stroke();
  ctx.restore();
  ctx.fillStyle=C('#e6ebf2');ctx.beginPath();ctx.arc(0,0,3,0,TAU);ctx.fill();
  drawCrank(ctx,B.crank,false);
}
function drawHeadlight(ctx){
  const n=P.n*(1-P.oc*0.6);if(n<0.05)return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const x0=95,y0=-56.5,L=270,w=50;
  let g=ctx.createLinearGradient(x0,y0,x0+L,y0);g.addColorStop(0,css([255,240,200],0.24*n));g.addColorStop(0.5,css([255,240,200],0.09*n));g.addColorStop(1,css([255,240,200],0));
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x0,y0-3);ctx.lineTo(x0+L,y0-w*0.45+20);ctx.lineTo(x0+L,y0+w*0.9+20);ctx.lineTo(x0,y0+3);ctx.closePath();ctx.fill();
  g=ctx.createLinearGradient(x0,y0,x0+L*0.8,y0);g.addColorStop(0,css([255,244,214],0.2*n));g.addColorStop(1,css([255,244,214],0));
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x0,y0-2);ctx.lineTo(x0+L*0.8,y0-w*0.12+10);ctx.lineTo(x0+L*0.8,y0+w*0.42+10);ctx.lineTo(x0,y0+2);ctx.closePath();ctx.fill();
  g=ctx.createRadialGradient(x0,y0,0,x0,y0,17);g.addColorStop(0,css([255,246,214],0.9*n));g.addColorStop(1,css([255,246,214],0));ctx.fillStyle=g;ctx.fillRect(x0-17,y0-17,34,34);
  ctx.save();ctx.translate(x0+150,46);ctx.scale(1,0.13);g=ctx.createRadialGradient(0,0,0,0,0,160);g.addColorStop(0,css([255,236,190],0.24*n));g.addColorStop(1,css([255,236,190],0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,160,0,TAU);ctx.fill();ctx.restore();
  g=ctx.createRadialGradient(-93,-46,0,-93,-46,15);g.addColorStop(0,css([255,70,60],0.75*n));g.addColorStop(1,css([255,70,60],0));ctx.fillStyle=g;ctx.fillRect(-108,-61,30,30);
  ctx.restore();
}
