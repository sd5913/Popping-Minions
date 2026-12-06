import voice from './voice-assets.json';

const directory=new URL(import.meta.env.BASE_URL+'audio/',document.baseURI);
const choice=new URLSearchParams(location.search).get('voice')==='b'?1:0;
const musicVolume=.38;
const clip=(cue)=>voice[cue]?.[choice]??voice[cue]?.[0];

export function createAudio(){
  let context, master, music, speech, reactions;
  let muted=false, paused=false, revision=0;
  const cache=new Map();
  function load(name,extension='mp3'){
    if(!cache.has(name)){
      const request=fetch(new URL(`${name}.${extension}`,directory)).then(response=>{
        if(!response.ok)throw Error(`Audio unavailable: ${name}`);
        return response.arrayBuffer();
      }).then(data=>context.decodeAudioData(data));
      cache.set(name,request);
      request.catch(()=>cache.delete(name));
    }
    return cache.get(name);
  }
  function node(buffer,output){
    const source=context.createBufferSource();
    source.buffer=buffer;
    source.connect(output);
    return source;
  }
  function duck(active){
    if(!music)return;
    const now=context.currentTime;
    music.gain.cancelScheduledValues(now);
    music.gain.setTargetAtTime(musicVolume*(active ? .5 : 1),now,active ? .045 : .14);
  }
  async function unlock(){
    if(!context){
      const AudioContext=window.AudioContext||window.webkitAudioContext;
      if(!AudioContext)return;
      try{context=new AudioContext()}catch{return}
      master=context.createGain();master.gain.value=muted?0:1;master.connect(context.destination);
      music=context.createGain();music.gain.value=musicVolume;music.connect(master);
      reactions=context.createGain();reactions.gain.value=.45;reactions.connect(master);
      load('BGM_Chapter3_60s_Loop','wav').then(buffer=>{
        const track=node(buffer,music);track.loop=true;track.start();
      }).catch(console.warn);
      // Warm clips in small batches so gameplay and camera setup can load in parallel.
      const names=Object.keys(voice).flatMap(cue=>cue.startsWith('obstacle.')?voice[cue]:[clip(cue)]);
      const warm=async()=>{
        for(let i=0;i<names.length;i+=4){await Promise.allSettled(names.slice(i,i+4).map(name=>load(name)))}
      };
      setTimeout(warm,100);
    }
    if(!paused&&context.state!=='running')await context.resume().catch(()=>{});
  }
  function stopSpeech(){
    revision++;
    if(speech){speech.stop();speech.disconnect();speech=null;}
    duck(false);
  }
  async function say(...cues){
    stopSpeech();
    if(!context||muted)return;
    const request=revision;
    for(let i=0;i<cues.length;i++){
      const buffer=await load(clip(cues[i])).catch(()=>null);
      if(request!==revision||!buffer||muted)return;
      const source=node(buffer,master);
      speech=source;duck(true);
      await new Promise(resolve=>{
        source.onended=()=>{source.disconnect();resolve()};
        source.start(context.currentTime+(i ? .28 : 0));
      });
      if(request!==revision)return;
      speech=null;
    }
    duck(false);
  }
  function react(cue){
    if(!context||muted||paused)return;
    const options=voice[cue];
    const name=options[Math.floor(Math.random()*options.length)];
    const asked=context.currentTime;
    load(name).then(buffer=>{
      if(muted||paused||context.currentTime-asked>.25)return;
      const source=node(buffer,reactions);
      source.onended=()=>source.disconnect();source.start();
    }).catch(()=>{});
  }
  return {unlock,say,react,stopSpeech,
    setMuted(value){
      muted=value;
      if(master)master.gain.setTargetAtTime(value?0:1,context.currentTime,.025);
      if(value)stopSpeech();
    },
    setPaused(value){
      paused=value;
      if(context)(value?context.suspend():context.resume()).catch(()=>{});
    }
  };
}
