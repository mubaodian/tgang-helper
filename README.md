# 提肛助手 (tgang-helper)

科学盆底肌训练 Web 应用，帮助你通过规律的凯格尔运动改善盆底肌健康。

## 功能特性

- **分级别课程** — 10 套预设训练课程，覆盖男性/女性/通用，初级/中级/高级
- **呼吸动画引导** — 收缩/放松/保持三阶段，Framer Motion 驱动的呼吸球动画
- **语音指令** — 基于 Web Speech API 的中文语音倒计时和动作提示
- **姿势检测** — 可选开启摄像头，通过 MediaPipe Pose 实时检测身体姿势，评估肩部/脊柱/头部姿态
- **AI 姿势纠正** — 检测到不良姿势时，通过 DeepSeek V4 API 生成个性化纠正建议
- **训练记录** — localStorage 本地存储，包含日历热力图、Recharts 统计图表、训练历史列表
- **连续天数** — 记录训练连续天数，鼓励坚持

## 技术栈

| 类别 | 技术 |
|---|---|
| 框架 | Next.js 14 (App Router) |
| 语言 | TypeScript |
| 样式 | Tailwind CSS |
| 动画 | Framer Motion |
| 图表 | Recharts |
| 姿势检测 | `@mediapipe/tasks-vision` (PoseLandmarker, WASM) |
| AI 接口 | DeepSeek V4 (OpenAI SDK 兼容格式) |
| 语音 | Web Speech API (SpeechSynthesis) |
| 存储 | localStorage |

## 快速开始

### 环境要求

- Node.js 18+
- npm 9+

### 安装

```bash
git clone <repo-url>
cd tgang-helper
npm install
```

### 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，填入 DeepSeek API Key（可选，不影响核心训练功能）：

```env
DEEPSEEK_API_KEY=你的API密钥
```

> 获取密钥：https://platform.deepseek.com/

### 开发运行

```bash
npm run dev
```

浏览器访问 `http://localhost:3000`

### 生产构建

```bash
npm run build
npm start
```

## 项目结构

```
tgang-helper/
├── app/
│   ├── layout.tsx              # 根布局
│   ├── page.tsx                # 首页：课程选择 + 每日统计
│   ├── globals.css             # 全局样式
│   ├── train/[courseId]/
│   │   └── page.tsx            # 训练页面
│   ├── history/
│   │   └── page.tsx            # 训练历史、日历、图表
│   └── api/posture-advice/
│       └── route.ts            # AI 姿势建议 API
├── components/
│   ├── ui/                     # UI 组件
│   │   ├── BreathingCircle     # 呼吸动画圆
│   │   ├── PoseGuide           # 姿势示意图 (SVG)
│   │   ├── CourseCard          # 课程卡片
│   │   ├── TimerRing           # 圆形倒计时
│   │   ├── CameraView          # 摄像头 + 姿势叠加
│   │   ├── CalendarHeatmap     # 训练日历热力图
│   │   ├── StatsCharts         # 统计图表 (Recharts)
│   │   └── NavBar              # 底部导航
│   └── training/               # 训练组件
│       ├── Trainer             # 训练主控制器
│       ├── ActionPhase         # 训练动作阶段
│       └── RestPhase           # 休息阶段
├── hooks/
│   ├── useTraining.ts          # 训练状态机
│   ├── usePoseDetection.ts     # 摄像头 + 姿势检测
│   └── useSpeech.ts            # 语音合成
├── lib/
│   ├── courses.ts              # 课程定义 (10套)
│   ├── storage.ts              # localStorage CRUD
│   ├── speech.ts               # Web Speech API 封装
│   ├── pose-detector.ts        # MediaPipe 初始化
│   └── posture-analysis.ts    # 姿势分析算法
└── types/
    └── index.ts                # TypeScript 类型定义
```

## 使用说明

### 1. 选择课程

首页展示所有训练课程，可按**性别**（全部/男性/女性）和**难度**（全部/初级/中级/高级）筛选。

### 2. 开始训练

点击课程卡片进入训练页面：
- **3 秒倒计时**准备
- **收缩阶段** — 跟随呼吸球收缩盆底肌
- **放松阶段** — 跟随呼吸球放松
- **组间休息** — 短暂休息后进入下一组
- 全程有中文语音提示

### 3. 姿势检测（可选）

在训练页面底部点击"开启检测"：
- 首次使用需允许摄像头权限
- 系统自动下载姿势检测模型（约 20MB，仅首次）
- 摄像头画面会出现骨架线，实时显示姿势评分
- 检测到不良姿势时，会调用 AI 接口给出纠正建议

### 4. 查看记录

底部导航切换到"记录"页面：
- 日历热力图展示本月训练分布
- 柱状图展示近两周训练时长趋势
- 训练日志列表显示每次训练的详情

## 课程列表

| 课程 | 适用 | 难度 | 时长 |
|---|---|---|---|
| 男性初级 | 男性 | 初级 | 5 分钟 |
| 男性中级 | 男性 | 中级 | 8 分钟 |
| 男性高级 | 男性 | 高级 | 12 分钟 |
| 女性初级 | 女性 | 初级 | 5 分钟 |
| 女性中级 | 女性 | 中级 | 8 分钟 |
| 女性高级 | 女性 | 高级 | 12 分钟 |
| 快速入门 | 通用 | 初级 | 3 分钟 |
| 核心力量 | 通用 | 中级 | 10 分钟 |
| 放松训练 | 通用 | 初级 | 7 分钟 |
| 日常维护 | 通用 | 中级 | 6 分钟 |

## 浏览器支持

建议使用 Chrome / Edge 最新版本，以获得完整的语音合成和姿势检测体验。

## License

MIT
