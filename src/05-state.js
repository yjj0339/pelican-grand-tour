const G={t:0,dt:0.016,clock:{h:17.25,auto:true},dayLen:170,wx:{rain:0,snow:0,fog:0},wxT:'clear',wind:1,cruise:1,speed:240,boost:false,wheelie:false,wheelieT:0,wheelieLock:0,jumpQ:false,noHands:false,airT:0,fish:0,combo:0,comboT:0,nextFish:700,zoom:1,shake:0,ui:true,fwT:2,ltT:6,sound:false};
const view={W:1280,H:720,S:1,z:1,ax:640,ay:547,camX:0,camY:0,dpr:1};
const B={x:0,y:0,air:0,vy:0,ang:0,pitch:0,wheel:0,crank:0,crankV:4,chain:0,blur:0,onGround:true,bellT:0,lastTick:0};
const R={t:0,bob:0,lean:0,sway:0,bodyRot:0,headRot:0,headTilt:0,headDx:0,headDy:0,open:0,openT:0,pouch:16,pouchV:0,gulp:-1,blink:0,blinkT:2,wide:0,happy:0,wingSpread:0,flap:0,squash:0,squashV:0,hx:-14,hy:-88,speedN:0};
function sx(lx,p){return view.ax+(lx-view.camX*p)*view.S*view.z;}
function sy(ly,p){return view.ay+(ly-view.camY*(p===undefined?1:p))*view.S*view.z;}
function ground(x){return 26*Math.sin(x*0.0019+0.4)+14*Math.sin(x*0.0047+1.7)+5*Math.sin(x*0.0113+0.3);}
function horizonY(){return sy(-150,0);}
function l2w(lx,ly){const c=Math.cos(B.ang),s=Math.sin(B.ang);const px=lx+64,py=ly-34;return [B.x+px*c-py*s,B.y+px*s+py*c];}
function bodyPt(x,y){const c=Math.cos(R.bodyRot),s=Math.sin(R.bodyRot);const dx=x-R.hx,dy=y-R.hy;return [R.hx+dx*c-dy*s,R.hy+dx*s+dy*c+R.bob];}
function pxPerUnit(){return view.S*view.z;}
