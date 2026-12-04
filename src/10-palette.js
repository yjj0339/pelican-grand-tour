const KEYS=[
{h:0,t:'#05070f',m:'#0b1230',b:'#1a2347',sun:'#cfd8ff',cl:'#2a3358',cd:'#141a33',sf:'#1c2748',sn:'#0a1226',f1:'#141c3a',f2:'#101830',amb:[.30,.36,.60],n:1,fa:.30},
{h:4.6,t:'#0a1026',m:'#1d2a55',b:'#5a4a6e',sun:'#cfd8ff',cl:'#4a4a72',cd:'#232a4d',sf:'#3a3a63',sn:'#141c38',f1:'#232a4d',f2:'#1a2140',amb:[.38,.42,.64],n:.85,fa:.34},
{h:6.2,t:'#2b4a8c',m:'#e88e6a',b:'#ffd27a',sun:'#fff0b0',cl:'#ffd9a8',cd:'#b06a78',sf:'#f0b080',sn:'#3a4a78',f1:'#8a6a8a',f2:'#6a5a7c',amb:[.86,.74,.72],n:.12,fa:.40},
{h:7.6,t:'#3f8fe0',m:'#8cc4f0',b:'#d8eefa',sun:'#fff6d0',cl:'#ffffff',cd:'#c6d6ea',sf:'#9fd0ee',sn:'#2f7fb8',f1:'#9fb8d8',f2:'#7fa0c8',amb:[1,.98,.95],n:0,fa:.30},
{h:12,t:'#2f86e6',m:'#7fc0f4',b:'#cfeaf8',sun:'#ffffff',cl:'#ffffff',cd:'#d0dcee',sf:'#a6d8f2',sn:'#1f78c0',f1:'#a9c2de',f2:'#86a8cf',amb:[1,1,1],n:0,fa:.26},
{h:16.4,t:'#3a86dc',m:'#93c4ec',b:'#f2e6c8',sun:'#fff2c0',cl:'#fff6e0',cd:'#d4cdd0',sf:'#c4d8e0',sn:'#2a78b4',f1:'#b0bcd0',f2:'#8c9cc0',amb:[1,.96,.88],n:0,fa:.30},
{h:18,t:'#3b5fae',m:'#f0905a',b:'#ffc76a',sun:'#ffd070',cl:'#ffc48a',cd:'#a85a70',sf:'#f6b070',sn:'#3c4f86',f1:'#96708e',f2:'#6e5680',amb:[1,.80,.62],n:.06,fa:.38},
{h:19,t:'#2a2f6e',m:'#c0507a',b:'#ff9a5a',sun:'#ff8a4a',cl:'#ff9a78',cd:'#6a3a6a',sf:'#d8786a',sn:'#2a2f66',f1:'#5c3f6e',f2:'#43305e',amb:[.80,.58,.60],n:.32,fa:.40},
{h:20.2,t:'#0e1440',m:'#3a2f6a',b:'#a05a78',sun:'#ff8a6a',cl:'#7a5a8a',cd:'#2a2550',sf:'#5a4a7a',sn:'#161c44',f1:'#2c2752',f2:'#201e44',amb:[.48,.46,.68],n:.8,fa:.36},
{h:22,t:'#060914',m:'#0c1434',b:'#1c264c',sun:'#cfd8ff',cl:'#2c355c',cd:'#151b36',sf:'#1e294c',sn:'#0b1328',f1:'#151d3c',f2:'#101832',amb:[.30,.36,.60],n:1,fa:.32}
];
const P={t:[0,0,0],m:[0,0,0],b:[0,0,0],sun:[255,255,255],cl:[255,255,255],cd:[200,200,200],sf:[0,0,0],sn:[0,0,0],f1:[0,0,0],f2:[0,0,0],amb:[1,1,1],n:0,fa:.3,oc:0,day:1};
const COLK=['t','m','b','sun','cl','cd','sf','sn','f1','f2'];
for(const k of KEYS)for(const f of COLK)k[f]=hex(k[f]);
function grayOf(c){const l=c[0]*0.3+c[1]*0.59+c[2]*0.11;return [l*0.9+8,l*0.95+10,l*1.04+14];}
function computePalette(h,oc){
  let i=0;while(i<KEYS.length-1&&KEYS[i+1].h<=h)i++;
  const a=KEYS[i],b=KEYS[(i+1)%KEYS.length];let span=(b.h-a.h+24)%24;if(span<=0)span=24;const d=(h-a.h+24)%24;const t=ease(clamp(d/span,0,1));
  for(const f of COLK){let c=mixc(a[f],b[f],t);if(oc>0){c=mixc(c,grayOf(c),oc*0.82);if(f==='cl'||f==='cd')c=mixc(c,[c[0]*0.72,c[1]*0.75,c[2]*0.8],oc*0.8);}P[f]=c;}
  let amb=mixc(a.amb,b.amb,t);
  if(oc>0){const l=amb[0]*0.3+amb[1]*0.59+amb[2]*0.11;amb=mixc(amb,[l*0.86,l*0.9,l*0.97],oc*0.85);const dim=1-oc*0.16;amb=[amb[0]*dim,amb[1]*dim,amb[2]*dim];}
  P.amb=amb;AMB=amb;P.n=lerp(a.n,b.n,t)*(1-oc*0.92);P.fa=lerp(a.fa,b.fa,t);P.oc=oc;
  P.day=clamp((amb[0]+amb[1]+amb[2])/3,0,1);
}
