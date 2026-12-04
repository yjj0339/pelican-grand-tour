const cv=document.getElementById('stage'),ctx=cv.getContext('2d');
function resize(){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  const W=Math.max(300,cv.clientWidth||window.innerWidth),H=Math.max(300,cv.clientHeight||window.innerHeight);
  view.W=W;view.H=H;view.dpr=dpr;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  const portrait=H>W*1.06;view.portrait=portrait;
  const short=!portrait&&H<500;
  view.S=clamp(portrait?Math.min(H/640,W/420):(short?Math.min(H/560,W/760):Math.min(H/680,W/900)),0.5,2.8);
  view.ay=H*(portrait?(H<640?0.752:0.795):0.775);view.ax=W*0.5;view.bxFrac=portrait?0.4:0.36;
  document.documentElement.style.setProperty('--dockh',(document.getElementById('dock').offsetHeight||60)+'px');
}
function ringBell(){B.bellT=0.45;SFX.bell();}
function squawk(){R.openT=1;R.headTilt=-0.55;R.blink=0;const p=l2w(20,-150);feathers(p[0],p[1],2);SFX.squawk();}
function update(dt){
  G.dt=dt;G.t+=dt;
  if(G.clock.auto)G.clock.h=(G.clock.h+dt*24/G.dayLen)%24;
  const wx=G.wx,tt=G.wxT;
  wx.rain+=((tt==='rain'?1:0)-wx.rain)*Math.min(1,dt*0.9);wx.snow+=((tt==='snow'?1:0)-wx.snow)*Math.min(1,dt*0.9);wx.fog+=((tt==='fog'?1:0)-wx.fog)*Math.min(1,dt*0.9);
  const oc=clamp(Math.max(wx.rain*0.82,wx.fog*0.72,wx.snow*0.72),0,0.9);computePalette(G.clock.h,oc);
  G.wind=1+wx.rain*0.9+wx.snow*0.3;
  const cruise=240*G.cruise;const target=(G.boost?Math.max(cruise*2.1,520):cruise)*(1-0.14*wx.snow)*(1-0.08*wx.rain);
  G.speed+=(target-G.speed)*Math.min(1,dt*(G.boost?2.2:1.5));
  B.x+=G.speed*dt;B.wheel+=G.speed*dt/36;B.chain+=G.speed*dt*0.25;
  const coast=G.boost||G.speed<30;B.crankV+=(coast?0:Math.min(G.speed/72,10.5)-B.crankV)*Math.min(1,dt*4);B.crank+=B.crankV*dt;
  if(B.crankV>0.5){const ph=Math.floor(B.crank/PI);if(ph!==B.lastTick){B.lastTick=ph;SFX.tick();}}
  B.blur=clamp((G.speed-200)/380,0,1);R.speedN=clamp(G.speed/500,0,1.4);B.bellT=Math.max(0,B.bellT-dt);
  if(B.onGround){
    B.air=0;B.vy=0;
    if(G.jumpQ){G.jumpQ=false;B.onGround=false;B.vy=640;G.airT=0;R.squashV=-2.4;SFX.jump();dust(B.x,B.y,4);}
  }else{
    B.vy-=1500*dt;B.air+=B.vy*dt;G.airT+=dt;
    if(B.air<=0){
      B.air=0;B.vy=0;B.onGround=true;R.squashV=3.2;G.shake=7;SFX.land();dust(B.x,B.y,7);dust(B.x+134,ground(B.x+134),5);
      if(G.airT>0.45){const p=l2w(10,-140);feathers(p[0],p[1],2);addPop(sx(B.x+67,1),sy(B.y,1)-78*pxPerUnit(),'完美落地','#ffffff');}
    }
  }
  if(G.wheelieLock>0)G.wheelieLock-=dt;
  const wheelieOn=G.wheelie&&B.onGround&&G.wheelieLock<=0;
  if(wheelieOn){G.wheelieT+=dt;if(G.wheelieT>3.4){G.wheelieLock=1.1;G.wheelieT=0;}}else G.wheelieT=Math.max(0,G.wheelieT-dt*2);
  let pT=0;if(wheelieOn&&G.wheelieT<3.4)pT=-0.52-Math.sin(G.t*9)*0.02;else if(!B.onGround)pT=clamp(-B.vy/1500,-0.2,0.18);
  B.pitch+=(pT-B.pitch)*Math.min(1,dt*(B.onGround?7:5));
  B.ang=Math.atan2(ground(B.x+134)-ground(B.x),134)+B.pitch;B.y=ground(B.x)-B.air;
  G.noHands=!B.onGround&&G.wheelie;
  R.t+=dt;const ped=clamp(B.crankV/6,0,1);
  R.bob=Math.sin(B.crank*2)*1.8*ped;R.lean+=((G.boost?1:0)-R.lean)*Math.min(1,dt*5);R.sway=Math.sin(B.crank)*0.03*ped;
  R.bodyRot=R.lean*0.30+R.sway;R.headRot=R.lean*0.26+R.headTilt;R.headTilt+=(0-R.headTilt)*Math.min(1,dt*4.5);
  R.open+=(R.openT-R.open)*Math.min(1,dt*18);R.openT=Math.max(0,R.openT-dt*2.4);
  const pTarget=15+3*Math.sin(B.crank*2+1)*ped+(R.gulp>=0?16*Math.sin(PI*clamp(R.gulp*2.2,0,1)):0)+R.open*5;
  R.pouchV+=((pTarget-R.pouch)*90-R.pouchV*9)*dt;R.pouch+=R.pouchV*dt;
  if(R.gulp>=0){R.gulp+=dt*1.9;if(R.gulp>1)R.gulp=-1;}
  R.blinkT-=dt;if(R.blinkT<0){R.blinkT=2+Math.random()*3.5;R.blink=1;}R.blink=Math.max(0,R.blink-dt*7);
  R.wide+=((B.onGround?0:1)-R.wide)*Math.min(1,dt*8);R.happy+=((G.boost?1:0)-R.happy)*Math.min(1,dt*6);
  R.wingSpread+=((G.noHands?1:0)-R.wingSpread)*Math.min(1,dt*7);if(R.wingSpread>0.05)R.flap+=dt*12;
  R.squashV+=(-R.squash*160-R.squashV*14)*dt;R.squash+=R.squashV*dt;
  if(B.onGround&&G.speed>150&&Math.random()<dt*(G.boost?26:7))dust(B.x-2,B.y,1);
  if(G.boost&&Math.random()<dt*9){const p=l2w(34,-196);addP({type:'drop',x:p[0]+Math.random()*10,y:p[1],vx:-G.speed*0.4,vy:-60-Math.random()*60,g:500,life:0.45,r:1.8});}
  updFish(dt);updParts(dt);updPops(dt);updScarf(dt);updShoot(dt);updDolphins(dt);updFW(dt);updLightning(dt);
  G.comboT=Math.max(0,G.comboT-dt);
  if(P.n>0.55&&oc<0.3){G.fwT-=dt;if(G.fwT<=0){G.fwT=1.5+Math.random()*3;launchFW();if(Math.random()<0.35)launchFW();}}
  G.shake=Math.max(0,G.shake-dt*26);
  const z=pxPerUnit();const lead=(view.ax-view.W*(view.bxFrac||0.36))/z+(G.speed-240)*0.1;
  view.camX=B.x+lead;view.camY+=(ground(B.x+67)*0.62-B.air*0.62-view.camY)*Math.min(1,dt*(B.onGround?2.6:7));
  view.z+=(G.zoom*(G.boost?0.94:1)-view.z)*Math.min(1,dt*3);
  auUpdate();
}
function render(){
  ctx.setTransform(view.dpr,0,0,view.dpr,0,0);const t=G.t;
  ctx.save();if(G.shake>0.2)ctx.translate((Math.random()-0.5)*G.shake,(Math.random()-0.5)*G.shake);
  drawSky(ctx);drawStars(ctx,t);drawMoon(ctx);drawSun(ctx,t);drawShoot(ctx);
  drawClouds(ctx,t,0);drawBalloons(ctx,t);drawClouds(ctx,t,1);
  drawMountains(ctx);drawSea(ctx,t);drawGlitter(ctx,t);drawLighthouse(ctx,t);drawBoats(ctx,t);drawDolphins(ctx);
  drawFW(ctx);
  drawMidShore(ctx,t);drawHeadlands(ctx);
  drawClouds(ctx,t,2);
  drawProps(ctx,t);drawRoad(ctx,t);drawLights(ctx);
  drawFishItems(ctx,t);
  drawShadow(ctx);drawRider(ctx,t);drawScarf(ctx);
  drawGulls(ctx,t);drawParts(ctx);drawPops(ctx);
  drawForeground(ctx,t);
  ctx.restore();
  drawSpeedLines(ctx,G.dt);drawRain(ctx,G.dt);drawSnow(ctx,G.dt,t);drawFog(ctx,t);drawLightning(ctx);
  drawPost(ctx);
}
const $=function(id){return document.getElementById(id);};
let hudN=0;
function updHud(){
  $('vSpeed').textContent=Math.round(G.speed*0.12);$('vDist').textContent=(B.x*0.12/3600).toFixed(2);$('vFish').textContent=G.fish;
  const h=G.clock.h,hh=Math.floor(h)%24,mm=Math.floor((h-Math.floor(h))*60);
  $('vTime').textContent=(hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm;if(G.clock.auto)$('sTime').value=h;
}
function setWx(w){G.wxT=w;document.querySelectorAll('#segWx button').forEach(function(b){b.classList.toggle('on',b.dataset.w===w);});}
function setAuto(a){G.clock.auto=a;$('bAuto').classList.toggle('on',a);}
function toggleUI(v){G.ui=v===undefined?!G.ui:v;document.body.classList.toggle('ui-hidden',!G.ui);}
function photo(){render();const a=document.createElement('a');a.download='pelican-'+Date.now()+'.png';a.href=cv.toDataURL('image/png');a.click();}
function fullscreen(){if(!document.fullscreenElement){if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen();}else if(document.exitFullscreen)document.exitFullscreen();}
function toggleSound(){const on=auToggle();G.sound=on;$('bSound').classList.toggle('on',on);$('iSoundOn').style.display=on?'':'none';$('iSoundOff').style.display=on?'none':'';}
function syncSpeed(){$('sSpeed').value=G.cruise;}
function hold(el,on,off){el.addEventListener('pointerdown',function(e){e.preventDefault();on();el.classList.add('hold');});['pointerup','pointerleave','pointercancel'].forEach(function(ev){el.addEventListener(ev,function(){if(off)off();el.classList.remove('hold');});});}
function wire(){
  window.addEventListener('resize',resize);
  window.addEventListener('orientationchange',function(){setTimeout(resize,180);setTimeout(resize,420);});
  if(window.visualViewport){let vvT=0;window.visualViewport.addEventListener('resize',function(){clearTimeout(vvT);vvT=setTimeout(resize,160);});}
  if(window.ResizeObserver){new ResizeObserver(function(){document.documentElement.style.setProperty('--dockh',($('dock').offsetHeight||60)+'px');}).observe($('dock'));}
  $('sTime').addEventListener('input',function(){G.clock.h=parseFloat(this.value)%24;setAuto(false);updHud();});
  $('bAuto').addEventListener('click',function(){setAuto(!G.clock.auto);});
  document.querySelectorAll('#segWx button').forEach(function(b){b.addEventListener('click',function(){setWx(b.dataset.w);});});
  $('sSpeed').addEventListener('input',function(){G.cruise=parseFloat(this.value);});
  $('bJump').addEventListener('pointerdown',function(e){e.preventDefault();G.jumpQ=true;});
  hold($('bBoost'),function(){G.boost=true;},function(){G.boost=false;});
  hold($('bWheel'),function(){G.wheelie=true;},function(){G.wheelie=false;});
  $('bBell').addEventListener('click',function(){ringBell();});
  $('bSquawk').addEventListener('click',function(){squawk();});
  $('bSound').addEventListener('click',toggleSound);
  $('bPhoto').addEventListener('click',photo);
  $('bFull').addEventListener('click',fullscreen);
  $('bHide').addEventListener('click',function(){toggleUI();});
  cv.addEventListener('pointerdown',function(e){const z=pxPerUnit(),c=l2w(10,-130);if(Math.hypot(e.clientX-sx(c[0],1),e.clientY-sy(c[1],1))<150*z)squawk();else G.jumpQ=true;});
  cv.addEventListener('wheel',function(e){e.preventDefault();G.zoom=clamp(G.zoom*(e.deltaY<0?1.08:0.93),0.7,2.4);},{passive:false});
  window.addEventListener('keydown',function(e){
    const k=e.key.toLowerCase();if(e.repeat)return;
    if(k===' '||k==='arrowup'){G.jumpQ=true;e.preventDefault();}
    else if(k==='shift')G.boost=true;
    else if(k==='w')G.wheelie=true;
    else if(k==='arrowright'||k==='d'){G.cruise=clamp(G.cruise+0.15,0.2,2.2);syncSpeed();}
    else if(k==='arrowleft'||k==='a'){G.cruise=clamp(G.cruise-0.15,0.2,2.2);syncSpeed();}
    else if(k==='b')ringBell();
    else if(k==='q')squawk();
    else if(k==='h')toggleUI();
    else if(k==='p')photo();
    else if(k==='f')fullscreen();
    else if(k==='m')toggleSound();
    else if(k==='t')setAuto(!G.clock.auto);
    else if(k==='1')setWx('clear');else if(k==='2')setWx('rain');else if(k==='3')setWx('snow');else if(k==='4')setWx('fog');
    else if(k==='['){G.clock.h=(G.clock.h+23)%24;setAuto(false);updHud();}
    else if(k===']'){G.clock.h=(G.clock.h+1)%24;setAuto(false);updHud();}
  });
  window.addEventListener('keyup',function(e){const k=e.key.toLowerCase();if(k==='shift')G.boost=false;else if(k==='w')G.wheelie=false;});
  window.addEventListener('blur',function(){G.boost=false;G.wheelie=false;});
  document.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){b.blur();});});
  setTimeout(function(){const t=$('title');if(t)t.remove();},5200);
  setTimeout(function(){const h=$('hint');if(h)h.classList.add('gone');},9000);
}
let last=performance.now();
function frame(ts){const dt=Math.min(0.05,Math.max(0.001,(ts-last)/1000));last=ts;update(dt);render();if(++hudN%6===0)updHud();requestAnimationFrame(frame);}
resize();computePalette(G.clock.h,0);wire();updScarf(0.016);updHud();requestAnimationFrame(function(ts){last=ts;resize();requestAnimationFrame(frame);});
window.__pelican={G:G,B:B,R:R,view:view,update:update,render:render,setWx:setWx,setAuto:setAuto};
