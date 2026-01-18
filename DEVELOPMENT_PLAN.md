# Kế hoạch Phát triển Dự án eCommerce (Master Plan)

Tài liệu này phác thảo lộ trình phát triển chi tiết cho dự án eCommerce sử dụng NestJS (Backend) và Next.js (Frontend).

---

## 📅 Phase 1: Foundation (Nền tảng & Xác thực)

**Mục tiêu:** Xây dựng khung dự án vững chắc, kết nối Database, và hoàn thiện luồng xác thực người dùng.

- **1.1. Database Setup**
  - [x] Khởi tạo Monorepo & NestJS/Next.js.
  - [x] Thiết kế Schema Prisma cơ bản (`User`, `Product`, `Order`...).
  - [ ] Cấu hình kết nối PostgreSQL & Chạy Migration khởi tạo.
  - [ ] Tạo `PrismaService` (Global Module) để kết nối DB trong NestJS.

- **1.2. Authentication (AuthModule)**
  - [ ] Đăng ký (Register): Hash password (bcrypt), tạo User mới.
  - [ ] Đăng nhập (Login): Kiểm tra password, sinh JWT Token.
  - [ ] **Guard (Bảo vệ Route):** Tạo `JwtAuthGuard` để bảo vệ các API yêu cầu đăng nhập.
  - [ ] **Decorator:** Tạo custom decorator `@User()` để lấy thông tin user đang login.

---

## 📦 Phase 2: Product & Catalog (Quản lý Sản phẩm)

**Mục tiêu:** Cho phép Admin tạo sản phẩm và Khách hàng xem danh sách sản phẩm.

- **2.1. Products Module**
  - [ ] CRUD Sản phẩm (Tạo, Sửa, Xóa - Admin only).
  - [ ] Xem danh sách sản phẩm (Phân trang, Lọc theo Category, Giá).
  - [ ] Xem chi tiết sản phẩm.
- **2.2. Categories Module**
  - [ ] CRUD Danh mục.
  - [ ] Seed data (tạo dữ liệu mẫu) cho danh mục.

- **2.3. File Upload (Cơ bản)**
  - [ ] Upload ảnh sản phẩm (Lưu local hoặc Cloudinary).

---

## 🛒 Phase 3: Shopping Flow (Giỏ hàng & Đơn hàng)

**Mục tiêu:** Hoàn thiện luồng mua sắm cốt lõi của một trang Web bán hàng.

- **3.1. Shopping Cart (Tạm thời lưu Client-side hoặc Redis)**
  - _Note: Ban đầu có thể lưu giỏ hàng ở LocalStorage phía Frontend để đơn giản hóa._

- **3.2. Order Module**
  - [ ] Tạo đơn hàng (Checkout): Từ danh sách item -> Tạo bản ghi Order & OrderItem.
  - [ ] Trừ tồn kho (Inventory Check).
  - [ ] Lịch sử đơn hàng: Khách hàng xem lại các đơn đã đặt.
  - [ ] Cập nhật trạng thái đơn (Admin): Pending -> Shipped -> Delivered.

---

## 💬 Phase 4: Real-time Chat (Giao tiếp)

**Mục tiêu:** Xây dựng tính năng Chat hỗ trợ thời gian thực dùng WebSockets.

- **4.1. Gateway Setup**
  - [ ] Cấu hình `SocketGateway`.
  - [ ] Xác thực Socket (Mẹo: Dùng lại JWT Guard cho Socket).

- **4.2. Chat Logic**
  - [ ] Sự kiện `sendMessage`: Khách hàng gửi tin.
  - [ ] Sự kiện `receiveMessage`: Admin/Shop nhận tin.
  - [ ] Lưu lịch sử chat vào Database (`ChatMessage` table).

---

## 🎨 Phase 5: Frontend Development (Next.js)

**Mục tiêu:** Xây dựng giao diện người dùng và tích hợp với API.

- **5.1. UI Foundation**
  - [ ] Setup UI Library (TailwindCSS / Styled Component tùy chọn).
  - [ ] Xây dựng Layout chung (Header, Footer).
  - [ ] Cấu hình Axios/Fetch instance để gọi API.

- **5.2. Core Features UI**
  - [ ] Home Page (Show sản phẩm nổi bật).
  - [ ] Product List & Detail Page.
  - [ ] Login / Register Page.
  - [ ] User Profile & Order History.

- **5.3. Chat Widget**
  - [ ] Tạo bong bóng chat ở góc màn hình.
  - [ ] Tích hợp `socket.io-client` để chat real-time.

---

## 🛡️ Phase 6: Optimization & Admin (Nâng cao)

**Mục tiêu:** Hoàn thiện và tối ưu.

- **Admin Dashboard:** Thống kê doanh thu, quản lý user.
- **Security:** Rate limiting, Helmet, CORS config.
- **Validation:** Dùng `class-validator` để kiểm tra dữ liệu đầu vào chặt chẽ.

---

**Quy tắc làm việc:**
Chúng ta sẽ đi lần lượt từng Phase. Hoàn thành Phase nào, đánh dấu "Done" Phase đó rồi mới qua tiếp.
