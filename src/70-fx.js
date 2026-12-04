const parts=[],pops=[],fishes=[];
function addP(o){if(parts.length<700){o.life0=o.life;parts.push(o);}}
function dust(x,y,n){for(let i=0;i<n;i++)addP({type:'dust',x:x+Math.random()*10-5,y:y,vx:-G.speed*0.22-Math.random()*60,vy:-12-Math.random()*46,g:0,life:0.55+Math.random()*0.45,r:3+Math.random()*4});}
function feathers(x,y,n){for(let i=0;i<n;i++)addP({type:'feather',x:x,y:y,vx:-40-Math.random()*90,vy:-90-Math.random()*120,g:150,drag:0.12,life:1.6+Math.random()*0.8,rot:Math.random()*TAU,vr:(Math.random()-0.5)*6,ph:Math.random()*TAU});}
function updParts(dt){
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;if(p.life<=0){parts.splice(i,1);continue;}p.vy+=(p.g||0)*dt;if(p.drag){const d=Math.pow(p.drag,dt);p.vx*=d;p.vy*=d;}p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.type==='feather'){p.rot+=p.vr*dt;p.vx+=Math.sin(G.t*3+p.ph)*40*dt;}}
}
function drawParts(ctx){
  const z=pxPerUnit();
  for(const p of parts){
    const x=sx(p.x,1),y=sy(p.y,1),k=p.life/p.life0;
    if(p.type==='dust'){const rd=(p.r+(1-k)*11)*z,dc=mixc([200,194,182],[70,80,110],1-P.day);const g=ctx.createRadialGradient(x,y,0,x,y,rd);g.addColorStop(0,css(dc,(0.12+0.2*P.day)*k));g.addColorStop(1,css(dc,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,rd,0,TAU);ctx.fill();}
    else if(p.type==='ring'){ctx.strokeStyle='rgba(222,236,250,'+(0.5*k)+')';ctx.lineWidth=1*z;ctx.beginPath();ctx.ellipse(x,y,(3+(1-k)*9)*z,(1.2+(1-k)*3)*z,0,0,TAU);ctx.stroke();}
    else if(p.type==='drop'){ctx.fillStyle='rgba(204,228,246,'+(0.7*k)+')';ctx.beginPath();ctx.arc(x,y,p.r*z,0,TAU);ctx.fill();}
    else if(p.type==='spark'){const s=p.r*z*(0.5+k);ctx.fillStyle=css(p.col,k);ctx.beginPath();ctx.moveTo(x,y-s*2);ctx.lineTo(x+s*0.5,y-s*0.5);ctx.lineTo(x+s*2,y);ctx.lineTo(x+s*0.5,y+s*0.5);ctx.lineTo(x,y+s*2);ctx.lineTo(x-s*0.5,y+s*0.5);ctx.lineTo(x-s*2,y);ctx.lineTo(x-s*0.5,y-s*0.5);ctx.closePath();ctx.fill();}
    else if(p.type==='feather'){ctx.save();ctx.translate(x,y);ctx.rotate(p.rot);ctx.fillStyle=C('#ffffff',0,Math.min(1,k*1.6)*0.95);ctx.beginPath();ctx.moveTo(-6*z,0);ctx.bezierCurveTo(-2*z,-2.6*z,3*z,-2.4*z,6*z,0);ctx.bezierCurveTo(3*z,2.4*z,-2*z,2.6*z,-6*z,0);ctx.closePath();ctx.fill();ctx.restore();}
  }
}
function mouthW(){const p=bodyPt(84,-176);return l2w(p[0],p[1]);}
function spawnFish(){const x=G.nextFish,high=Math.random()<0.38,h=high?255+Math.random()*60:115+Math.random()*65;fishes.push({x:x,by:ground(x)-h,y:ground(x)-h,ph:Math.random()*TAU,caught:false,ct:0,cx:0,cy:0});}
function updFish(dt){
  while(B.x+1500>G.nextFish){spawnFish();G.nextFish+=430+Math.random()*560;}
  const m=mouthW();
  for(let i=fishes.length-1;i>=0;i--){
    const f=fishes[i];
    if(f.x<B.x-420){fishes.splice(i,1);continue;}
    if(f.caught){f.ct+=dt;const k=Math.min(1,f.ct/0.13);f.x=lerp(f.cx,m[0],k);f.y=lerp(f.cy,m[1],k);if(f.ct>=0.13){fishes.splice(i,1);R.gulp=0;R.openT=0;}continue;}
    f.y=f.by+Math.sin(G.t*2.2+f.ph)*7;
    const dx=f.x-m[0],dy=f.y-m[1];
    if(dx<300&&dx>0&&Math.abs(dy)<130)R.openT=Math.max(R.openT,0.55);
    const bc=l2w(0,-122),bx=(f.x-bc[0])/66,by=(f.y-bc[1])/58;
    if(Math.hypot(dx,dy)<44||bx*bx+by*by<1){
      f.caught=true;f.cx=f.x;f.cy=f.y;G.fish++;G.combo=G.comboT>0?G.combo+1:1;G.comboT=3.2;R.openT=1;SFX.got();
      for(let k=0;k<10;k++)addP({type:'spark',x:f.x,y:f.y,vx:(Math.random()-0.5)*260,vy:(Math.random()-0.5)*260,g:0,drag:0.05,life:0.5+Math.random()*0.3,col:[255,236,150],r:2.2});
      addPop(sx(f.x,1),sy(f.y,1)-34*pxPerUnit(),G.combo>1?'连击 ×'+G.combo:'+1',G.combo>1?'#ffd84d':'#ffffff');
    }
  }
}
function drawFishItems(ctx,t){
  const z=pxPerUnit();
  for(const f of fishes){
    const x=sx(f.x,1),y=sy(f.y,1);const sc=f.caught?Math.max(0.2,1-f.ct/0.13):1;
    ctx.save();ctx.translate(x,y);
    const g=ctx.createRadialGradient(0,0,0,0,0,36*z);g.addColorStop(0,'rgba(255,244,190,0.5)');g.addColorStop(1,'rgba(255,244,190,0)');ctx.fillStyle=g;ctx.fillRect(-36*z,-36*z,72*z,72*z);
    ctx.rotate(-0.25+Math.sin(t*3+f.ph)*0.15);ctx.scale(z*0.9*sc,z*0.9*sc);
    const tw=Math.sin(t*14+f.ph)*4;
    ctx.fillStyle=C('#3f8fd0');ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(-26,-9+tw*0.3);ctx.lineTo(-22,0);ctx.lineTo(-26,9+tw*0.3);ctx.closePath();ctx.fill();
    ctx.fillStyle=C('#6fb7e8');ctx.beginPath();ctx.moveTo(-16,0);ctx.bezierCurveTo(-8,-11,9,-11,17,0);ctx.bezierCurveTo(9,10,-8,10,-16,0);ctx.closePath();ctx.fill();
    ctx.fillStyle=C('#e8f6ff',0,0.85);ctx.beginPath();ctx.moveTo(-12,2.5);ctx.bezierCurveTo(-4,9,7,9,14,2);ctx.bezierCurveTo(7,4.5,-4,4.5,-12,2.5);ctx.closePath();ctx.fill();
    ctx.fillStyle=C('#2f6fb0',0,0.5);ctx.fillRect(-4,-6.5,2,9);ctx.fillRect(2,-7,2,10);
    ctx.fillStyle='#12314a';ctx.beginPath();ctx.arc(9.5,-2.2,1.9,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(10.1,-2.8,0.6,0,TAU);ctx.fill();
    ctx.restore();
  }
}
const GULLS=[];{const r=rng(5);for(let i=0;i<6;i++)GULLS.push({ox:r()*1500,oy:-250-r()*160,ph:r()*TAU,sp:0.6+r()*0.5});}
function drawGulls(ctx,t){
  const z=pxPerUnit();
  for(const g of GULLS){
    let rel=(g.ox+B.x*0.1)%1500;if(rel<0)rel+=1500;const lx=view.camX+rel-260;const ly=g.oy+Math.sin(t*0.5*g.sp+g.ph*2)*16;
    const x=sx(lx,1),y=sy(ly,1),fl=Math.sin(t*7*g.sp+g.ph),s=(0.8+g.sp*0.3)*z;
    ctx.strokeStyle=C('#ffffff',0,0.95);ctx.lineWidth=2.2*s;ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();ctx.moveTo(x-13*s,y-4*s*fl-2*s);ctx.quadraticCurveTo(x-6*s,y-7*s*fl-3*s,x,y);ctx.quadraticCurveTo(x+6*s,y-7*s*fl-3*s,x+13*s,y-4*s*fl-2*s);ctx.stroke();
  }
}
const RAIN=[];{const r=rng(9);for(let i=0;i<440;i++)RAIN.push({x:r(),y:r(),s:0.6+r()*0.8,l:10+r()*16});}
function drawRain(ctx,dt){
  const k=G.wx.rain;if(k<0.02)return;const W=view.W,H=view.H,sl=0.16+G.wind*0.1;
  ctx.save();ctx.strokeStyle='rgba(210,228,245,'+(0.42*k)+')';ctx.lineWidth=1.4;ctx.lineCap='round';ctx.beginPath();
  for(const d of RAIN){d.y+=dt*1.5*d.s;d.x-=dt*1.5*d.s*sl*W/H;if(d.y>1.05){d.y-=1.1;d.x=Math.random()*1.2;}if(d.x<-0.1)d.x+=1.2;const x=d.x*W,y=d.y*H,L=d.l*d.s*view.S;ctx.moveTo(x,y);ctx.lineTo(x-L*sl*1.4,y-L);}
  ctx.stroke();ctx.restore();
  if(Math.random()<dt*60*k){const z=pxPerUnit();const x=view.camX+(Math.random()-0.5)*W/z;addP({type:'ring',x:x,y:ground(x)+Math.random()*38,vx:0,vy:0,life:0.32});}
  if(B.onGround&&G.speed>60&&Math.random()<dt*40*k){addP({type:'drop',x:B.x-2,y:B.y-4,vx:-G.speed*0.3-Math.random()*60,vy:-60-Math.random()*90,g:600,life:0.4,r:1.6});addP({type:'drop',x:B.x+134,y:B.y-4,vx:-G.speed*0.3-Math.random()*60,vy:-60-Math.random()*90,g:600,life:0.4,r:1.6});}
}
const SNOW=[];{const r=rng(19);for(let i=0;i<380;i++)SNOW.push({x:r(),y:r(),s:0.4+r()*0.9,p:r()*TAU});}
function drawSnow(ctx,dt,t){
  const k=G.wx.snow;if(k<0.02)return;const W=view.W,H=view.H;
  ctx.save();
  for(const d of SNOW){d.y+=dt*0.22*d.s;d.x-=dt*0.05*d.s+Math.sin(t*1.3+d.p)*0.0006;if(d.y>1.03){d.y-=1.06;d.x=Math.random();}if(d.x<-0.02)d.x+=1.02;ctx.fillStyle='rgba(255,255,255,'+(0.85*k*(0.35+d.s*0.45))+')';ctx.beginPath();ctx.arc(d.x*W,d.y*H,(0.7+d.s*1.9)*view.S,0,TAU);ctx.fill();}
  ctx.restore();
}
function drawFog(ctx,t){
  const k=G.wx.fog;if(k<0.02)return;const W=view.W,H=view.H,z=pxPerUnit();const c=mixc(P.sf,[255,255,255],0.5);
  ctx.save();
  for(let i=0;i<6;i++){const y=horizonY()+(i-1.5)*40*z;const x=((i*0.37+t*0.012*(1+i*0.4))%1.4-0.2)*W;ctx.save();ctx.translate(x,y);ctx.scale(1,0.2);const g=ctx.createRadialGradient(0,0,0,0,0,W*0.45);g.addColorStop(0,css(c,0.4*k));g.addColorStop(1,css(c,0));ctx.fillStyle=g;ctx.fillRect(-W*0.45,-W*0.45,W*0.9,W*0.9);ctx.restore();}
  ctx.fillStyle=css(c,0.24*k);ctx.fillRect(0,0,W,H);ctx.restore();
}
const FWS=[],FWC=[[255,120,120],[255,196,90],[120,220,255],[190,150,255],[140,255,170],[255,255,255],[255,140,210]];
function launchFW(){FWS.push({x:view.W*(0.1+Math.random()*0.8),y:horizonY()+4,vy:-view.H*(0.5+Math.random()*0.22),ty:horizonY()-view.H*(0.14+Math.random()*0.26),col:FWC[Math.floor(Math.random()*FWC.length)],col2:FWC[Math.floor(Math.random()*FWC.length)],parts:null,tr:[],age:0});}
function updFW(dt){
  const g=view.H*0.42;
  for(let i=FWS.length-1;i>=0;i--){
    const f=FWS[i];
    if(!f.parts){
      f.y+=f.vy*dt;f.vy+=g*dt;f.tr.push(f.x,f.y);if(f.tr.length>14)f.tr.splice(0,2);
      if(f.y<=f.ty||f.vy>-40){const z=pxPerUnit();f.parts=[];const n=150+Math.floor(Math.random()*60),sp=(200+Math.random()*110)*z;
        for(let k=0;k<n;k++){const a=Math.random()*TAU,v=sp*(0.3+Math.random()*0.7);f.parts.push({x:f.x,y:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1.3+Math.random()*1.0,l0:0,col:Math.random()<0.25?f.col2:f.col});}
        for(const p of f.parts)p.l0=p.life;f.age=0;SFX.fw();}
    }else{let alive=0;f.age+=dt;for(const p of f.parts){if(p.life<=0)continue;alive++;p.life-=dt;p.vy+=g*0.55*dt;const d=Math.pow(0.28,dt);p.vx*=d;p.vy*=d;p.x+=p.vx*dt;p.y+=p.vy*dt;}if(!alive)FWS.splice(i,1);}
  }
  if(FWS.length>5)FWS.splice(0,FWS.length-5);
}
function drawFW(ctx){
  if(!FWS.length)return;const hz=horizonY(),S=view.S;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(const f of FWS){
    if(!f.parts){ctx.strokeStyle=css([255,220,160],0.8);ctx.lineWidth=1.6*S;ctx.beginPath();for(let i=0;i<f.tr.length;i+=2){if(i===0)ctx.moveTo(f.tr[i],f.tr[i+1]);else ctx.lineTo(f.tr[i],f.tr[i+1]);}ctx.stroke();
      const g=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,10*S);g.addColorStop(0,css([255,230,180],0.9));g.addColorStop(1,css([255,230,180],0));ctx.fillStyle=g;ctx.fillRect(f.x-12,f.y-12,24,24);continue;}
    const bk={};let lsum=0;
    for(const p of f.parts){if(p.life<=0)continue;const k=p.life/p.l0;lsum+=k;const tw=k<0.45&&Math.random()<0.5;const b=Math.min(3,Math.floor(k*4));const key=(p.col===f.col?'a':'b')+b+(tw?'t':'n');(bk[key]||(bk[key]=[])).push(p);}
    for(const key in bk){const arr=bk[key],b=+key[1],kk=(b+0.5)/4,cc=key[0]==='a'?f.col:f.col2;ctx.strokeStyle=css(cc,0.95*kk*(key[2]==='t'?0.3:1));ctx.lineWidth=(1.6+2.2*kk)*S;ctx.beginPath();for(const p of arr){ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*0.04,p.y-p.vy*0.04);}ctx.stroke();}
    const kk=clamp(lsum/f.parts.length*2.2,0,1);
    if(f.age<0.3){const fa=1-f.age/0.3;const g3=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,90*S);g3.addColorStop(0,css([255,255,255],0.85*fa));g3.addColorStop(0.3,css(f.col,0.4*fa));g3.addColorStop(1,css(f.col,0));ctx.fillStyle=g3;ctx.fillRect(f.x-90*S,f.y-90*S,180*S,180*S);}
    const g=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,170*S);g.addColorStop(0,css(f.col,0.24*kk));g.addColorStop(1,css(f.col,0));ctx.fillStyle=g;ctx.fillRect(f.x-170*S,f.y-170*S,340*S,340*S);
    const ry=hz+(hz-f.y)*0.32;const g2=ctx.createRadialGradient(0,0,0,0,0,120*S);g2.addColorStop(0,css(f.col,0.22*kk));g2.addColorStop(1,css(f.col,0));ctx.save();ctx.translate(f.x,ry);ctx.scale(1,0.28);ctx.fillStyle=g2;ctx.fillRect(-120*S,-120*S,240*S,240*S);ctx.restore();
  }
  ctx.restore();
}
const LT={t:-1,pts:null};
function strike(){
  const x=view.W*(0.15+Math.random()*0.7),y=horizonY()+30*pxPerUnit();const pts=[[x,0],[x+(Math.random()-0.5)*220,y]];
  for(let it=0;it<5;it++){const np=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];np.push([(a[0]+b[0])/2+(Math.random()-0.5)*64*(1-it*0.12),(a[1]+b[1])/2],b);}pts.length=0;pts.push.apply(pts,np);}
  LT.pts=pts;LT.t=0;SFX.thunder();
}
function updLightning(dt){if(G.wx.rain>0.5){G.ltT-=dt;if(G.ltT<=0){G.ltT=5+Math.random()*10;strike();}}if(LT.t>=0){LT.t+=dt;if(LT.t>0.75)LT.t=-1;}}
function drawLightning(ctx){
  if(LT.t<0)return;const k=LT.t<0.1?1:(LT.t<0.18?0.25:(LT.t<0.28?0.7:Math.max(0,0.5-(LT.t-0.28)*1.3)));if(k<=0)return;
  ctx.fillStyle='rgba(225,235,255,'+(0.32*k)+')';ctx.fillRect(0,0,view.W,view.H);
  if(LT.pts&&LT.t<0.42){ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(240,245,255,'+(0.95*k)+')';ctx.lineWidth=2.2*view.S;ctx.lineJoin='round';ctx.shadowColor='#bcd0ff';ctx.shadowBlur=18;ctx.beginPath();for(let i=0;i<LT.pts.length;i++){if(i)ctx.lineTo(LT.pts[i][0],LT.pts[i][1]);else ctx.moveTo(LT.pts[i][0],LT.pts[i][1]);}ctx.stroke();ctx.restore();}
}
const SL=[];{const r=rng(23);for(let i=0;i<46;i++)SL.push({x:r(),y:r(),l:70+r()*190,s:0.5+r()});}
function drawSpeedLines(ctx,dt){
  const k=clamp((G.speed-380)/260,0,1);if(k<0.03)return;const W=view.W,H=view.H;
  ctx.save();ctx.strokeStyle='rgba(255,255,255,'+(0.3*k)+')';ctx.lineWidth=1.6;ctx.lineCap='round';ctx.beginPath();
  for(const s of SL){s.x-=dt*(1.4+s.s)*k;if(s.x<-0.2)s.x+=1.3;const y=s.y*H;ctx.moveTo(s.x*W,y);ctx.lineTo(s.x*W+s.l*k*W/1400,y);}
  ctx.stroke();ctx.restore();
}
function addPop(x,y,text,col){pops.push({x:x,y:y,text:text,col:col,life:1.1});}
function updPops(dt){for(let i=pops.length-1;i>=0;i--){pops[i].life-=dt;pops[i].y-=dt*46;if(pops[i].life<=0)pops.splice(i,1);}}
function drawPops(ctx){
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  for(const p of pops){const k=clamp(p.life/1.1,0,1),sc=1+(1-k)*0.25;ctx.globalAlpha=Math.min(1,k*2.2);ctx.font='700 '+(22*view.S*sc)+'px -apple-system,"PingFang SC","Microsoft YaHei",sans-serif';ctx.lineWidth=4*view.S;ctx.lineJoin='round';ctx.strokeStyle='rgba(10,20,50,0.5)';ctx.strokeText(p.text,p.x,p.y);ctx.fillStyle=p.col;ctx.fillText(p.text,p.x,p.y);}
  ctx.restore();
}
const grainCv=document.createElement('canvas');grainCv.width=grainCv.height=160;
{const c=grainCv.getContext('2d'),im=c.createImageData(160,160),r=rng(3);for(let i=0;i<im.data.length;i+=4){const v=128+(r()-0.5)*96;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}c.putImageData(im,0,0);}
let grainPat=null;
function drawPost(ctx){
  const W=view.W,H=view.H;
  const g=ctx.createRadialGradient(W/2,H*0.52,Math.min(W,H)*0.36,W/2,H*0.52,Math.max(W,H)*0.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(8,10,24,0.36)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  if(!grainPat)grainPat=ctx.createPattern(grainCv,'repeat');
  ctx.save();ctx.globalAlpha=0.05;ctx.globalCompositeOperation='overlay';ctx.translate(-Math.floor(Math.random()*160),-Math.floor(Math.random()*160));ctx.fillStyle=grainPat;ctx.fillRect(0,0,W+160,H+160);ctx.restore();
}
