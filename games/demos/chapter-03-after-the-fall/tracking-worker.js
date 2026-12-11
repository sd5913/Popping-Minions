import {FilesetResolver,HandLandmarker} from '@mediapipe/tasks-vision';

let model;
self.onmessage=async({data})=>{
 try{
  if(data.kind==='init'){
   const vision=await FilesetResolver.forVisionTasks(data.root);
   model=await HandLandmarker.createFromOptions(vision,{baseOptions:{modelAssetPath:data.root+'hand.task'},runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.43,minHandPresenceConfidence:.43,minTrackingConfidence:.45});
   self.postMessage({kind:'ready'});
  }else if(data.kind==='frame'){
   try{
    const {landmarks}=model.detectForVideo(data.bitmap,data.time);
    self.postMessage({kind:'result',landmarks,time:data.time});
   }finally{data.bitmap.close()}
  }
 }catch(error){self.postMessage({kind:'error',message:String(error)})}
};
