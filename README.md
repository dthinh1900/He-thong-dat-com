# Đặt cơm trưa

Ứng dụng nội bộ để đăng ký suất ăn, mua thêm, chuyển nhượng vé và quản lý suất ăn theo phòng ban. Dự án dùng React/Vite, Java 21, Spring Boot và PostgreSQL.

## Bắt đầu

1. [Tổng quan chức năng và hướng dẫn sử dụng](docs/USER_GUIDE.md)
2. [Cài đặt, kết nối PostgreSQL và chạy local từ GitHub](docs/LOCAL_SETUP.md)
3. [Triển khai lên Vercel, Render và PostgreSQL](docs/DEPLOYMENT.md)

Xem [kiến trúc](docs/ARCHITECTURE.md), [API Admin](docs/ADMIN_API.md), [đặc tả](spec.md) và [biên bản kiểm thử](docs/verification.md) để review thay đổi.

## Nhật ký backend

Flyway V14 tạo hai bảng log kỹ thuật khi backend khởi động.

- Spring Boot ghi cùng sự kiện ra terminal và `logs/application-YYYY-MM-DD.log` theo giờ Việt Nam. Nếu khởi chạy từ `backend/`, tệp nằm ở `backend/logs/`. Đặt `APP_LOG_DIR` để đổi thư mục. Logback giữ tối đa 30 ngày lịch sử, với giới hạn 1 GB cho các tệp lịch sử. Thư mục log mặc định được Git bỏ qua. Các dòng riêng của Maven, Vite và lệnh shell nằm ngoài luồng logging của backend.
- PostgreSQL lưu phương thức, mẫu route, mã HTTP và thời lượng trong `api_request_logs`. Lấy `X-Request-Id` từ HTTP response và tìm cùng mã trong tệp hoặc cột `request_id`. API bị chặn trước controller dùng mẫu nhóm như `/api/admin/**`. Metadata kỹ thuật bỏ qua thông tin xác thực, body, cookie, query string và tham số URL.
- `scheduled_job_logs` lưu kết quả từng lần job hết hạn bài bán vé chạy. Tìm `run_id` trong DB hoặc `jobRunId` trong file. `audit_logs` phục vụ lịch sử nghiệp vụ vé. Ghi log kỹ thuật vào PostgreSQL chạy nền. Nếu hàng đợi đầy hoặc ghi DB lỗi, kiểm tra console và file. Hai bảng log kỹ thuật chưa có tác vụ tự xóa dữ liệu.

```sql
SELECT request_id, method, route, status_code, duration_ms, started_at
FROM api_request_logs
ORDER BY started_at DESC
LIMIT 20;

SELECT run_id, job_name, status, affected_count, error_type, duration_ms, started_at
FROM scheduled_job_logs
ORDER BY started_at DESC
LIMIT 20;
```
