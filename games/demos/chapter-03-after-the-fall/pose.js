import {HandLandmarker,DrawingUtils} from '@mediapipe/tasks-vision';
import workerURL from './tracking-worker.js?worker&url';
import {createGestureReader,steps} from './gestures.js';
export async function activate(tracker,onAction,onCalibration){
 const video=tracker.querySelector('video'),label=tracker.querySelector('span'),canvas=tracker.querySelector('canvas');
 const root=new URL(import.meta.env.BASE_URL+'vision/',document.baseURI).href;
 if(!navigator.mediaDevices?.getUserMedia)throw Error('Camera access requires localhost or HTTPS');
 const stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:960},height:{ideal:720},facingMode:'user'},audio:false});
 let worker;
 try{
   worker=new Worker(workerURL);
   video.srcObject=stream;await video.play();tracker.hidden=false;
   onCalibration('Loading hand tracking','Keep one hand within the camera view.',null);
   await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Hand tracking setup timed out')),20000);
    worker.onmessage=({data})=>{clearTimeout(timer);data.kind==='ready'?resolve():reject(Error(data.message))};
    worker.onerror=event=>{clearTimeout(timer);reject(Error(event.message||'Hand tracking failed to start'))};
    worker.postMessage({kind:'init',root});
   });
 }catch(error){stream.getTracks().forEach(t=>t.stop());video.srcObject=null;tracker.hidden=true;worker?.terminate();throw error}
 const context=canvas.getContext('2d'),draw=new DrawingUtils(context),read=createGestureReader();
 let pending=false,stopped=false,failure=null,lastResult=0;
 let last=0,frame=-1,stage=0,openSince=null,duckUntil=0,swipeFeedbackUntil=0,swipeLabel='';
 const api={fist:false,ducking:false,blocked:true,stop(){
   stream.getTracks().forEach(t=>t.stop());video.srcObject=null;tracker.hidden=true;stopped=true;worker.terminate();
 },update(now){
   if(failure)throw failure;
   if(pending&&now-last>3500)throw Error('Hand tracking stopped responding');
   if(now-lastResult>300)api.fist=false;
   api.ducking=now<duckUntil;
   if(pending||now-last<48||video.currentTime===frame||video.readyState<2)return;
   last=now;frame=video.currentTime;
   pending=true;
   const width=Math.min(video.videoWidth,720);
   createImageBitmap(video,{resizeWidth:width,resizeHeight:Math.round(video.videoHeight*width/video.videoWidth)})
    .then(bitmap=>{
     if(stopped){bitmap.close();return;}
     worker.postMessage({kind:'frame',bitmap,time:now},[bitmap]);
    }).catch(error=>{pending=false;if(!stopped)failure=error});
 }};
 worker.onerror=event=>{failure=Error(event.message||'Hand tracking stopped')};
 worker.onmessage=({data})=>{
   pending=false;
   if(data.kind==='error'){failure=Error(data.message);return;}
   if(data.kind!=='result')return;
   lastResult=performance.now();
   consume(data.landmarks,data.time);
 };
 function consume(landmarks,now){
   const width=Math.min(video.videoWidth,480),height=Math.round(width*video.videoHeight/video.videoWidth);
   if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
   context.clearRect(0,0,canvas.width,canvas.height);
   for(const hand of landmarks){
     draw.drawConnectors(hand,HandLandmarker.HAND_CONNECTIONS,{color:'#ffd88d',lineWidth:1.75});
     draw.drawLandmarks(hand,{color:'#fff3ce',fillColor:'#f6a14c',radius:1.75,lineWidth:.75});
   }
   const expected=steps[stage]?.[0];
   const result=read(landmarks,now,expected);api.fist=result.fist;
   if(result.action==='a'||result.action==='d'){
     swipeLabel=result.action==='a'?'Left swipe detected':'Right swipe detected';
     swipeFeedbackUntil=now+650;
   }
   const status=now<swipeFeedbackUntil?swipeLabel:landmarks.length?'Hand tracking active':'Show one hand to the camera';
   if(label.textContent!==status)label.textContent=status;
   if(stage<steps.length){
     const sideways=expected==='a'||expected==='d';
     if(sideways&&landmarks.length){
       context.save();context.setLineDash([6,8]);context.strokeStyle='#ffdb8aba';context.lineWidth=2;
       for(const x of [.30,.50,.70]){context.beginPath();context.moveTo(canvas.width*x,0);context.lineTo(canvas.width*x,canvas.height);context.stroke()}
       context.restore();
     }
     const currentStage=stage;
     const [action]=steps[stage];
     openSince=result.open?(openSince??now):null;
     const part=action==='hold'?Math.min(1,result.held/850):action==='open'&&openSince!==null?Math.min(1,(now-openSince)/500):sideways?Math.min(.95,result.swipeProgress):0;
     if(part>=1||result.action===action){stage++;openSince=null}
     if(stage===steps.length){api.blocked=false;onCalibration('Ready','',100)}
     else{const [,nextTitle,nextDescription]=steps[stage];onCalibration(nextTitle,nextDescription,(stage+(stage===currentStage?part:0))*100/steps.length,nextTitle===steps[currentStage][1]&&sideways&&result.action&&result.action!==expected?'Try the other direction.':landmarks.length?'Hand in frame':'Show one hand to the camera')}
     return;
   }
   if(result.action==='s')duckUntil=now+650;
   else if(result.action)onAction(result.action);
 }
 onCalibration(steps[0][1],steps[0][2],0);
 return api;
}
