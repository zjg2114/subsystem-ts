# 使用 Node.js 20 镜像
FROM node:18.19.1-alpine as builder
 
# 安装 Git（如果需要）
# RUN apk add --no-cache git
 
# 设置工作目录
WORKDIR /app
 
# 复制 package.json 和 package-lock.json
COPY package*.json ./
 
# 复制 .npmrc 文件（如果需要）
COPY .npmrc .
 
 
# 安装项目依赖
RUN npm install -g pnpm@latest --registry=https://registry.npmmirror.com --no-frozen-lockfile --prefer-offline
 
# 复制项目文件
COPY . .
 
# 构建项目（如果需要）
RUN pnpm run build

# 生产阶段
FROM nginx:1.25-alpine

# 删除默认配置文件
RUN rm /etc/nginx/conf.d/default.conf

# 从构建阶段复制构建好的静态文件
COPY --from=builder /app/dist /usr/share/nginx/html

# 复制自定义 Nginx 配置
COPY build/nginx.conf /etc/nginx/conf.d/default.conf

# 添加健康检查端点
RUN echo "OK" > /usr/share/nginx/html/healthz
 
# 暴露 80 端口 (HTTP) 和 443 (HTTPS)
EXPOSE 80
EXPOSE 443

CMD ["nginx", "-g", "daemon off;"]  
