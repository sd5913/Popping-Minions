import './style.css';
import {createAudio} from './audio.js';
import {asset,makeScene,events,FALL_START,FALL_END,FALL_SECONDS,FOX_TRIGGER,REPAIR_TRIGGER,PORTAL_PROGRESS,PORTAL_HALF_WIDTH} from './scene.js';
const $=id=>document.getElementById(id);
const panel=$('panel'),hint=$('hint');
const sound=createAudio();
let soundStarted=false, soundMuted=false, gateSpoken=false;
panel.style.setProperty('--paper','url('+new URL(asset('paper'),document.baseURI).href+')');
const s={mode:'intro',p:0,x:0,lane:0,jump:0,duck:0,tilt:0,wall:0,repair:0,memory:new Set()};
const held=new Set();
let recovery=0, gapAt=0, impactSlow=0;
let offeredMotion=false;
let enabling=false,messageUntil=0,motionMessage='';
let scene, time=0, jumpTime=0, wallWait=0, delay=0, immunity=0, seen=new Set(), tape=false, talkIndex=0, paused=false, cameraBlocked=false, pose=null, previous=performance.now();
const dialogue=['What happened?','I fell.','I saw.','I can’t get back to the upper road. Do you know another way? I’m going to miss my exam.','Here. Help me hold this.'];
const dialogueCues=['line1','line2','line3','line4','line5_repair'];
const repairLines={
  '-1':['repair.detour','There’s a path around the side.'],
  0:['repair.tape_used','Good. That should hold.'],
  1:['repair.complete','That’s it. I’ve got it.']
};
const guideCues={open:'show_open_palm',close:'close_your_hand',left:'swipe_left',right:'swipe_right',up:'swipe_up',hold:'hold_a_fist'};
function show(title,html,actions=[]){
  panel.className=s.mode==='done'?'chapter-end':['talk','repair'].includes(s.mode)?'story':'';
  panel.innerHTML=(s.mode==='done'?'<div class="ending-kicker">CHAPTER III COMPLETE</div>':'')+'<h2>'+title+'</h2>'+html;panel.hidden=false;
  const actionsRow=document.createElement('div');actionsRow.className='panel-actions';panel.append(actionsRow);
  for(const [label,fn,disabled] of actions){
    const button=document.createElement('button');button.textContent=label;button.disabled=!!disabled;button.onclick=fn;actionsRow.append(button);
  }
  panel.querySelector('button:not(:disabled)')?.focus();
}
const image=(key)=>'<img alt="" src="'+asset(key)+'">';
function start(autoRun=false){
  if(!scene)return;
  if(s.mode==='done')sound.stopSpeech();
  gateSpoken=false;messageUntil=0;sound.setPaused(false);
  Object.assign(s,{mode:'loadout',p:0,x:0,lane:0,jump:0,duck:0,wall:0,repair:0,fallOffset:0,landing:0,damage:0,repaired:false,repairRoute:null,waitingAtGate:false});
  s.memory.clear();seen.clear();jumpTime=wallWait=delay=immunity=impactSlow=recovery=0;paused=false;
  document.body.classList.add('running');$('intro').hidden=$('hud').hidden=true;
  $('preview').textContent='Scene Preview';$('pause').textContent='Ⅱ';
  if(autoRun===true){begin(false);return}
  show('Chapter III','<p>Choose whether to carry a roll of repair tape from the previous chapter.</p>',[['Start Run',()=>begin(false)],['Start with Repair Tape',()=>begin(true)]]);
  if(!offeredMotion&&!pose&&!enabling){
    offeredMotion=true;
    setCalibration('Choose your controls','Enable the camera for a short hands-on tutorial, or start with the keyboard.',0);
    $('enableCamera').hidden=false;
    $('enableCamera').focus();
  }
}
function begin(withTape){tape=withTape;s.mode='run';panel.hidden=true;$('hud').hidden=false;document.getElementById('touch').hidden=false;}
function preview(){
  if(!scene)return;
  if(s.mode!=='intro')sound.stopSpeech();
  sound.setPaused(false);
  if(s.mode==='preview'){s.mode='intro';s.p=0;$('intro').hidden=false;hint.textContent='';$('preview').textContent='Scene Preview';return}
  Object.assign(s,{mode:'preview',p:0,wall:0,jump:0,duck:0,fallOffset:0,damage:0,landing:0});paused=false;panel.hidden=$('intro').hidden=$('hud').hidden=document.getElementById('touch').hidden=true;
  document.body.classList.remove('running');$('preview').textContent='Back to Cover';
  hint.textContent='Scene Preview · Use ← / → or scroll to move along the route';
}
function interact(){
  if(s.mode==='npc'){s.mode='talk';talkIndex=0;talk()}
  else if(s.mode==='talk')nextLine();
}
function talk(){
  show(talkIndex%2?'You':'Bridgekeeper','<div class="dialogue-line">'+image(talkIndex===4?'foxWork':talkIndex%2?'foxIdle':'fox')+'<p>“'+dialogue[talkIndex]+'”</p></div>',[['Continue',nextLine],['Skip',leaveNpc]]);
  sound.say('first_encounter.'+dialogueCues[talkIndex]);
}
function nextLine(){talkIndex++;if(talkIndex===dialogue.length)leaveNpc();else talk()}
function leaveNpc(){sound.stopSpeech();s.mode='run';panel.hidden=true}
function repairOptions(){
  s.mode='repair';s.lane=0;
  sound.say('second_encounter.broken_bridge');
  show('The Broken Bridge',image('foxWork')+'<p><strong>Bridgekeeper</strong><br>“Could you hold this plank for me?”</p><p class="repair-instruction">Hold Space or hold a fist. You can rest and resume.</p><progress id="repairProgress" max="0.8" value="'+s.repair+'" aria-label="Repair progress"></progress>',[
    ['Hold to Lift',()=>{}],['Use Repair Tape'+(tape?'':' (none carried)'),()=>{tape=false;cross(0)},!tape],['Take the Detour',()=>cross(-1)]
  ]);
  const hold=panel.querySelector('button');hold.onpointerdown=e=>{hold.setPointerCapture(e.pointerId);held.add('hold')};
  hold.onlostpointercapture=hold.onpointerup=hold.onpointercancel=()=>held.delete('hold');
}
function cross(lane){
  held.delete('hold');s.lane=lane;s.repairRoute=lane;s.repaired=lane!==-1;s.mode='run';panel.hidden=true;
  const [cue,line]=repairLines[lane];
  sound.say(cue);notifyMotion('Bridgekeeper · “'+line+'”',2700);
  if(lane===1)s.memory.add('memory6');
}
function finish(){
  s.mode='done';document.getElementById('touch').hidden=true;
  sound.say('chapter.clear','chapter.next');
  show('The Riverbank','<p>You found a way through the city.</p><div class="memory-shelf" aria-label="Collected memories">'+[...s.memory].map(key=>'<figure>'+image(key)+'<figcaption>'+(key==='memory5'?'Still Moving':'A Helping Hand')+'</figcaption></figure>').join('')+'</div><p class="next-chapter"><span>NEXT CHAPTER</span> Chapter IV · The River Without a Course</p>',[['Play Again',start],['Scene Preview',preview]]);
}
function control(key){
  if(key==='Escape'&&['run','npc','talk','repair','gap'].includes(s.mode)){
    paused=!paused;sound.setPaused(paused);$('pause').textContent=paused?'▶':'Ⅱ';return;
  }
  if(s.mode==='preview'&&['ArrowLeft','ArrowRight','a','d'].includes(key)){
    s.p=Math.max(0,Math.min(96,s.p+(['ArrowLeft','a'].includes(key)?-5:5)));return
  }
  if(paused)return;
  if(key==='e'){interact();return}
  if(s.mode!=='run'||s.p<25||s.repairRoute!==null&&s.p<80)return;
  if(key===' '&&jumpTime===0){jumpTime=.82;return}
  if(['a','d','ArrowLeft','ArrowRight'].includes(key)){
    s.lane=Math.max(-1,Math.min(1,s.lane+(['a','ArrowLeft'].includes(key)?-1:1)));
    wallWait=0;
  }
}
function tick(dt){
  immunity=Math.max(0,immunity-dt);
  s.damage=Math.max(0,(s.damage||0)-dt*2.7);
  if(s.mode==='gap'){
    const grabbing=held.has(' ')||held.has('hold')||pose?.fist;
    recovery=Math.min(1,recovery+(grabbing?dt/.95:0));
    const target=recovery>.28?1.12*(1-(recovery-.28)/.72):1.12;
    s.fallOffset+=(target-s.fallOffset)*Math.min(1,dt*11);
    $('gripProgress').value=recovery;
    if(recovery>=1){sound.stopSpeech();s.p=gapAt+.8;s.mode='run';s.fallOffset=0;s.jump=0;immunity=1.5;panel.hidden=true;held.delete('hold')}
    return;
  }
  if(s.mode==='repair'){
    s.x+=(scene.route(s.p,s.lane)-s.x)*Math.min(1,dt*9);
    if(held.has(' ')||held.has('hold')||pose?.fist){
      s.repair=Math.min(.8,s.repair+dt);$('repairProgress').value=s.repair;
      if(s.repair>=.8)cross(1);
    }
    return;
  }
  if(s.mode!=='run')return
  s.landing=Math.max(0,(s.landing||0)-dt*2.7);
  if(delay>0){delay-=dt;return}
  jumpTime=Math.max(0,jumpTime-dt);
  s.jump=Math.sin(jumpTime/.82*Math.PI)*1.45;
  s.duck+=(Number(held.has('s')||Boolean(pose?.ducking))*.65-s.duck)*Math.min(1,dt*12);
  s.x+=(scene.route(s.p,s.lane)-s.x)*Math.min(1,dt*9);
  if(wallWait>0){
    wallWait=Math.max(0,wallWait-dt);s.wall=1-wallWait/1.5;
    return;
  }
  const inFall=s.p>=FALL_START&&s.p<FALL_END;
  const runningPace=s.p<FALL_START?1.7:s.p>=65&&s.p<80?(s.repairRoute===-1?1.05:1.55):s.p>FOX_TRIGGER-2&&s.p<FOX_TRIGGER?.85:1.55;
  const pace=inFall?(FALL_END-FALL_START)/FALL_SECONDS:1.5*runningPace;
  impactSlow=Math.max(0,impactSlow-dt);
  const before=s.p;
  const step=dt*pace*(impactSlow>0?.47:1);
  const gateLimit=Math.abs(s.x)>PORTAL_HALF_WIDTH?PORTAL_PROGRESS-1.85:PORTAL_PROGRESS;
  s.waitingAtGate=gateLimit<PORTAL_PROGRESS&&before+step>=gateLimit;
  if(s.waitingAtGate&&!gateSpoken){gateSpoken=true;sound.say('gate.off_center_blocked')}
  s.p=Math.max(before,Math.min(gateLimit,before+step));
  if(before<FALL_START&&s.p>=FALL_START){s.p=FALL_START;sound.react('fall.start')}
  if(before<FALL_END&&s.p>=FALL_END){sound.react('fall.land');s.p=FALL_END;s.landing=1;s.memory.add('memory5')}
  for(const o of events){
    const hit=o.k==='wall'?o.p-.6:o.p;
    if(o.l!==s.lane||before>=hit||s.p<hit||seen.has(o))continue;
    if(o.k==='wall'){seen.add(o);wallWait=1.5}
    if(o.k==='gap'&&s.jump<.13){
      seen.add(o);gapAt=o.p;s.p=o.p;recovery=0;s.mode='gap';s.duck=0;s.jump=0;
      sound.say(pose&&!pose.blocked?'pitfall.motion':'pitfall.keyboard');
      show('Catch the Edge','<p>Hold Space, press and hold below, or keep one fist closed to climb back up.</p><progress id="gripProgress" max="1" value="0" aria-label="Climb progress"></progress>',[['Hold to Climb',()=>{}]]);
      const hold=panel.querySelector('button');
      hold.onpointerdown=e=>{hold.setPointerCapture(e.pointerId);held.add('hold')};
      hold.onlostpointercapture=hold.onpointerup=hold.onpointercancel=()=>held.delete('hold');
      return;
    }
    const contact=o.k==='beam'?s.duck<.38:['stones','books'].includes(o.k)?s.jump<.25:['rubble','gear'].includes(o.k);
    if(contact&&immunity===0){
      sound.react(['gear','stones','rubble'].includes(o.k)?'obstacle.hit_medium':'obstacle.hit_light');
      seen.add(o);s.damage=1;impactSlow=1.35;immunity=1.5;
    }
  }
  if(before<FOX_TRIGGER&&s.p>=FOX_TRIGGER){s.p=FOX_TRIGGER;s.mode='talk';talkIndex=0;talk()}
  if(before<REPAIR_TRIGGER&&s.p>=REPAIR_TRIGGER){s.p=REPAIR_TRIGGER;repairOptions();return}
  if(s.p>=PORTAL_PROGRESS&&!s.waitingAtGate)finish();
}
function draw(){
  const p=s.p;
  $('journey').value=s.mode==='done'?100:Math.min(100,100*p/PORTAL_PROGRESS);
  $('phase').textContent=p<15?'Clock Court':p<25?'The Fall':p<57?'The Lower Ruins':p<80?'Bridge Landing':p<92?'The Way Through':'River Gate';
  $('damage').style.opacity=String(s.damage||0);
  const notice=events.find(o=>['rubble','beam','stones','books','gear','gap'].includes(o.k)&&o.p-p>0&&o.p-p<3.1);
  if(s.mode!=='preview'){
    hint.textContent=paused?'Paused':cameraBlocked?'Tracking lost · You can switch to keyboard':s.mode!=='run'?'':s.waitingAtGate?'Move to the centre to enter the gate':impactSlow>0?'Impact · Slowed':p>=15&&p<25?'There’s another road below.':wallWait>0?'The gate is opening · Change lanes to pass':notice?(notice.l===-1?'Left':notice.l===1?'Right':'Centre')+' · '+({beam:'Low beam · Duck or switch lanes',stones:'Rubble · Jump or switch lanes',books:'Books · Jump or switch lanes',gap:'Gap · Jump or switch lanes',gear:'Gear · Switch lanes',rubble:'Falling debris · Switch lanes'}[notice.k]):'';
  }
  if(messageUntil>performance.now())hint.textContent=motionMessage;
  const stock=tape?image('tape')+' 1':'';
  if($('items').innerHTML!==stock && $('items').dataset.count!==String(tape)){$('items').innerHTML=stock;$('items').dataset.count=String(tape)}
}
$('start').onclick=start;$('preview').onclick=preview;$('pause').onclick=()=>control('Escape');
function unlockSound(){
  sound.unlock();
  if(soundStarted)return;
  soundStarted=true;
  $('sound').textContent='Sound On';$('sound').setAttribute('aria-pressed','true');
  if(s.mode==='intro')sound.say('chapter.start');
}
document.addEventListener('click',event=>{if(event.isTrusted&&event.target!==$('sound'))unlockSound()},{capture:true});
$('sound').onclick=()=>{
  if(soundStarted)soundMuted=!soundMuted;
  sound.setMuted(soundMuted);
  $('sound').textContent=soundMuted?'Sound Off':'Sound On';
  $('sound').setAttribute('aria-pressed',String(!soundMuted));
  if(!soundMuted)unlockSound();
};
document.addEventListener('keydown',e=>{
  if(e.isTrusted&&!e.repeat&&e.target!==$('sound')&&!['Tab','Shift','Alt','Control','Meta'].includes(e.key))unlockSound();
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(k===' '||k.startsWith('Arrow'))if(s.mode!=='intro'&&(!e.target.matches('button')||['repair','gap','preview'].includes(s.mode)))e.preventDefault();
  if(e.target.matches('button')&&k===' '&&!['run','preview','repair','gap'].includes(s.mode))return;
  held.add(k);if(!e.repeat)control(k);
});
document.addEventListener('keyup',e=>held.delete(e.key.length===1?e.key.toLowerCase():e.key));
window.addEventListener('blur',()=>held.clear());
window.addEventListener('wheel',e=>{if(s.mode==='preview')s.p=Math.max(0,Math.min(96,s.p+Math.sign(e.deltaY)*2))},{passive:true});
const touch=document.createElement('div');touch.id='touch';touch.hidden=true;document.body.append(touch);
for(const [label,key] of [['←','a'],['Jump',' '],['Interact','e'],['→','d']]){
  const button=document.createElement('button');button.textContent=label;button.onclick=()=>control(key);touch.append(button);
}
let lastSceneFrame=-Infinity;
function loop(now){
  const dt=Math.max(0,Math.min(.05,(now-previous)/1000));previous=now;time+=dt;
  try{pose?.update(now)}catch(error){console.warn(error);stopMotion();notifyMotion('Motion tracking stopped · Keyboard controls are active')}
  cameraBlocked=(enabling||!!pose?.blocked)&&['run','repair','gap','npc'].includes(s.mode);
  const lost=scene.isContextLost?.();
  $('graphics').hidden=!lost;
  if(!paused&&!cameraBlocked&&!lost)tick(dt);
  if(!lost&&(motionGuide.hidden||now-lastSceneFrame>=110)){scene.render(s,time);lastSceneFrame=now;}
  draw();requestAnimationFrame(loop);
}
const motionGuide=$('motionGuide');
$('enableCamera').onclick=()=>$('motion').click();
function motionAction(key){
  if(paused)return;
  if(!panel.hidden&&motionGuide.hidden){
    const choices=[...panel.querySelectorAll('button:not(:disabled)')];
    const current=choices.indexOf(document.activeElement);
    if(key==='a'||key==='d'){
      const step=key==='a'?-1:1;
      choices[(Math.max(0,current)+choices.length+step)%choices.length]?.focus();
    }
    if(key==='e'&&s.mode!=='gap')choices[Math.max(0,current)]?.click();
    return;
  }
  control(key);
}
function setCalibration(title,description,progress,status){
  motionGuide.hidden=false;
  const newStep=$('motionStep').textContent!==title;
  $('motionStep').textContent=title;
  const demo=$('motionDemo');
  const action={'Show an open palm':'open','Close your hand':'close','Swipe left':'left','Swipe right':'right','Swipe up':'up','Hold a fist':'hold'}[title];
  demo.hidden=!action;
  if(action&&demo.dataset.action!==action)demo.dataset.action=action;
  if(newStep&&action)sound.say('tutorial.'+guideCues[action]);
  $('motionStatus').hidden=!status;
  $('motionStatus').textContent=status||'';
  $('motionInstruction').textContent=description;
  const bar=$('motionProgress');
  if(progress===null)bar.removeAttribute('value');else bar.value=progress;
}
function notifyMotion(message,duration=4500){motionMessage=message;messageUntil=performance.now()+duration;}
function stopMotion(){
  if(!motionGuide.hidden&&pose)sound.stopSpeech();
  pose?.stop();pose=null;motionGuide.hidden=true;$('enableCamera').hidden=true;$('motion').textContent='Motion Controls';
}
$('dismissMotion').onclick=stopMotion;
$('motion').onclick=async()=>{
  if(enabling)return;
  if(pose){stopMotion();return}
  $('enableCamera').hidden=true;
  enabling=true;$('motion').textContent='Connecting…';
  $('dismissMotion').disabled=true;
  setCalibration('Connect your camera','Allow camera access to start motion calibration.',0);
  try{
    const {activate}=await import('./pose.js');
    pose=await activate($('tracker'),motionAction,(step,description,progress,status)=>{
      if(progress>=100){
        sound.stopSpeech();
        motionGuide.hidden=true;
        if(s.mode==='intro'||s.mode==='preview'||s.mode==='loadout')start(true);
        notifyMotion('Motion ready · Swipe to move and jump. Close a fist to interact.');
      }
      else setCalibration(step,description,progress,status);
    });
    $('motion').textContent='Use Keyboard';
  }catch(error){
    stopMotion();notifyMotion('Camera unavailable · Check permissions or use the keyboard');console.warn(error);
  }finally{enabling=false;$('dismissMotion').disabled=false}
};
(async()=>{
  const world=$('world');
  world.style.backgroundImage='url('+asset('reference')+')';
  try{
    scene=await makeScene(world);
    scene.render(s,0);
    $('start').disabled=false;
    $('loading').hidden=true;
    previous=performance.now();
    requestAnimationFrame(loop);
  }catch(error){
    console.error(error);$('loading').textContent='The 3D scene could not load. Check WebGL and reload.';
  }
})();
