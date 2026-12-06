import './style.css';
import { createScene } from './scene.js';
import { createControls } from './controls.js';

const controls = createControls();
const { state, config, dispatch } = controls;
const status = document.querySelector('#status');
const start = document.querySelector('#start');
const reset = document.querySelector('#reset');
const world = createScene(document.querySelector('#game'));
const actions = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'toggle', Escape: 'toggle', KeyE: 'interact', KeyS: 'duck', ArrowDown: 'duck' };
for (const [id, action] of [['interact','interact'],['start','toggle'],['reset','reset'],['left','left'],['right','right']]) {
  document.getElementById(id).addEventListener('click', () => dispatch(action));
}
window.addEventListener('keydown', event => {
  if (!actions[event.code]) return;
  event.preventDefault();
  if (!event.repeat) dispatch(actions[event.code]);
});
window.addEventListener('blur', () => dispatch('pause'));
document.addEventListener('visibilitychange', () => { if (document.hidden) dispatch('pause'); });
let last = 0;
function frame(now) {
  const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
  last = now;
  controls.update(dt);
  world.update(state);
  if (state.ready) {
    const progress = state.distance / config.length * 100;
    const canPickup = controls.canPickup();
    document.querySelector('#interact').disabled = !canPickup;
    document.querySelector('#interact').hidden = state.vehicle === 'bicycle';
    start.disabled = state.waitingForBike;
    start.textContent = state.running ? '暂停' : '开始 / 继续';
    status.textContent = `${state.running ? '前进中' : state.distance >= config.length ? '本次测试完成' : '已暂停'} · ${state.vehicle==='bicycle'?'骑行':'步行'} · ${['左','中','右'][state.lane + 1]}路线 · ${state.distance.toFixed(1)} / ${config.length} 米`;
    if(state.vehicle==='walk' && progress<8)status.textContent+=' · 前往右路拾取标记（开场左侧车为布景）';
    if(state.waitingForBike)status.textContent='安全拾取区 · 按 E 或点击获取自行车，继续旅程';
    else if(state.vehicle==='walk' && progress>=8 && progress<=16)status.textContent+=' · 移至右路，按 E 骑车';
    else if(state.feedback)status.textContent+=' · '+state.feedback;
    else if(state.stableTime>=8)status.textContent+=' · 已找到骑行节奏';
  }
  world.render();
  requestAnimationFrame(frame);
}
world.load().then(() => {
  state.ready = true;
  start.disabled = reset.disabled = false;
  document.documentElement.dataset.sceneReady = 'true';
}).catch(error => {
  console.error(error);
  status.textContent = '模型加载失败，请检查本地服务与模型路径后刷新。';
});
requestAnimationFrame(frame);
