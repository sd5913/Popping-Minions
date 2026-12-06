"use strict";
const $=id=>document.getElementById(id);
const art=key=>"art/"+key+".png";
const chapters=window.OPEN_WILD_CHAPTERS;
const memoryNames=["Before Departure","Another Way","Beyond the City","A Shared Stretch","Still Moving","Holding Together","Downriver","A Quiet Moment"];
let state, timer, primary, chapter, memories, cameraEnabled=false, cameraRequest=0, cameraStream;
const pro="Prologue / Can't Be Late", end="Epilogue / The Stop I Missed";
const story={
 street:["transitions/prologue",pro,"phone","Family","Did you bring your ID?","Read exam notice","notice",["transitions/prologue","scene-a/02","props/01"]],
 notice:["transitions/prologue",pro,"notice","Exam notice","Doors close once the exam begins.","Pocket the phone","attendant",["transitions/prologue","scene-a/03"]],
 attendant:["transitions/prologue",pro,"paper","Station attendant","Heading to the exam? Down this way. The train’s nearly here.","Continue","thanks",["scene-a/04","cast/05"]],
 thanks:["transitions/prologue",pro,"thought","Me","Okay, thanks!","Continue","board",["scene-a/04","cast/01"]],
 board:["transitions/prologue",pro,"broadcast","Platform announcement","Please proceed to the platform.",null,"boarded",["scene-a/06","scene-a/07"]],
 boarded:["transitions/prologue",pro,"broadcast","Platform announcement","Please proceed… Please hurry… Please don’t fall behind.","Look at the window","window",["scene-a/07","scene-a/08","props/03"]],
 window:["transitions/prologue",pro,"paper","Me","…Where’s the last stop?","Continue","reflection",["scene-a/09","cast/02"]],
 reflection:["transitions/prologue",pro,"thought","Reflection","Faster.","Continue","glass",["scene-a/09","cast/06"]],
 glass:["transitions/prologue",pro,"paper","Me","You’re still running?","Touch the window · E","start",["scene-a/09","poses-b/03"]],
 awake:["backgrounds/CH04_to_Epilogue",end,"","","",null,"exam",["backgrounds/CH04_to_Epilogue","scene-b/05"]],
 exam:["backgrounds/CH04_to_Epilogue",end,"notice","The exam has started","Doors close once the exam begins.","Pocket the phone","silence",["backgrounds/CH04_to_Epilogue","scene-b/05"]],
 silence:["backgrounds/CH04_to_Epilogue",end,"thought","Me","It’s already started.",null,"friend",["backgrounds/CH04_to_Epilogue","scene-b/05"]],
 friend:["backgrounds/CH04_to_Epilogue",end,"phone","Friend","Done with the exam? Dinner tonight?","Send","reply",["backgrounds/CH04_to_Epilogue","scene-b/05"]],
 reply:["backgrounds/CH04_to_Epilogue",end,"phone","Friend","Want to eat a little earlier, then?","Put the phone down","flash",["backgrounds/CH04_to_Epilogue","scene-b/05"]],
 door:["backgrounds/CH04_to_Epilogue",end,"thought","Me","I missed it this time. What now?","Continue","wait"],
 wait:["backgrounds/CH04_to_Epilogue",end,"prompt","","Reach forward / E","Step onto the platform","step"],
 step:["backgrounds/CH04_to_Epilogue",end,"","","",null,"journal",["backgrounds/CH04_to_Epilogue","scene-b/08"]]
};
function frame(id,image,label){
 clearTimeout(timer);
 state=id;primary=null;
 scoreScene(id,label);
 decorate(id);
 $("stage").dataset.scene=id;
 $("art").style.backgroundImage='url("'+art(image)+'")';
 $("chapter").textContent=label;
 $("panel").replaceChildren();
 $("slot").hidden=true;
 if($("slot").hasAttribute("src")) $("slot").removeAttribute("src");

}
function card(kind,heading,line,buttons=[],extra=""){
 const box=document.createElement("article");
 box.className=kind;
 if(heading){const h=document.createElement(kind==="hero"?"h1":"h2");h.textContent=heading;box.append(h);}
 if(extra==="before") appendLine(box,"I missed it.","bubble out");
 if(line) appendLine(box,line,kind==="phone"?"bubble":"line");
 if(extra==="draft") appendLine(box,"I missed it.","draft");
 if(kind==="hero"){
   appendLine(box,"The Open Wild","subtitle");
   appendLine(box,"One train ride changes the route.","intro-line");
 }
 if(extra instanceof HTMLElement) box.append(extra);
 if(buttons.length){
   const row=document.createElement("div");row.className="actions";
   buttons.forEach(([label,callback])=>{
     const button=document.createElement("button");button.textContent=label;button.onclick=callback;row.append(button);
   });
   box.append(row);primary=buttons[0][1];
 }
 $("panel").append(box);
}
function decorateMemory(id){
 const image=new Image();
 image.src=art("memory/"+String(id).padStart(2,"0"));
 image.className="memory-sticker";
 image.alt="";
 $("stickers").append(image);
}
function appendLine(box,text,kind){
 const p=document.createElement("p");p.className=kind;p.textContent=text;box.append(p);
}
function closeCamera(){cameraRequest++;cameraEnabled=false;cameraStream?.getTracks().forEach(track=>track.stop());cameraStream=null;}
window.openWildCamera = () => cameraStream?.active ? cameraStream.clone() : null;
function title(){
 closeCamera();memories=[];
 frame("title","backgrounds/Opening_Background","");
 card("hero","The Next Stop","",[["Start game",()=>show("street")]]);
}
function show(id){
 if(id==="start") {chapter=0;return crossing(true);}
 if(id==="flash") return flash(0);
 if(id==="journal") return journal(0);
 const [image,label,kind,heading,line,button,next,panels]=story[id];
 const scene = panels?.find(key => key.startsWith("scene-"));
 frame(id,scene || image,label);
 if(id==="boarded") remember(1);
 if(kind) card(kind,heading,line,button?[[button,()=>show(next)]]:[],id==="friend"?"draft":id==="reply"?"before":"");
 if(["notice","exam"].includes(id)){
   const inspect=document.createElement("button");
   inspect.textContent="Inspect ticket";
   inspect.onclick=()=>{$("ticket").showModal();if(soundOn)cues.ticket.play().catch(()=>{});};
   $("panel").querySelector(".actions").append(inspect);
 }
 if(!button) timer=setTimeout(()=>show(next),id==="silence"?3000:1700);
}
function remember(id){if(Number.isInteger(id)&&id>=1&&id<=8&&!memories.includes(id)) memories.push(id);}
function crossing(first=false){
 if(chapter===chapters.length){
   closeCamera();frame("crossing","backgrounds/CH04_to_Epilogue","Epilogue");
   timer=setTimeout(()=>show("awake"),1400);return;
 }
 const current=chapters[chapter];
 frame("crossing",current.image,"Chapter "+String(chapter+1).padStart(2,"0"));
 card("intertitle",current.title,"");
 if(first){$("camera-status").textContent=chapters.some(item=>item.url)?"":"This build plays the illustrated chapter transitions.";$("camera").showModal();return;}
 queue();
}
function queue(){timer=setTimeout(()=>chapters[chapter].url?mount():advance(),2350);}
function advance(){chapter++;crossing();}
function mount(){
 let url;
 try{url=new URL(chapters[chapter].url,location.href);}catch{return advance();}
 if(!["https:","http:","file:"].includes(url.protocol)) return advance();
 state="mounted";$("stage").dataset.scene=state;$("panel").replaceChildren();$("slot").src=url.href;$("slot").hidden=false;
}
const slot=$("slot");
slot.onload=()=>{
 if(state!=="mounted") return;
 const origin=new URL(slot.src).origin;
 slot.contentWindow.postMessage({type:"open-wild:setup",cameraEnabled,chapter:chapter+1},origin==="null"?"*":origin);
};
window.addEventListener("message",event=>{
 if(state!=="mounted"||event.source!==slot.contentWindow||event.origin!==new URL(slot.src).origin) return;
 if(event.data?.type!=="open-wild:complete") return;
 if(Array.isArray(event.data.memories))event.data.memories.forEach(remember);
 advance();
});
function continueJourney(){if(!$("camera").open)return;$("camera").close();queue();}
$("skip-camera").onclick=continueJourney;
$("camera").oncancel=event=>{event.preventDefault();continueJourney();};
$("enable").onclick=async()=>{
 if(!navigator.mediaDevices?.getUserMedia){
   $("camera-status").textContent="Camera access requires a supported browser on HTTPS or localhost.";return;
 }
 const request=++cameraRequest;
 $("enable").disabled=true;
 try{
   const camera=await navigator.mediaDevices.getUserMedia({video:true});
   if(request!==cameraRequest||!$("camera").open){camera.getTracks().forEach(track=>track.stop());return;}
   cameraStream=camera;
   cameraEnabled=true;continueJourney();
 } catch {
   $("camera-status").textContent="The camera is unavailable. You can continue without it.";
 } finally {$("enable").disabled=false;}
};
function flash(index){
 if(index>=memories.length)return show("door");
 const id=memories[index];
 frame("flash","backgrounds/CH04_to_Epilogue",end);
 decorateMemory(id);
 card("thought",memoryNames[id-1],"",[["Skip memories",()=>show("door")]]);
 timer=setTimeout(()=>flash(index+1),2200);
}
function journal(page){
 const id=memories[page], buttons=[];
 frame("journal","backgrounds/CH04_to_Epilogue","Journey journal");
 if(page>0)buttons.push(["Previous page",()=>journal(page-1)]);
 if(page<memories.length-1)buttons.push(["Next page",()=>journal(page+1)]);
 buttons.push(["Return to title",title]);
 if(id) decorateMemory(id);
 card("journal","The Journey Continues",id?memoryNames[id-1]:"",buttons);
}
$("title").onclick=title;
$("help").onclick=()=>$("manual").showModal();
window.addEventListener("keydown",event=>{
 if(document.querySelector("dialog[open]")||event.repeat)return;
 if(event.key==="Escape"&&state==="mounted")title();
 if(event.key.toLowerCase()==="e"&&["glass","wait"].includes(state))primary?.();
 if(event.code==="Space"&&event.target.tagName!=="BUTTON"&&primary){event.preventDefault();primary();}
});
const soundtrack=new Audio();
soundtrack.loop=true;
const cues=Object.fromEntries(["paper","ticket","message","window","page"].map(name=>[name,new Audio("sound/"+name+".wav")]));
let soundOn=true, unlocked=false, currentScore="", fade;
function scoreScene(id,label){
 const score=label===pro?"prologue":label===end||["flash","journal"].includes(id)?"epilogue":"";
 if(score!==currentScore){
   currentScore=score;
   clearInterval(fade);
   if(!score){soundtrack.pause();}
   else {
     soundtrack.src="sound/"+score+".mp3";
     soundtrack.volume=0;
     if(unlocked&&soundOn)soundtrack.play().catch(()=>{});
     fade=setInterval(()=>{
       soundtrack.volume=Math.min(.29,soundtrack.volume+.025);
       if(soundtrack.volume>=.29)clearInterval(fade);
     },45);
   }
 }
 const cue=({street:"message",notice:"ticket",attendant:"paper",boarded:"ticket",glass:"window",friend:"message",reply:"message",flash:"page",journal:"page",step:"window"})[id];
 if(cue&&soundOn&&unlocked){cues[cue].currentTime=0;cues[cue].play().catch(()=>{});}
}
function decorate(id){
 const layer=$("stickers");
 layer.replaceChildren();
 const item=({title:["props-b/01","props/08","props/01"],street:["props/01","cast/08"],notice:["props-b/03","props/02"],attendant:["props-b/02"],thanks:["props/04"],boarded:["props-b/01"],glass:["fx/02"],exam:["props/03"],friend:["cast/09"],reply:["cast/09","props-b/02"],wait:["ui-b/04"],journal:["props-b/01","props-b/02"]})[id]||[];
 item.forEach(key=>{const img=new Image();img.src=art(key);img.alt="";layer.append(img);});
}
document.addEventListener("pointerdown",()=>{unlocked=true;},{once:true,capture:true});
document.addEventListener("keydown",()=>{unlocked=true;},{once:true,capture:true});
$("sound").onclick=()=>{
 soundOn=!soundOn;
 $("sound").textContent=soundOn?"Sound on":"Sound off";
 $("sound").setAttribute("aria-pressed",String(soundOn));
 if(!soundOn)soundtrack.pause();
 else if(currentScore)soundtrack.play().catch(()=>{});
};
$("fullscreen").onclick=()=>{
 if(document.fullscreenElement) document.exitFullscreen().catch(()=>{});
 else $("stage").requestFullscreen?.().catch(()=>{});
};
const preloaded=[...chapters.map(item=>item.image),"backgrounds/CH04_to_Epilogue"].map(key=>{const img=new Image();img.src=art(key);return img;});
title();






