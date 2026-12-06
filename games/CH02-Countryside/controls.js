import { obstacleSpecs } from './obstacle-data.js';
// Keyboard and future body-input adapters share these semantic actions.
export function createControls() {
  const state = { ready: false, running: false, lane: 0, x: 0, distance: 0, vehicle: 'walk', waitingForBike: false, stableTime: 0, waitTime: 0, duckTime: 0, elapsed: 0, slowTime: 0, feedback: '', hit: new Set() };
  const config = { length: 110, speed: 2.5, laneWidth: 1.7 };
  function canPickup() {
    const progress=state.distance/config.length*100;
    return state.ready && state.vehicle==='walk' && (state.waitingForBike || (progress>=8 && progress<=16 && state.lane===1));
  }
  function dispatch(action) {
    if (!state.ready) return;
    if (action === 'reset') Object.assign(state, { running: false, lane: 0, x: 0, distance: 0, vehicle: 'walk', waitingForBike: false, stableTime: 0, waitTime: 0, duckTime: 0, elapsed: 0, slowTime: 0, feedback: '', hit: new Set() });
    const progress = state.distance / config.length * 100;
    if (action === 'interact' && canPickup()) {
      state.vehicle = 'bicycle'; state.waitingForBike = false; state.running = true;
    }
    if(action==='duck' && state.running)state.duckTime=1.3;
    if (action === 'pause') state.running = false;
    if (action === 'toggle' && !state.waitingForBike && state.distance < config.length) state.running = !state.running;
    if (state.running && action === 'left') state.lane = Math.max(-1, state.lane - 1);
    if (state.running && action === 'right') state.lane = Math.min(1, state.lane + 1);
  }
  function update(dt) {
    if (!state.running) return;
    state.elapsed+=dt;
    state.duckTime=Math.max(0,state.duckTime-dt);
    const waiting=state.waitTime>0;
    state.waitTime=Math.max(0,state.waitTime-dt);
    const previousDistance=state.distance;
    state.slowTime=Math.max(0,state.slowTime-dt);
    if(!state.slowTime && !state.waitTime)state.feedback='';
    state.distance = Math.min(config.length, state.distance + (state.vehicle === 'bicycle' ? config.speed : config.speed * .58) * (waiting?0:1) * (state.slowTime>0?.58:1) * dt);
    if(state.vehicle === 'walk' && state.distance >= config.length * .22){
      state.distance=config.length*.22;state.waitingForBike=true;state.running=false;
    }
    for(const spec of obstacleSpecs){
      const at=spec.progress/100*config.length;
      if(previousDistance<at && state.distance>=at && !state.hit.has(spec.id)){
        state.hit.add(spec.id);
        if(spec.kind==='rider')continue;
        if(Math.abs(state.x-spec.lane*config.laneWidth)<.72){
          if(spec.kind==='branch' && state.duckTime>0)continue;
          if(spec.kind==='sheep'){state.distance=at;state.waitTime=2.4;state.feedback='羊群正在过路，自动刹车等待';continue;}

          state.slowTime=spec.kind==='mud'?1.3:.9;state.stableTime=0;
          state.feedback=spec.kind==='branch'?'碰到低枝，放慢速度继续前进':spec.kind==='mud'?'溅起一点水花，慢下来再出发':'碎石轻轻颠簸，稳住车把';
        }
      }
    }
    if(state.vehicle === 'bicycle' && !state.slowTime)state.stableTime+=dt;
    state.x += (state.lane * config.laneWidth - state.x) * (1 - Math.exp(-8 * dt));
    if (state.distance >= config.length) state.running = false;
  }
  return { state, config, dispatch, update, canPickup };
}
