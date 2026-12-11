export const steps=[
 ['open','Show an open palm','Keep one hand in frame with fingers spread.'],
 ['e','Close your hand','Start with an open palm, then close it into a fist.'],
 ['a','Swipe left','Start with one relaxed open hand near the middle of the preview, then swipe left.'],
 ['d','Swipe right','Start near the middle of the preview, then swipe one open hand right.'],
 [' ','Swipe up','Swipe one open hand upwards.'],
 ['hold','Hold a fist','Close one hand and hold it steady.']
];
// Use a short palm trajectory, scaled to the current hand size, for lane changes.
function lateralSwipe(history,scale,locked,expected){
 const end=history.at(-1);
 const threshold=Math.min(.070,Math.max(.031,scale*.43));
 let progress=0;
 let path=0;
 for(let i=history.length-2;i>=0;i--){
  const start=history[i];
  path+=Math.abs(history[i+1].x-start.x);
  const elapsed=end.time-start.time;
  if(elapsed<48||history.length-i<2)continue;
  const dx=end.x-start.x,dy=end.y-start.y;
  const direction=dx<0?'a':'d';
  if(direction===locked||Math.abs(dx)<Math.abs(dy)*1.08||Math.abs(dx)<path*.68)continue;
  if(!expected||expected===direction)progress=Math.max(progress,Math.abs(dx)/threshold);
  if(Math.abs(dx)>=threshold)return {direction,progress};
 }
 return {direction:'',progress};
}
export function createGestureReader(){
 let previous=[],lateralTracks=[],lastAction=-Infinity;
 return (hands,now,expected)=>{
  const candidates=[], used=new Set(), lateralUsed=new Set(), nextLateral=[];
  const tracks=hands.map(h=>{
    const p=h[9],x=1-p.x,y=p.y,scale=Math.max(.035,Math.hypot(h[0].x-p.x,h[0].y-p.y));
    const distance=(a,b)=>Math.hypot(h[a].x-h[b].x,h[a].y-h[b].y,(h[a].z-h[b].z)*.55);
    const open=[8,12,16,20].filter(i=>distance(i,0)>1.42*distance(i-3,0)).length;
    const match=previous.filter(t=>!used.has(t)&&now-t.time<240&&Math.hypot(t.x-x,t.y-y)<.26).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
    if(match)used.add(match);
    const closed=open<=1, since=closed?(match?.since??now):null;
    const palm=[0,5,9,13,17].reduce((sum,i)=>({x:sum.x+(1-h[i].x)/5,y:sum.y+h[i].y/5}),{x:0,y:0});
    const laneTrack=lateralTracks.filter(t=>!lateralUsed.has(t)&&now-t.time<=220&&Math.hypot(t.rawX-palm.x,t.rawY-palm.y)<.22)
      .sort((a,b)=>Math.hypot(a.rawX-palm.x,a.rawY-palm.y)-Math.hypot(b.rawX-palm.x,b.rawY-palm.y))[0];
    if(laneTrack)lateralUsed.add(laneTrack);
    const smoothX=laneTrack?laneTrack.x+(palm.x-laneTrack.x)*.68:palm.x;
    const smoothY=laneTrack?laneTrack.y+(palm.y-laneTrack.y)*.68:palm.y;

    const quiet=!laneTrack||Math.abs(smoothX-laneTrack.x)<Math.max(.003,(now-laneTrack.time)*.00010);
    const quietSince=quiet?(laneTrack?.quietSince??now):null;
    const locked=quietSince!==null&&now-quietSince>=100?'':laneTrack?.locked;
    // A palm turning edge-on can look closed for several frames during a swipe.
    const samples=since===null||now-since<185
      ?[...(laneTrack?.samples??[]),{x:smoothX,y:smoothY,time:now}].filter(p=>now-p.time<=720):[];
    const lateral={rawX:palm.x,rawY:palm.y,x:smoothX,y:smoothY,time:now,quietSince,locked,samples};
    nextLateral.push(lateral);
    const {direction:lane,progress}=lateralSwipe(samples,scale,locked,expected);
    const armed=open>=3?now:(match?.armed??-Infinity);
    const history=closed?[]:[...(match?.history??[]),{x,y,time:now}].filter(p=>now-p.time<=360);
    const origin=history[0];
    const dx=origin?x-origin.x:0,dy=origin?y-origin.y:0;
    const goal=Math.max(.064,scale*.86);
    const fistEvent=closed&&since!==null&&now-since>=85&&since-armed<650&&!match?.emitted;
    if(fistEvent)candidates.push('e');
    let swipe='';
    if(!closed&&origin&&now-origin.time>=90){
      if(Math.abs(dy)>=goal&&Math.abs(dy)>Math.abs(dx)*1.35)swipe=dy<0?' ':'s';
      if(swipe)candidates.push(swipe);
    }
    if(lane)candidates.push(lane);
    return {x,y,time:now,since,armed,emitted:closed&&(match?.emitted||fistEvent),history,open:open>=3,lane,lateral,progress};
  });
  const laneCandidate=tracks.find(t=>t.lane===expected)??tracks.find(t=>t.lane);
  const candidate=expected&&candidates.includes(expected)?expected:candidates.includes('e')?'e':laneCandidate?.lane??candidates[0];
  const isLane=candidate==='a'||candidate==='d';
  const matchesLesson=!expected||candidate===expected;
  const action=(matchesLesson||isLane&&(expected==='a'||expected==='d'))&&now-lastAction>=(isLane?300:420)?candidate:undefined;
  if(action){
   lastAction=now;
   if(isLane)laneCandidate.lateral.locked=action;
   tracks.forEach(t=>{t.history=[];t.lateral.samples=[]});
   lateralTracks=nextLateral;
  }else lateralTracks=[...nextLateral,...lateralTracks.filter(t=>!lateralUsed.has(t)&&now-t.time<=220)];
  previous=tracks;
  return {action,swipeProgress:Math.min(1,Math.max(0,...tracks.map(t=>t.progress))),fist:tracks.some(t=>t.since!==null&&now-t.since>=160),held:Math.max(0,...tracks.map(t=>t.since===null?0:now-t.since)),open:tracks.some(t=>t.open)};
 };
}
