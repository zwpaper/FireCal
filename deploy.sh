#!/bin/bash

# 财富自由计算器 Docker 部署脚本

set -e

echo "🚀 开始部署财富自由计算器..."

# 检查 Docker 是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ Docker 未安装，请先安装 Docker"
    exit 1
fi

# 检查 Docker Compose 是否安装
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose 未安装，请先安装 Docker Compose"
    exit 1
fi

# 创建数据目录
echo "📁 创建数据目录..."
mkdir -p data

# 停止现有容器（如果存在）
echo "🛑 停止现有容器..."
docker-compose down || true

# 构建并启动服务
echo "🔨 构建并启动服务..."
docker-compose up --build -d

# 等待服务启动
echo "⏳ 等待服务启动..."
sleep 10

# 检查服务状态
echo "🔍 检查服务状态..."
if curl -f http://localhost:3000/api/health &> /dev/null; then
    echo "✅ 服务已成功启动！"
    echo "🌐 访问地址: http://localhost:3000"
else
    echo "❌ 服务启动失败，请检查日志:"
    docker-compose logs fire-cal
    exit 1
fi

echo "📊 查看服务状态:"
docker-compose ps

echo ""
echo "🎉 部署完成！"
echo "📝 常用命令:"
echo "   查看日志: docker-compose logs -f fire-cal"
echo "   重启服务: docker-compose restart fire-cal"
echo "   停止服务: docker-compose down"
echo "   更新服务: ./deploy.sh"
