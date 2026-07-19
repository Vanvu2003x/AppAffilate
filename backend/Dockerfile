# Sử dụng môi trường Node.js bản nhẹ (alpine)
FROM node:20-alpine

# Cài đặt thư viện OpenSSL (cần thiết cho Prisma)
RUN apk add --no-cache openssl

# Tạo thư mục làm việc trong container
WORKDIR /app

# Copy 2 file package vào trước để cài thư viện
COPY package*.json ./

# Cài đặt các thư viện
RUN npm install

# Copy thư mục prisma vào và tạo Prisma Client
COPY prisma ./prisma/
RUN npx prisma generate

# Copy toàn bộ code còn lại vào
COPY . .

# Mở port (Giả sử backend của bạn chạy port 5000, nếu khác bạn sửa lại nhé)
EXPOSE 5000

# Lệnh chạy ứng dụng khi container khởi động
CMD ["npm", "start"]