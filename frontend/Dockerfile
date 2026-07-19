# Sử dụng môi trường Node.js bản nhẹ
FROM node:20-alpine

# Tạo thư mục làm việc
WORKDIR /app

# Copy file package và cài thư viện
COPY package*.json ./
RUN npm install

# Copy toàn bộ code vào
COPY . .

# Build code Next.js ra bản production
RUN npm run build

# Mở port mặc định của Next.js
EXPOSE 3000

# Lệnh chạy ứng dụng
CMD ["npm", "start"]