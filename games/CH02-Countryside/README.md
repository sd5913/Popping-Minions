# CH02 · 别人的速度 / Countryside

第二章独立开发环境。只参考 CH04-River 的目录组织，场景内容以 V7 第二章及用户田野参考图为准。不会替换 `games/open-wild` 主游戏。

## 启动与构建

Node.js 20.19+ 或 22.12+；推荐 Node.js 24。使用 pnpm（此项目含锁文件）：

```sh
cd games/CH02-Countryside
pnpm install
pnpm dev
```

打开终端输出的本地地址。检查及正式构建：

```sh
pnpm check
pnpm build
pnpm preview
```

也可使用 npm install / npm run dev；请勿混用包管理器更新依赖锁文件。

## 文件结构

```text
CH02-Countryside/
├── index.html
├── main.js             # 加载、UI、生命周期
├── controls.js         # 语义动作与移动状态
├── scene.js            # Three.js 场景、摄像机与分层背景
├── flowers.js          # 固定种子随机花簇
├── fences.js           # 断续田野木围栏
├── village.js          # 山坡村落与钟楼
├── style.css
├── package.json
├── pnpm-lock.yaml
├── INTEGRATION.md
├── Asset_Sources.md
└── public/
    ├── models/chapter2.glb
    └── textures/
        ├── sky/        # 暖色云层
        ├── mountains/  # 蓝灰远山
        ├── terrain/    # 蜂蜜色土路、地面
        ├── houses/     # 奶油石墙、陶瓦屋顶、百叶窗
        ├── trees/      # 橄榄绿阔叶树、柏树
        ├── flowers/
        ├── grass/
        ├── fences/     # 不规则木栏杆
        ├── bridges/    # 木板桥
        ├── lamps/      # 木架提灯
        ├── vehicles/   # 自行车
        ├── obstacles/
        ├── landmarks/  # 远村、钟面
        ├── npc/
        ├── ui/
        └── vfx/
```

空目录使用 `.gitkeep` 保留，不代表素材已交付。现有模型贴图内嵌于 GLB；后续独立贴图按类别存入 textures。

## 本阶段功能与验证

- 原始 Blender 模型导出副本；移除会导致网页过曝的导出太阳光，原 .blend 未修改。
- 保留已确认的入口坐标与 1.91 米视线高度。
- 2.5 米/秒自动前进；三路线间距 1.7 米；平滑换道；110 米测试终点。
- A/D、左右键或屏幕按钮换道；空格/Esc 暂停；回到起点；窗口失焦时暂停。
- 独立天空 Shader 与三层远山几何体，首轮视觉草案，尚需用户确认。
- 语法及移动状态检查已通过。正式构建及浏览器检查结果见 PROGRESS.md。

目前仅为环境与移动原型，不包含自行车获取、NPC、障碍、记忆收集、体感或章节切换。不要把此原型当作完整 V7 第二章。

## 浏览器验收

先在起点检查地平线与入口构图，再开始前进，分别切换三条路线。确认天空和远山在移动中有自然空间关系、没有遮挡道路；确认暂停与重置。在截图记录分辨率和行进距离。一次确认一种素材后再更换下一种。
