# 使用官方 Node.js 运行时作为父镜像
FROM oven/bun:latest

# 设置工作目录
WORKDIR /app

# 复制 package.json 和 bun.lockb
COPY package.json bun.lockb* ./

# 安装依赖
RUN bun install --frozen-lockfile

# 复制项目文件
COPY . .

# 构建应用
RUN bun run build

# 暴露端口
EXPOSE 3000

# 创建数据目录
RUN mkdir -p /app/data

# 运行应用
CMD ["bun", "run", "start"]
