// Keyboard and future body-input adapters share these semantic actions.
export function createControls() {
  const state = { ready: false, running: false, lane: 0, x: 0, distance: 0 };
  const config = { length: 110, speed: 2.5, laneWidth: 1.7 };
  function dispatch(action) {
    if (!state.ready) return;
    if (action === 'reset') Object.assign(state, { running: false, lane: 0, x: 0, distance: 0 });
    if (action === 'pause') state.running = false;
    if (action === 'toggle' && state.distance < config.length) state.running = !state.running;
    if (state.running && action === 'left') state.lane = Math.max(-1, state.lane - 1);
    if (state.running && action === 'right') state.lane = Math.min(1, state.lane + 1);
  }
  function update(dt) {
    if (!state.running) return;
    state.distance = Math.min(config.length, state.distance + config.speed * dt);
    state.x += (state.lane * config.laneWidth - state.x) * (1 - Math.exp(-8 * dt));
    if (state.distance >= config.length) state.running = false;
  }
  return { state, config, dispatch, update };
}
