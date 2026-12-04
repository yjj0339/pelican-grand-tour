const AU={ctx:null,on:false,master:null,noise:null,windG:null,windF:null,rainG:null};
function auInit(){
  if(AU.ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const c=AU.ctx=new AC();
  AU.master=c.createGain();AU.master.gain.value=0;AU.master.connect(c.destination);
  const len=c.sampleRate*2,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;AU.noise=buf;
  const ws=c.createBufferSource();ws.buffer=buf;ws.loop=true;const wf=c.createBiquadFilter();wf.type='bandpass';wf.frequency.value=500;wf.Q.value=0.6;AU.windG=c.createGain();AU.windG.gain.value=0;ws.connect(wf);wf.connect(AU.windG);AU.windG.connect(AU.master);ws.start();AU.windF=wf;
  const ss=c.createBufferSource();ss.buffer=buf;ss.loop=true;ss.playbackRate.value=0.6;const sf=c.createBiquadFilter();sf.type='lowpass';sf.frequency.value=420;const sg=c.createGain();sg.gain.value=0.05;const lfo=c.createOscillator();lfo.frequency.value=0.13;const lg=c.createGain();lg.gain.value=0.04;lfo.connect(lg);lg.connect(sg.gain);ss.connect(sf);sf.connect(sg);sg.connect(AU.master);ss.start();lfo.start();
  const rs=c.createBufferSource();rs.buffer=buf;rs.loop=true;rs.playbackRate.value=1.4;const rf=c.createBiquadFilter();rf.type='highpass';rf.frequency.value=1800;AU.rainG=c.createGain();AU.rainG.gain.value=0;rs.connect(rf);rf.connect(AU.rainG);AU.rainG.connect(AU.master);rs.start();
}
function auToggle(){auInit();if(!AU.ctx)return false;AU.on=!AU.on;if(AU.on)AU.ctx.resume();AU.master.gain.setTargetAtTime(AU.on?0.8:0,AU.ctx.currentTime,0.15);return AU.on;}
function auUpdate(){
  if(!AU.ctx||!AU.on)return;const t=AU.ctx.currentTime;
  AU.windG.gain.setTargetAtTime(clamp(G.speed/600,0,1)*0.11+0.01,t,0.2);AU.windF.frequency.setTargetAtTime(350+G.speed*1.4,t,0.2);AU.rainG.gain.setTargetAtTime(G.wx.rain*0.09,t,0.4);
}
function tone(f0,f1,dur,type,vol,when){
  const c=AU.ctx;if(!c||!AU.on)return;const t=c.currentTime+(when||0),o=c.createOscillator(),g=c.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g);g.connect(AU.master);o.start(t);o.stop(t+dur+0.05);
}
function noiseBurst(dur,freq,q,vol,type,when,rate){
  const c=AU.ctx;if(!c||!AU.on)return;const t=c.currentTime+(when||0),s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
  s.buffer=AU.noise;s.playbackRate.value=rate||1;f.type=type||'lowpass';f.frequency.value=freq;f.Q.value=q||0.7;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  s.connect(f);f.connect(g);g.connect(AU.master);s.start(t,Math.random());s.stop(t+dur+0.05);
}
const SFX={
  bell(){tone(2093,2093,0.9,'sine',0.22);tone(3136,3136,0.7,'sine',0.12);tone(5274,5274,0.35,'sine',0.05);},
  squawk(){
    const c=AU.ctx;if(!c||!AU.on)return;
    for(let i=0;i<2;i++){const t=c.currentTime+i*0.17,o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();
      o.type='sawtooth';o.frequency.setValueAtTime(340,t);o.frequency.exponentialRampToValueAtTime(190,t+0.14);
      f.type='bandpass';f.frequency.value=1150;f.Q.value=3;
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.3,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.15);
      o.connect(f);f.connect(g);g.connect(AU.master);o.start(t);o.stop(t+0.17);}
  },
  jump(){noiseBurst(0.22,900,0.8,0.12,'bandpass');tone(260,520,0.12,'sine',0.06);},
  land(){tone(110,50,0.16,'sine',0.3);noiseBurst(0.12,300,0.7,0.14,'lowpass');},
  got(){tone(660,990,0.09,'triangle',0.2);tone(990,1480,0.12,'triangle',0.16,0.07);},
  tick(){noiseBurst(0.03,2600,2,0.02,'bandpass');},
  fw(){noiseBurst(1.1,160,0.5,0.4,'lowpass',0.6);noiseBurst(0.5,3000,0.6,0.08,'highpass',0.75);},
  thunder(){noiseBurst(2.4,110,0.4,0.6,'lowpass',0.3);}
};
