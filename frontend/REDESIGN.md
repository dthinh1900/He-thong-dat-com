# Frontend — Vietnam Post

Bản làm mới UI từ source gốc (React/Vite). Không thay đổi backend, database, API, JWT, route hay các phép tính nghiệp vụ. Không thêm dependency.

- Giao diện đăng nhập hai cột, hiển thị/ẩn mật khẩu.
- Điều hướng nhanh desktop; giữ menu tài khoản và menu thu gọn trên mobile.
- Lịch tiếng Việt, ô ngày dạng lưới, màu vàng / đỏ cam / vàng nhạt theo trạng thái, hiển thị ngày hiện tại. Tổng kết tháng đặt bên phải trên desktop và bên dưới trên mobile.
- Làm mới form mua vé, chợ vé, hồ sơ, tra cứu, quản trị và báo cáo.
- Các lớp CSS gốc được giữ; `src/styles/redesign.css` nạp cuối từ `src/main.jsx`.

## Cài đặt

Thay thư mục `frontend` gốc bằng thư mục này (sao lưu `.env` riêng trước). Mở terminal trong `frontend`, dùng Node >= 20.19:

```bash
npm ci
npm run dev
```

Backend phải hoạt động tại `http://localhost:8080` (Vite proxy mặc định), hoặc cấu hình `.env` theo `.env.example` để dùng địa chỉ khác. Không thêm `/api` vào `VITE_API_URL`.

```bash
npm run build
```

## Kiểm thử

Kiểm tra lại đăng nhập USER/ADMIN, lịch và trạng thái bản nháp, lưu/hoàn tác, thực đơn, mua vé, chợ vé, tra cứu phòng ban, hồ sơ, các tab quản trị và xuất Excel. Kiểm tra giao diện trên desktop và mobile. Bản sửa chỉ là UI; chưa xác nhận build hoặc smoke test với backend/PostgreSQL vì môi trường tạo file không có đủ các gói npm và backend đang chạy. Không sử dụng dữ liệu giả trong ứng dụng.
