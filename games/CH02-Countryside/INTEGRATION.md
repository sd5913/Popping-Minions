# 主项目整合边界

参照当前 `games/open-wild/src/ARCHITECTURE.md` 和 `src/chapters/chapter2/index.js`。

主项目已使用章节模块对象，包含 `data`、`copy`、`feedback`、`narration`、`dialogue`、`scene`、`builders`、`hooks`。第二章独立原型不创建不兼容的体感识别器，也不修改共享引擎。

| 接口 | 本原型状态 | 整合要求 |
| --- | --- | --- |
| 语义动作 | controls.dispatch(left/right/toggle/pause/reset) | 由共享输入适配器转发；未连接体感 |
| 章节进入 | load 完成后手动开始 | 接入共享 Runner 生命周期；未完成 |
| 章节完成 | 110 米后暂停测试 | 不能当作主游戏完成事件；后续通过章节 onComplete |
| 记忆 | 无独立存储 | 复用 inventory、collected、memories，M04 去重；未完成 |
| 模型路径 | BASE_URL + models/chapter2.glb | 支持 Vite 相对 base，最终使用主项目资源路径 |
| 坐标 | GLB 已由 Blender 转为 Three.js Y-up | 不再二次变换 |

V7 的 G1/G4/G5/G3/G8 与主项目当前输入实现不是已经完成的同一接口。需与主项目负责人确认动作转发、追踪丢失暂停及冷却后再接入。仓库中的旧第二章剧情/拾取物与 V7 不一致，也不能直接声称已按 V7 完成。

上传独立开发分支供团队审阅；未经团队流程不合并 main，不触发主站替换。
