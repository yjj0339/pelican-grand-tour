'use strict';
const TAU=Math.PI*2,PI=Math.PI;
const clamp=(v,a,b)=>v<a?a:(v>b?b:v);
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
function hash(n){const s=Math.sin(n*127.1+311.7)*43758.5453123;return s-Math.floor(s);}
function hash2(a,b){const s=Math.sin(a*127.1+b*311.7+74.7)*43758.5453123;return s-Math.floor(s);}
function rng(seed){let s=Math.imul((seed|0)+0x9e3779b9,2654435761)>>>0;if(!s)s=1;return function(){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
function vnoise(x){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(hash(i),hash(i+1),u);}
function fbm(x,o){let a=0.5,s=0,n=0,f=1;for(let i=0;i<o;i++){s+=a*vnoise(x*f);n+=a;a*=0.5;f*=2.03;}return s/n;}
const hexCache=new Map();
function hex(h){let c=hexCache.get(h);if(!c){const n=parseInt(h.slice(1),16);c=[(n>>16)&255,(n>>8)&255,n&255];hexCache.set(h,c);}return c;}
function mixc(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
function css(c,a){const r=clamp(c[0],0,255)|0,g=clamp(c[1],0,255)|0,b=clamp(c[2],0,255)|0;return a===undefined?'rgb('+r+','+g+','+b+')':'rgba('+r+','+g+','+b+','+(a<0?0:a>1?1:a).toFixed(3)+')';}
function mixHex(a,b,t){return css(mixc(hex(a),hex(b),t));}
let AMB=[1,1,1];
function C(h,k,a){const c=typeof h==='string'?hex(h):h;const m=1+(k||0);return css([c[0]*AMB[0]*m,c[1]*AMB[1]*m,c[2]*AMB[2]*m],a);}
function LC(h,haze,k,a){const c=typeof h==='string'?hex(h):h;const m=1+(k||0);return css(mixc([c[0]*AMB[0]*m,c[1]*AMB[1]*m,c[2]*AMB[2]*m],P.sf,haze),a);}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();}
function ell(ctx,x,y,rx,ry,rot){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,TAU);}
function ik2(ax,ay,bx,by,l1,l2,flip){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy);const m=l1+l2-0.01;if(d>m){dx*=m/d;dy*=m/d;d=m;}if(d<0.01)d=0.01;const a=(l1*l1-l2*l2+d*d)/(2*d);const h=Math.sqrt(Math.max(0,l1*l1-a*a));const ux=dx/d,uy=dy/d;return [ax+ux*a-uy*h*flip,ay+uy*a+ux*h*flip,ax+dx,ay+dy];}
function feather(ctx,x,y,ang,L,w,col,tip,edge){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(L*0.22,-w,L*0.78,-w*0.92,L,0);ctx.bezierCurveTo(L*0.78,w*0.92,L*0.22,w,0,0);ctx.closePath();ctx.fillStyle=col;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=0.8;ctx.stroke();}if(tip){ctx.beginPath();ctx.moveTo(L*0.6,-w*0.69);ctx.quadraticCurveTo(L*0.86,-w*0.74,L,0);ctx.quadraticCurveTo(L*0.86,w*0.74,L*0.6,w*0.69);ctx.closePath();ctx.fillStyle=tip;ctx.fill();}ctx.restore();}
function limb(ctx,a,b,w1,w2,steps,col){ctx.lineCap='round';ctx.strokeStyle=col;for(let i=0;i<steps;i++){const t0=i/steps,t1=(i+1)/steps,x0=a[0]+(b[0]-a[0])*t0,y0=a[1]+(b[1]-a[1])*t0,x1=a[0]+(b[0]-a[0])*t1,y1=a[1]+(b[1]-a[1])*t1;ctx.lineWidth=w1+(w2-w1)*((t0+t1)/2);ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();}}
