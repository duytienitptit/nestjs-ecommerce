# Tài liệu Chi tiết Dự án eCommerce Monorepo

## 1. Kiến trúc Tổng quan (Architecture Overview)

Dự án được xây dựng theo mô hình **Monorepo**, giúp quản lý tập trung cả Frontend và Backend.

- **Root:** Quản lý chung qua `npm workspaces`.
- **Database:** PostgreSQL chạy trên Docker container, đảm bảo môi trường phát triển đồng nhất.
- **Backend (NestJS):** Thiết kế theo **Module Pattern**, mỗi tính năng là một module độc lập. Sử dụng **Prisma** làm ORM.
- **Frontend (Next.js):** (Đang triển khai) Sử dụng App Router.

## 2. Tech Stack & Phiên bản (Dependencies)

| Thành phần     | Công nghệ       | Phiên bản | Ghi chú                                        |
| :------------- | :-------------- | :-------- | :--------------------------------------------- |
| **Backend**    | NestJS          | 10.x      | Framework chính                                |
| **ORM**        | Prisma          | 5.21.0    | **Lưu ý:** Không dùng v7.x để tránh lỗi config |
| **Database**   | PostgreSQL      | 16-alpine | Chạy qua Docker                                |
| **Auth**       | JWT + Passport  | Latest    | Cơ chế xác thực                                |
| **Validation** | class-validator | Latest    | Kiểm tra dữ liệu đầu vào                       |

## 3. Cấu trúc Server (`apps/api`)

```
src/
├── app.module.ts       # Module gốc (Root), nơi import Config, Prisma, Auth
├── main.ts             # Entry point, config CORS và Validation Pipe
├── prisma/             # Global Module kết nối Database
│   ├── prisma.module.ts
│   └── prisma.service.ts
└── auth/               # Module Xác thực
    ├── auth.controller.ts  # Định nghĩa API (POST /register, /login)
    ├── auth.service.ts     # Logic (Hash pass, tạo Token)
    ├── jwt.strategy.ts     # Guard kiểm tra Token
    └── dto/                # Data Transfer Object (Kiểm tra input)
```

## 4. Nhật ký Triển khai & Giải thích Kỹ thuật

### ✅ Phase 1: Foundation Setup (Hoàn thành)

#### 4.1. Kết nối Database

- **Docker:** Sử dụng `docker-compose.yml` để tạo PostgreSQL instance.
  - _Tại sao?_ Không cần cài đặt rườm rà lên Windows, dễ dàng reset.
  - _Port:_ 3000 (App) và 5432 (Database).
- **Prisma Setup:**
  - Sử dụng `schema.prisma` để định nghĩa bảng.
  - **Khắc phục lỗi:** Đã hạ cấp Prisma về `v5.21.0` để ổn định việc config connection URL.
  - File config `prisma.service.ts` kế thừa `PrismaClient` để tái sử dụng connection.

#### 4.2. Module Authentication (Xác thực)

Chúng ta đã xây dựng luồng Auth chuẩn JWT (JSON Web Token):

1.  **Đăng ký (Register):**
    - Nhận `email`, `password` từ Client.
    - Dùng `bcrypt` hash password (không bao giờ lưu pass thô).
    - Lưu vào DB qua Prisma.
    - Trả về user info (đã loại bỏ field password).

2.  **Đăng nhập (Login):**
    - Nhận `email`, `password`.
    - Tìm user trong DB -> Nếu không thấy -> Báo lỗi.
    - Dùng `bcrypt.compare` so sánh pass nhập vào và pass hash trong DB.
    - Nếu đúng -> Dùng `JwtService` ký (sign) tạo ra chuỗi **Access Token**.

3.  **Bảo vệ Route (Guard):**
    - Đã cài đặt `JwtStrategy`.
    - Cơ chế: Client gửi Token lên Header `Authorization: Bearer <token>`. Server sẽ giải mã, nếu hợp lệ thì cho phép truy cập.

### 5. Hướng dẫn Vận hành (Operations Manual)

#### Khởi động Dự án

1.  **Bật Database:**
    ```bash
    docker-compose up -d
    ```
2.  **Chạy Backend Server:**
    ```bash
    npm run start:dev -w apps/api
    ```
    (Server chạy tại: `http://localhost:3000`)

#### Quản lý Database

- **Xem dữ liệu (GUI):**
  ```bash
  npx prisma studio   # Sau đó mở trình duyệt ở localhost:5555
  ```
- **Cập nhật cấu trúc bảng (Migration):**
  Khi sửa file `schema.prisma`, chạy lệnh:
  ```bash
  npx prisma migrate dev --name <ten_thay_doi>
  ```

#### Các lệnh Test API mẫu (dùng Node.js)

**Register:**

```javascript
fetch('http://localhost:3000/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@test.com',
    password: '123456',
    name: 'User',
  }),
})
  .then((r) => r.json())
  .then(console.log)
```

**Login:**

```javascript
fetch('http://localhost:3000/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'user@test.com', password: '123456' }),
})
  .then((r) => r.json())
  .then(console.log)
```

## 6. Known Issues & Fixes

- **Lỗi Prisma 7.x:** Gây lỗi khởi tạo Client trên NestJS. _Fix: Downgrade về 5.21.0._
- **Lỗi Port 5432 In Use:** Do xung đột với Postgres cài sẵn trên máy. _Fix: Tắt service cũ hoặc đổi port Docker._

---

**Trạng thái hiện tại:** Sẵn sàng cho Phase 2 (Module Product).
