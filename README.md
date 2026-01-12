# Pizza Online Service-Oriented Architecture

Một hệ thống website bán pizza trực tuyến hoàn chỉnh với kiến trúc Service-Oriented, hỗ trợ CRUD, xác thực JWT, quản lý đơn hàng và chat realtime.

## Yêu Cầu Hệ Thống

- Node.js 18+
- MySQL 8+
- Docker & Docker Compose (tùy chọn)
- npm hoặc yarn

## Cấu Trúc Dự Án

```
pizza-online-service-oriented/
├── backend/               # Node.js Express API
│   ├── src/
│   │   ├── app.js        # Express app & Socket.IO
│   │   ├── db.js         # MySQL connection pool
│   │   ├── socket.js     # Real-time chat
│   │   ├── controllers/  # Request handlers
│   │   ├── models/       # Database queries
│   │   ├── middlewares/  # Auth & upload
│   │   └── routes/       # API endpoints
│   ├── package.json
│   ├── server.js
│   └── Dockerfile
├── frontend/              # React + Vite
│   ├── src/
│   │   ├── api/          # API client
│   │   ├── components/   # React components
│   │   ├── context/      # State management
│   │   ├── pages/        # Page components
│   │   └── styles/       # CSS files
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── pizza.sql             # Database schema
└── docker-compose.yml    # Docker services

```

## Cài Đặt Nhanh

### 1. Setup Database

```bash
# Tạo database
mysql -u root -p < pizza.sql
```

### 2. Setup Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev  # chạy với nodemon
```

Backend chạy tại: http://localhost:3000

### 3. Setup Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev  # chạy Vite dev server
```

Frontend chạy tại: http://localhost:5173

## Cài Đặt Với Docker

```bash
# Build và chạy tất cả services
docker-compose up --build

# Services sẽ chạy tại:
# - API: http://localhost:3000
# - Frontend: http://localhost:5173
# - MySQL: localhost:3306
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/change-password` - Đổi mật khẩu

### Pizzas
- `GET /api/pizzas` - Danh sách pizza (hỗ trợ filter)
- `GET /api/pizzas/:id` - Chi tiết pizza
- `POST /api/pizzas` - Tạo (admin)
- `PUT /api/pizzas/:id` - Cập nhật (admin)
- `DELETE /api/pizzas/:id` - Xóa (admin)

### Orders
- `GET /api/orders` - Danh sách đơn hàng
- `GET /api/orders/:id` - Chi tiết đơn
- `POST /api/orders` - Tạo đơn hàng
- `PUT /api/orders/:id` - Cập nhật trạng thái (admin)

### Banners
- `GET /api/banners` - Danh sách banner

### Contacts
- `POST /api/contacts` - Gửi liên hệ
- `GET /api/contacts` - Danh sách (admin)

## Tính Năng Chính

✅ **Xác Thực JWT** - Đăng ký, đăng nhập, bảo mật token
✅ **Quản Lý Pizza** - CRUD với hình ảnh và kích cỡ
✅ **Giỏ Hàng** - Thêm/xóa/cập nhật (lưu localStorage)
✅ **Đặt Hàng** - Tạo đơn với items, kích cỡ, số lượng
✅ **Lịch Sử Đơn** - Xem trạng thái đơn hàng
✅ **Chat Realtime** - Socket.IO giữa user và admin
✅ **Quản Lý Admin** - Dashboard, quản lý sản phẩm/người dùng
✅ **Responsive Design** - Mobile-friendly
✅ **Toast Notifications** - Thông báo hành động

## Công Nghệ Sử Dụng

### Backend
- Express.js - Web framework
- MySQL2/promise - Database
- JWT - Authentication
- Socket.IO - Real-time communication
- Multer - File upload
- bcryptjs - Password hashing

### Frontend
- React 19 - UI library
- Vite - Build tool
- React Icons - Icon library
- Socket.IO Client - Real-time chat
- Context API - State management

## Cấu Trúc Database

### Bảng Chính
- **users** - Người dùng (admin/staff/customer)
- **categories** - Danh mục pizza
- **pizzas** - Thông tin pizza
- **pizza_images** - Hình ảnh pizza
- **pizza_sizes** - Kích cỡ (S, M, L)
- **orders** - Đơn hàng
- **order_items** - Chi tiết đơn hàng
- **banners** - Banner quảng cáo
- **contacts** - Tin nhắn liên hệ

## Vai Trò Người Dùng

- **Admin** - Quản lý toàn bộ hệ thống
- **Staff** - Quản lý đơn hàng
- **Customer** - Mua hàng, xem lịch sử

## Hướng Dẫn Sử Dụng

### 1. Trang Chủ
- Xem danh sách pizza
- Lọc theo danh mục, giá
- Tìm kiếm pizza

### 2. Chi Tiết Sản Phẩm
- Xem hình ảnh, mô tả
- Chọn kích cỡ, số lượng
- Thêm vào giỏ hàng

### 3. Giỏ Hàng
- Xem items trong giỏ
- Cập nhật số lượng
- Xóa item

### 4. Thanh Toán
- Nhập địa chỉ giao hàng
- Chọn phương thức thanh toán
- Tạo đơn hàng

### 5. Hồ Sơ Người Dùng
- Xem thông tin tài khoản
- Xem lịch sử đơn hàng
- Đổi mật khẩu, đăng xuất

### 6. Admin Dashboard
- Thống kê doanh số
- Quản lý đơn hàng
- Quản lý sản phẩm
- Quản lý người dùng

## Biến Môi Trường

### Backend (.env)
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=pizza_online
PORT=3000
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

## Triển Khai

### Heroku / Railway
1. Tạo tệp `Procfile` ở thư mục root
2. Cấu hình variables môi trường
3. Deploy từ GitHub

### AWS / Azure
1. Tạo EC2/App Service instance
2. Install Node.js, MySQL
3. Clone repo, cài đặt dependencies
4. Chạy backend/frontend services
5. Cấu hình domain, SSL

## Tài Liệu API Chi Tiết

### POST /api/auth/register
```json
{
  "email": "user@example.com",
  "mat_khau": "password123",
  "ten": "John Doe"
}
```

### POST /api/orders
```json
{
  "dia_chi_giao": "123 Main St",
  "phuong_thuc_thanh_toan": "cash",
  "items": [
    {
      "pizza_id": 1,
      "size_id": 2,
      "so_luong": 2
    }
  ]
}
```

## Xử Lý Lỗi

- **401** - Unauthorized (token không valid)
- **403** - Forbidden (không có quyền)
- **404** - Not found (resource không tồn tại)
- **500** - Server error

## Performance Tips

1. **Database** - Thêm indexes trên Foreign Keys
2. **Caching** - Redis cho session/cart
3. **Images** - Compress ảnh, sử dụng CDN
4. **API** - Pagination cho danh sách
5. **Frontend** - Code splitting, lazy loading

## Troubleshooting

### Backend không kết nối MySQL
```bash
# Kiểm tra MySQL chạy
mysql -u root -p

# Kiểm tra .env variables
cat backend/.env
```

### Frontend hiển thị lỗi CORS
```bash
# Đảm bảo backend CORS enabled
# Kiểm tra VITE_API_BASE_URL chính xác
```

### Socket.IO chat không hoạt động
```bash
# Kiểm tra port 3000 không bị block
# Xác nhận Socket.IO client/server match version
```

## Liên Hệ & Support

- Email: info@pizzaonline.com
- Phone: 1900-XXXX
- Issue Tracker: GitHub Issues

## License

MIT License - Xem LICENSE file

---

**Phát Triển Ứng Dụng Hướng Dịch Vụ (Service-Oriented Architecture)**
Dự án này được xây dựng theo kiến trúc SOA với các microservices riêng biệt, từng cái có trách nhiệm cụ thể và có thể scale độc lập.
