// Keyboard and future body-input adapters share these semantic actions.
export function createControls() {
  const state = { ready: false, running: false, lane: 0, x: 0, distance: 0, vehicle: 'walk', waitingForBike: false, stableTime: 0 };
  const config = { length: 110, speed: 2.5, laneWidth: 1.7 };
  function canPickup() {
    const progress=state.distance/config.length*100;
    return state.ready && state.vehicle==='walk' && (state.waitingForBike || (progress>=8 && progress<=16 && state.lane===1));
  }
  function dispatch(action) {
    if (!state.ready) return;
    if (action === 'reset') Object.assign(state, { running: false, lane: 0, x: 0, distance: 0, vehicle: 'walk', waitingForBike: false, stableTime: 0 });
    const progress = state.distance / config.length * 100;
    if (action === 'interact' && canPickup()) {
      state.vehicle = 'bicycle'; state.waitingForBike = false; state.running = true;
    }
    if (action === 'pause') state.running = false;
    if (action === 'toggle' && !state.waitingForBike && state.distance < config.length) state.running = !state.running;
    if (state.running && action === 'left') state.lane = Math.max(-1, state.lane - 1);
    if (state.running && action === 'right') state.lane = Math.min(1, state.lane + 1);
  }
  function update(dt) {
    if (!state.running) return;
    state.distance = Math.min(config.length, state.distance + (state.vehicle === 'bicycle' ? config.speed : config.speed * .58) * dt);
    if(state.vehicle === 'walk' && state.distance >= config.length * .22){
      state.distance=config.length*.22;state.waitingForBike=true;state.running=false;
    }
    if(state.vehicle === 'bicycle')state.stableTime+=dt;
    state.x += (state.lane * config.laneWidth - state.x) * (1 - Math.exp(-8 * dt));
    if (state.distance >= config.length) state.running = false;
  }
  return { state, config, dispatch, update, canPickup };
}
