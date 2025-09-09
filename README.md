# 财富自由计算器 (F.I.R.E. Calculator)

一个基于 Next.js 和 Shadcn UI 构建的财富自由计算器，帮助你规划通往财富自由的道路。

## 功能特性

### 📊 核心功能
- **复利计算**: 精确的复合利息增长模型
- **通胀调整**: 考虑通货膨胀对支出的影响
- **可视化图表**: 直观展示财富增长曲线
- **数据持久化**: 自动保存设置到浏览器本地存储

### 💰 输入参数
- **当前资金量**: 你的起始资金
- **每月支出**: 可按类别管理的月度固定支出
- **预期收益率**: 年化投资回报率
- **通货膨胀率**: 用于调整未来支出（默认 3%）
- **计算年限**: 财富增长的预测时间（默认 40 年）

### 📈 图表展示
- **总资产曲线**: 显示资金随时间的复利增长
- **累计收益**: 纯投资收益的累积
- **累计支出**: 考虑通胀后的总支出
- **鼠标悬停**: 显示具体月份的详细数值

## 技术栈

- **前端框架**: Next.js 15 (App Router)
- **UI 库**: Shadcn UI + Tailwind CSS
- **图表库**: Recharts
- **运行时**: Bun
- **类型安全**: TypeScript
- **图标**: Lucide React

## 安装和运行

### 方式一：直接运行

#### 前提条件
确保已安装 [Bun](https://bun.sh/)

#### 开发模式
```bash
cd apps/fire-cal
bun install
bun run dev
```

访问 http://localhost:3000

#### 生产构建
```bash
bun run build
bun run start
```

### 方式二：Docker 部署（推荐）

#### 前提条件
确保已安装 [Docker](https://www.docker.com/) 和 [Docker Compose](https://docs.docker.com/compose/)

#### 一键部署（推荐）
```bash
cd apps/fire-cal
./deploy.sh
```

#### 使用 Docker Compose 部署
```bash
cd apps/fire-cal
docker-compose up -d
```

#### 手动构建和运行
```bash
# 构建镜像
docker build -t fire-cal .

# 运行容器（带数据持久化）
docker run -d \
  --name fire-cal \
  -p 3000:3000 \
  -v $(pwd)/data:/app/data \
  --restart unless-stopped \
  fire-cal
```

#### 查看容器状态
```bash
# 查看运行状态
docker-compose ps

# 查看日志
docker-compose logs -f fire-cal

# 停止服务
docker-compose down
```

#### 数据持久化
- Docker 部署会自动在宿主机创建 `./data` 目录
- 所有用户设置都保存在此目录中
- 容器重启后数据不会丢失

## 使用说明

### 1. 基础设置
在左侧的"基础设置"卡片中输入：
- 当前资金量（元）
- 预期年化收益率（%）
- 通货膨胀率（%）
- 计算年限（年）

### 2. 每月支出管理
在"每月固定支出"卡片中：
- 添加支出类别（如食物、住房、交通等）
- 设置每个类别的月度金额
- 可随时增删改支出项目

### 3. 查看结果
- 右侧显示财富预测摘要
- 下方图表展示详细的增长曲线
- 鼠标悬停图表可查看具体数值

## 计算逻辑

### 复利公式
```
月收益率 = 年收益率 / 12
每月收益 = 当前资金 × 月收益率
```

### 通胀调整
```
通胀系数 = (1 + 月通胀率)^月数
调整后支出 = 原支出 × 通胀系数
```

### 资金更新
```
下月资金 = 当前资金 + 月收益 - 调整后月支出
```

## 项目结构

```
src/
├── app/
│   ├── layout.tsx          # 根布局
│   ├── page.tsx            # 主页面
│   └── globals.css         # 全局样式
├── components/
│   ├── ui/                 # Shadcn UI 组件
│   ├── SettingsForm.tsx    # 基础设置表单
│   ├── ExpenseForm.tsx     # 支出管理表单
│   └── WealthChart.tsx     # 财富图表组件
├── lib/
│   ├── utils.ts            # 工具函数
│   ├── calculator.ts       # 计算逻辑
│   └── storage.ts          # 数据存储
└── types/
    └── index.ts            # TypeScript 类型定义
```

## 数据存储

### 本地开发
应用会优先使用服务器端 API 存储，同时使用浏览器的 `localStorage` 作为备选。

### Docker 部署
- **主要存储**: 数据保存在服务器端的 `/app/data/settings.json` 文件中
- **数据持久化**: 通过 Docker volume 映射到宿主机的 `./data` 目录
- **备选存储**: 浏览器 localStorage（当服务器 API 不可用时自动降级）
- **重启安全**: Docker 容器重启后数据完全保留

存储的数据包括：
- 初始资金设置
- 所有支出类别和金额
- 收益率和通胀率设置
- 计算年限设置

## 故障排除

### CSS 样式不显示？

如果页面样式很简单，没有特殊效果：

1. **快速诊断**: 访问 `http://localhost:3000/diagnostic`
2. **检查配置**: 运行 `node check-styles.js`
3. **清理重建**: `rm -rf .next && bun run build && bun run dev`
4. **硬刷新**: `Ctrl+F5` 或 `Cmd+Shift+R`

详细故障排除指南请查看 [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

### 测试页面

- 主应用: http://localhost:3000
- 样式测试: http://localhost:3000/test
- 诊断页面: http://localhost:3000/diagnostic

## 免责声明

此工具仅供参考，实际投资收益可能存在差异。投资有风险，请谨慎决策。

## 开发说明

### 添加新功能
1. 在 `types/index.ts` 中定义类型
2. 在 `lib/calculator.ts` 中实现计算逻辑
3. 在对应组件中添加 UI 界面
4. 确保数据持久化正常工作

### 样式定制
项目使用 Tailwind CSS，可在 `tailwind.config.js` 中自定义主题。

### 图表定制
使用 Recharts 库，可在 `WealthChart.tsx` 中调整图表样式和交互。
