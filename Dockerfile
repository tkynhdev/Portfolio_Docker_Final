FROM node:18-alpine

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy frontend tĩnh
COPY FE_Webportfolio ./FE_Webportfolio

# Copy package.json từ backend_wed
COPY backend_wed/package.json ./backend_wed/

# Cài đặt dependencies
WORKDIR /app/backend_wed
RUN npm install

# Copy toàn bộ code backend
COPY backend_wed .

# Thiết lập biến môi trường cho đường dẫn frontend
ENV FRONTEND_ROOT=/app/FE_Webportfolio

# Expose port
EXPOSE 5000

# Thiết lập WORKDIR về backend_wed và khởi chạy
WORKDIR /app/backend_wed
CMD ["npm", "start"]