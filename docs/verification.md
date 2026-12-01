# Bằng chứng kiểm thử sprint

## Delta ngày bán vé và giờ chốt 30/11/2026

- Given 30/11 là ngày hiện tại và còn trước 12:00 giờ Việt Nam, When nhân viên mở Chuyển nhượng vé, Then có thể chọn hôm nay để đăng bán vé sẵn có; API cũng cho phép đăng bán và nhận vé cho hôm nay.
- Given đã đến 12:00 giờ Việt Nam, When nhân viên đăng bán hoặc nhận vé cho hôm nay, Then API từ chối yêu cầu. Đăng ký hoặc bỏ chọn vé ăn hôm nay vẫn bị khóa.
- Given giờ địa phương là 08:00 ngày 30/11, When nhân viên đăng ký ngày 1/12, Then giờ chốt mặc định 12:00 ngày 30/11 chưa qua và đăng ký được.
- Chưa chạy Maven, Vite, API/Browser smoke hoặc đối soát SQL cho delta này; migration V11 chưa áp dụng vào database nào.

## Delta nhận vé cùng ngày đã đăng ký

- Given người nhận đã có vé đăng ký tháng cho một ngày, When họ nhận vé chuyển nhượng cùng ngày, Then vé chuyển nhượng đổi chủ và ghi giao dịch mà không đổi `registration_id` gốc hoặc vi phạm `uq_registration_meal_date`; lịch tháng hiển thị ngày có vé, số lượng và tổng tiền theo chủ mới.
- Vé chuyển nhượng tiếp tục được đối soát theo chủ sở hữu hiện tại và nguồn giao dịch gốc. Ngày có vé mua thêm/chuyển nhượng được đánh dấu trên lịch mà không biến thành lựa chọn đăng ký có thể lưu lặp.
- Chưa chạy Maven hoặc API/SQL smoke cho delta này; chưa đánh dấu verified.

## Delta trạng thái nháp hủy vé trên lịch

- Given một ngày có vé đăng ký đã lưu và còn được phép thay đổi, When người dùng bấm ngày đó một lần, Then màu lịch chuyển ngay sang chưa chọn và số vé/tổng dự kiến giảm theo bản nháp.
- Given người dùng đã bỏ chọn ngày trong bản nháp, When nhấn Hoàn tác, Then màu và lựa chọn quay về dữ liệu đã tải; When nhấn Lưu đăng ký, Then backend ghi bỏ chọn và tải lại ngày như chưa đăng ký.
- Given ngày có vé mua thêm/chuyển nhượng, When người dùng bỏ chọn vé đăng ký cùng ngày, Then màu còn phản ánh các vé sở hữu khác nếu còn; việc bỏ chọn không xóa hoặc đổi nguồn các vé đó.
- Chưa chạy build, browser smoke hoặc PostgreSQL đối soát cho delta này.

## Delta số vé theo ngày trên lịch tháng

- Given một ngày thường có vé sở hữu, When mở lịch, Then hiện tổng số ở góc dưới bên phải.
- Given thứ Sáu chỉ có vé thường hoặc chỉ có vé đặc biệt, When mở lịch, Then hiện số vé ở góc dưới bên phải và màu tương ứng loại vé.
- Given thứ Sáu có cả hai loại, When mở lịch, Then hiện `thường-đặc biệt`; màu theo loại nhiều vé hơn và nếu hòa dùng màu đặc biệt.
- Given người dùng thay đổi bản nháp trên thứ Sáu, When loại hoặc trạng thái được đổi, Then số đếm và màu phản ánh bản nháp ngay trước khi lưu.
- Chưa chạy build, browser smoke hoặc SQL đối soát cho delta này.
- Frontend: `npm.cmd run build` PASS với Vite 6.4.6; cảnh báo chunk ExcelJS 940.19 kB. `git diff --check` PASS.
- Maven/API/Browser smoke và SQL đối soát chưa chạy cho thay đổi response API; chưa đánh dấu verified.

## Delta khung giờ và hết hạn bài Chợ vé

- Given giờ Việt Nam trước 12:00 trưa ngày làm việc, When người dùng mở Chợ vé, Then form không có trường ngày và ngày hiệu lực là hôm nay; API chỉ cho đăng bán/nhận hôm nay.
- Given giờ Việt Nam từ 12:00 trưa, When mở Chợ vé, Then ngày hiệu lực chuyển sang ngày làm việc kế tiếp; API từ chối bài ngày khác.
- Given còn bài hôm nay OPEN/PARTIALLY_FILLED tại mốc 12:00, When scheduler chạy hoặc tải Chợ vé, Then bài còn dư thành EXPIRED, vé chưa khớp về AVAILABLE, giao dịch đã khớp giữ nguyên và có audit Hủy / “Vé đã hết hạn” với actor Hệ thống.
- Given audit hết hạn hiển thị trong Nhật ký chợ vé Admin, Then dòng có màu nền riêng và không bị lẫn với thao tác Hủy đăng bán của người dùng.
- `mvn test` PASS 30/30; Vite build PASS (chunk ExcelJS 940.19 kB cảnh báo lớn); `git diff --check` PASS.
- Trên DB test riêng `meal_booking_db`, đã tạo dump `backend/target/before-flyway-repair-20261130.dump` và xác minh catalog bằng `pg_restore --list` (151 mục). `flyway repair` PASS, chỉ đồng bộ checksum V12 trong `flyway_schema_history`; truy vấn chỉ đọc sau đó xác nhận V11/V12 đều `success=true` và V12 checksum là `-2086344033`, khớp resolved local.
- SQL chỉ đọc xác nhận `audit_logs.actor_id` đã nullable như schema yêu cầu. Không chạy lại migration SQL, không thay đổi vé/giao dịch.
- Chưa chạy lại `mvn spring-boot:run` hoặc API/Browser smoke sau repair; chưa đánh dấu verified.
- Sau khi sửa phần cập nhật màu nháp: `npm.cmd run build` PASS (Vite 6.4.6; cảnh báo chunk ExcelJS 940.19 kB). `git diff --check` PASS. `mvn test` BLOCKED trước khi chạy test vì Maven không tạo được local repository tại `C:\.m2\repository`, kể cả khi truyền `-Dmaven.repo.local`.
- Browser/API smoke và SQL đối soát chưa chạy; chưa đánh dấu verified.

## Reset dữ liệu test tháng 12/2026

- Given DB local/test riêng `meal_booking_db` và backup custom-format đã xác minh bằng `pg_restore --list`, When xóa dữ liệu test tháng 12 trong một transaction có guard số lượng, Then xóa 35 vé, 3 đăng ký, 6 bài trao đổi, 6 giao dịch và 170 audit liên quan; không xóa giá hay nhân viên/cấu hình.
- Sau commit, truy vấn chỉ đọc xác nhận `meal_tickets`, `meal_registrations`, `ticket_purchases`, `ticket_exchanges` và giao dịch liên quan tháng 12 đều bằng 0; vẫn còn 2 dòng giá hiệu lực tháng 12. Guard cũng xác nhận audit đích đã xóa hết.
- Backup trước xóa: `backend/target/before-december-reset-20261130.dump`, catalog 151 mục. Dữ liệu có thể khôi phục từ backup.

Workspace local: `D:\Github\He-thong-dat-com-v2`, nhánh `minh/backend-admin`, baseline HEAD `0732da3`. Giữ thay đổi local khi bắt đầu. Kết quả chưa chạy ghi NOT TESTED.

| Gate | Lệnh / bằng chứng | Kết quả |
|---|---|---|
| P0 | Git status, branch, log và diff chỉ đọc | PASS |
| Baseline | `mvn test` và `npm run build` | PASS 17/17; Vite cảnh báo kích thước chunk ExcelJS |
| Test RED | `mvn test -Dtest=TicketOperationsServiceTest` trước khi có service, test mock trước khi có route | RED ghi nhận |
| Backend startup | `mvn spring-boot:run`, Flyway V4 và Hibernate validate. | PASS. Startup RED do tên thuộc tính sort `mealDate.id`, đã sửa thứ tự `mealDate`, `id` và khởi động lại. |
| Backend tests | `mvn package -Ddebug=false` dùng Java 21 và tạo executable JAR. | PASS 28, 0 fail, 0 skip. |
| Local DB | PostgreSQL 18.6, `127.0.0.1:5432/meal_booking_db`, schema `public`, local user `postgres`; Flyway 1–4 xanh. `pg_dump` dạng custom kiểm qua `pg_restore --list`. | PASS. Seed có 4 tài khoản fixture, 5 vé, 2 yêu cầu mua, 2 bài bán, 1 giao dịch và PNG 68 byte trước smoke. Chạy lại báo không ghi thêm. Bảng giá có sẵn 30.000/50.000đ được giữ. |
| G1 — U01, U02, A01, A06 | Login/logout, hồ sơ/đổi mật khẩu, phòng ban, import, tài khoản ngừng hoạt động. USER có JWT gọi Admin từng nhận 401 mặc dù `/api/users/me` trả 200. | PASS. Sau khi sửa HTTP security handler, USER nhận 403, chưa xác thực 401, trùng mã import 409. |
| G2 — U03, U04, U06, A04 | Unit clock tại 14:44/14:45 và chuyển năm, test chọn đặc biệt thứ Sáu, ownership ledger. API đăng ký hợp lệ, từ chối ngày sai, hủy vé Admin và đọc lại trạng thái. | PASS. Trình duyệt thử chọn tất cả khi còn ngày chỉnh sửa. |
| G3 — U05, A05 | API multipart: từ chối ảnh sai, upload PNG ở tuần fixture riêng, đọc lại đúng byte. Mở popup dùng ảnh tuần seed. | PASS. |
| G4 — U07–U09, A07 | `database/smoke-local-api.ps1`, browser purchase/approve/reload, SQL đối soát. | PASS 17/17 assertion toàn bộ bộ smoke API trên JAR. Mua đồng thời trả đúng 200 và 409. Không phát hành lại khi duyệt lần hai. Hủy bài giải phóng vé và ghi audit. |
| G5 — A02, A03, A08 | Bảng tổng quan, JSON lịch và doanh số, drill-down qua cột ngày đến vé nhân viên, XLSX export. | PASS. File chứa workbook và nhiều sheet, roster khớp số vé hợp lệ trong báo cáo. |
| Mock | `node --test tests/ticket-flow.test.mjs`, Edge headless `frontend/tests/browser-smoke.mjs`. | PASS 1/1 test mock; browser không phát request API HTTP. |
| Dev API | Edge headless qua Vite 5175 → backend 8082 → DB, mock và API cùng UI. | PASS desktop 1366px, mobile 320/375/430px. Mất request roster hiển thị lỗi và nút thử lại. |
| Artifact API | `npm run build` nhúng origin HTTPS ví dụ; build thử lần hai với origin localhost, Vite preview 5176 → JAR `prod` 8083 → DB local. | PASS. Preflight 200, refresh route SPA 200, mua/duyệt qua trình duyệt và báo cáo chạy. |
| Deployment được quản lý | Docker engine, máy mới, HTTPS/Render, Vercel, PostgreSQL hạ tầng. | NOT TESTED. Máy hiện tại thiếu Docker CLI, không chạy deploy và không sử dụng DB ngoài localhost. |

## Đối soát PostgreSQL

Truy vấn dùng `BEGIN READ ONLY`; ảnh và phản hồi browser nằm trong `.local/browser-smoke/` (Git bỏ qua). Dữ liệu smoke để lại trong DB local theo mã riêng, giữ dữ liệu đã có trước khi chạy.

| Bản ghi | SQL sau thao tác |
|---|---|
| Mua thêm API, purchase ID 9 | APPROVED, yêu cầu 3 vé, phát đúng 3, tổng và snapshot cùng 90.000đ |
| Bài bán nhóm ID 10 | 3 vé phân biệt, 3 lượt hoàn tất, 90.000đ, từng chủ hiện tại trùng buyer |
| Roster 25/11/2026 tại thời điểm đọc | 16 vé hợp lệ, 4 người sở hữu, 480.000đ |
| Lượt thao tác UI, purchase ID 12 | fixture-purchase, APPROVED, 1 vé phát hành, 30.000đ |

Hai cảnh báo còn lại: ExcelJS nằm trong chunk tải động trên 500 kB; phiên bản Flyway hiện có cảnh báo PostgreSQL 18.6 mới hơn phiên bản đã xác nhận tương thích. Cả build và migration đã xanh trong môi trường này.

## Kiểm tra lại ngày 25/11/2026

- Trước sửa, browser smoke ở 1280 px cho thấy trang desktop bật tab và ẩn bảng tra cứu. Sau sửa, API và Mock đều qua ở 1280/1366/1440 px và 320/375/430 px. Ảnh kiểm tra trong `.local/ui-review/`. Tiêu đề “Đặt cơm trưa” xuất hiện trong trình duyệt và `dist/index.html`.
- Maven: 29/29 test. Vite build và test Mock: PASS. Browser smoke ở hai mode mở lịch/tổng tiền, lưu và hủy ngày, tra cứu, hồ sơ, thực đơn, mua thêm, chợ vé, danh sách/chi tiết nhân viên, giá và quy định, duyệt mua thêm, nhật ký, báo cáo chi tiết và nút xuất Excel. Mode API qua Vite 5173 đến backend 8081. Mock không gọi HTTP API.
- API smoke: 17/17, gồm cập nhật hồ sơ/mật khẩu, import/khóa người dùng, kiểm tra ảnh, phiên/quyền, nhận vé đồng thời, kiểm tra số tiền và file XLSX. Thao tác đổi giá/giờ chốt toàn hệ thống và deploy bên ngoài không nằm trong lượt ghi fixture này.
- DB được xác minh `meal_booking_db` tại `127.0.0.1`, schema `public`, Flyway V1–V4. Trước lúc ghi thử đã tạo backup custom và kiểm `pg_restore --list`, lưu trong `.local/`. Đối soát sau ghi dùng giao dịch chỉ đọc:
  - Browser mua thêm ID 21, trạng thái APPROVED, phát đúng 1 vé giá 30.000đ. Vé đăng ký thử cho 26/11/2026 đã chuyển sang CANCELLED kèm thời điểm hủy.
  - API mua thêm ID 17 đã phát 3 vé, tổng 90.000đ. Bài bán ID 18 ghi 3 giao dịch cho 3 vé khác nhau, tổng 90.000đ, chủ hiện tại khớp người nhận. Roster ngày 27/11/2026 tại thời điểm đối soát có 6 vé thuộc 4 người, tổng 200.000đ.
- Query giá tháng trước đây gọi 2 query/ngày. Test backend mới xác nhận 1 query/tháng và biên ngày hiệu lực. `EXPLAIN (ANALYZE, BUFFERS)` trên bộ fixture trả 2 dòng giá bằng cả SELECT và stored function `SECURITY INVOKER` trong `pg_temp`. Cùng kế hoạch sort + scan và cùng 4 buffer hit khi thực thi. Đây là mẫu dữ liệu nhỏ, không dùng một lần đo để kết luận độ trễ production. Function tạm đã rollback, schema giữ V4.

## Giao diện theo fork ngày 25/11/2026

- Edge headless, API và Mock, `node tests/browser-smoke.mjs --layout-only`: PASS. Kiểm tra khung giữa và chuyển tab tại 1280/1366/1440 px, danh sách dọc tại 320/375/430 px, điều hướng Admin và nhóm giao dịch tại 375 px. Cả nút cạnh lịch và `/thuc-don` mở cùng popup thực đơn. Ảnh tại `.local/fork-layout/`.
- Mock chạy toàn bộ `node tests/browser-smoke.mjs`: PASS, không gọi HTTP API. `node --test tests/ticket-flow.test.mjs`: 1/1. API qua Vite 5173 đến backend 8081 đã đọc lịch, danh sách tra cứu, ảnh thực đơn và dữ liệu Admin. Lượt kiểm tra API này chỉ đọc dữ liệu phục vụ giao diện.
- `mvn test`: 29/29. `npm run build`: PASS với cảnh báo kích thước chunk ExcelJS. `git diff --check`: PASS.
- PostgreSQL `127.0.0.1/meal_booking_db`, schema `public`: phiên bản Flyway 1–4 đều thành công. Truy vấn đối soát dùng `BEGIN READ ONLY` và `ROLLBACK`.

## Giá, suất thứ Sáu và ảnh thực đơn ngày 25/11/2026

- Maven package chạy 30/30 test. Vite build PASS với cảnh báo kích thước chunk ExcelJS. Test Mock 3/3. Kịch bản `browser-smoke.mjs --prices-friday` PASS trên Mock và API qua Vite 5175 đến backend 8084, kiểm tra Admin sửa giá từ hôm nay, nhân viên chuyển vé thường sang đặc biệt và tải lại đúng lựa chọn. Kiểm thử giờ cố định xác nhận thứ Tư và thứ Năm 14:44 cho đổi, 14:45 từ chối và chỉ thứ Sáu có loại đặc biệt. Full browser smoke Mock PASS. Bộ hồi quy API 17/17 trên bản sao DB.
- Đã phục hồi bản sao vào `meal_booking_price_friday_20261125` trước các lượt ghi thử. `SPRING_DATASOURCE_HIKARI_READ_ONLY=true` trên máy gây SQLSTATE `25006` khi lưu giá. Backend chạy ở chế độ ghi cho phiên kiểm thử và thao tác lưu đã thành công. Checksum V5 được giữ khớp `973695657`; V6 đã chạy trên bản sao và DB local gốc. Backup trước khi áp dụng V6 gốc ở `.local/meal_booking_db-before-v6-20261125-093704-805.dump`, đọc được catalog qua `pg_restore --list`.
- SQL chỉ đọc xác nhận giá ngày 27/11/2026 ở cả hai DB là NORMAL 25.000đ và SPECIAL 40.000đ. Vé ID 6 giữ 50.000đ trên DB gốc theo số tiền đã ghi. Cùng vé trên bản sao thành 40.000đ sau thao tác đổi loại trên UI.
- Admin tải PNG lên bản sao và nhân viên mở được từ trình duyệt. Sau khi dừng và chạy lại backend, đăng nhập mới và tải lại ảnh tuần qua API. SHA-256 của file tải về khớp ảnh đã tải lên và dữ liệu PostgreSQL (`5b7f8c6df860d58dc22c4b7f9f8aaba06ca2213b420aefd3f0a4aefd295459d2`). Ảnh hiện có trên DB gốc giữ nguyên. Ảnh kiểm thử ở `.local/price-friday/`. Hạ tầng cloud chưa được kiểm thử.

## Đơn giá mua thêm và bảng theo phòng ban ngày 25/11/2026

- API local đang chạy qua Vite 5173 trả 25.000đ cho suất thường ngày 27/11. SQL chỉ đọc trên `meal_booking_db` xác nhận 25.000đ/40.000đ là giá hiệu lực, các dòng mua thêm 30.000đ trong lịch sử được tạo trước khi sửa giá. Không ghi đơn kiểm thử vào DB gốc.
- Browser smoke đầy đủ PASS trong API và Mock ở 1280/1366/1440 px và 320/375/430 px. Browser API gọi báo giá, gửi đơn và duyệt qua backend. PostgreSQL thử nghiệm xác nhận đơn ID 25 có một vé đã duyệt giá 25.000đ. Lượt kiểm tra API đổi giá cho 11/12 từ 25.000đ lên 26.000đ xác nhận lịch và báo giá cùng đổi, gửi báo giá cũ trả 409, và SQL giữ hai đơn ID 26/27 với số tiền tương ứng 50.000đ/52.000đ. Bản sao kiểm thử đã sao lưu trước khi ghi.
- Maven 30/30, test Mock 4/4 và Vite build PASS. Vite vẫn cảnh báo kích thước chunk ExcelJS. Ảnh trình duyệt ở `.local/order-quote/`.
- Browser `--layout-only` PASS ở cả API và Mock. Đo tọa độ cột bảng nhân viên giữa các phòng ban trên desktop và bảng đăng ký giữa các phòng tại 375 px. Bảng nhân viên cuộn ngang trong khung ở 375 px, trang vừa chiều rộng màn hình. `git diff --check` PASS.

## Ghi chú suất thứ Sáu và tổng tiền lịch ngày 25/11/2026

- Sao lưu `meal_booking_db` vào `.local/meal_booking_before_calendar_rates-20261125-101803-117.dump`, xác minh catalog và phục hồi thành `meal_booking_calendar_rates_20261125` trước khi tạo fixture. Flyway V7 thành công ở cả hai DB. Truy vấn chỉ đọc ở DB gốc xác nhận vé đăng ký ID 4 và ID 6 có giá mới 25.000đ và 40.000đ, đơn mua thêm ID 21 giữ 30.000đ.
- `browser-smoke.mjs --calendar-rates` PASS ở cả API và Mock. Trình duyệt mở một vé giá cũ đã được sửa, cộng thêm một suất thường, đổi sang suất đặc biệt và thấy 25.000đ, 50.000đ, 65.000đ. Sau lưu và tải lại, tổng giữ 65.000đ. PostgreSQL thử nghiệm có đúng hai vé 25.000đ và 40.000đ cho fixture.
- Ghi chú nằm bên phải và dùng `position: sticky` tại 1280/1366/1440 px, nằm trong khung trước nút lưu tại 320/375/430 px. Ảnh ở `.local/calendar-rate-note/`. Maven 30/30, Vite build PASS, Mock 4/4 và hồi quy API 17/17 trên bản sao.

## Bản phát hành ver2

- Maven 25/25, Vite build thành công và `git diff --cached --check` đạt. Đã kiểm tra cây mã nguồn, bản build và danh sách file release để loại adapter demo, dữ liệu mẫu, cấu hình riêng và backup khỏi phiên bản phát hành.
- Browser smoke qua Vite 5175 và backend 8084 chạy với PostgreSQL riêng đã sao lưu. Đăng nhập, lịch, mua thêm, duyệt Admin, báo cáo, export XLSX và hiển thị lỗi khi API tra cứu mất kết nối đều đạt. SQL xác nhận đơn ID 25 ở trạng thái APPROVED, phát hành đúng một vé giá 25.000đ. Bộ hồi quy API 17/17. Flyway V1–V7 xác thực thành công.
- Cài trên DB trống riêng, cấu hình cấp quản trị viên và đăng nhập bằng tài khoản vừa tạo. SQL xác nhận đúng một người dùng có vai trò ADMIN, hai mức giá chuẩn 25.000đ và 40.000đ.

## Main và ver3 ngày 26/11/2026

- Merge commit main `656ba8031a703fb4958e7ab74956d06f74b48ae5` có cây mã giống `ver2`. Vercel production build từ main và đăng nhập hai vai trò tải được lịch qua Render. Admin đọc đủ ba nhân viên mẫu. Render vẫn liên kết với `ver2` tại thời điểm kiểm tra. Neon production có V1–V7.
- Maven test ver3 đạt 25/25 với heap giới hạn. Vite build thành công, còn cảnh báo kích thước chunk ExcelJS. Test PostgreSQL dùng database `meal_booking_ver3_20261126` tại cổng 55442 và có backup trước V8. Flyway validate lịch sử V1–V7 rồi áp dụng V8.
- Đăng nhập nhân viên tại 375 px, menu ưu tiên đăng ký và mở được đối soát. Có 4 vé của chính nhân viên, trong đó 3 vé tính tổng 93.000đ và vé hủy loại khỏi tổng. API quản trị trả 403 cho nhân viên.
- Admin mở việc chờ duyệt từ Tổng quan, ghi số đã báo bếp và duyệt một vé. Trình duyệt hiện phát sinh +1 suất thường. SQL xác nhận đơn APPROVED phát hành đúng một vé 25.000đ, chênh lệch suất đặc biệt bằng 0.

## Tái cơ cấu thư mục ngày 26/11/2026

- Frontend chuyển các mô-đun từ `preview` sang `features` theo nghiệp vụ, giữ giao diện và route. Vite build thành công, CSS đầu ra khớp bản ver3. Diff xác nhận mã backend và migration giống ver3 đã kiểm thử.
- Browser smoke trên cùng PostgreSQL riêng kiểm tra đối soát sau duyệt 118.000đ, mua thêm, chợ vé, tra cứu phòng và mở/đóng hộp thực đơn từ đường dẫn cũ. Admin xem phát sinh +1, danh sách nhân viên, mục nhập Excel và tải báo cáo thành công.
- `git grep` xác nhận script sửa bảng cũ chỉ được nhắc trong tài liệu, không có người gọi trong runtime hay CI. Bản cũ còn trong lịch sử Git. Giữ V0 bootstrap local và V1–V8 của Flyway.

## Render main và tách AdminPage ngày 26/11/2026

- Render deploy `dep-dc3pk9e1egvs73ecg1u0` từ commit main `656ba80` và lên `live`. Vercel production cùng commit. Trình duyệt đăng nhập hai vai trò, tải được lịch và danh sách nhân viên. SQL chỉ đọc trên Neon xác nhận V1–V7 và 4 tài khoản hoạt động.
- `AdminPage.jsx` giảm từ 839 xuống 103 dòng. Mã cho các mục và hộp thoại nằm trong `features/admin`, báo cáo dùng thành phần hiện tại. Hai bản build có cùng hash CSS.
- Edge đối chiếu DOM của Tổng quan, danh sách nhân viên, chi tiết, form sửa, hộp thêm phòng ban, thực đơn và giá, đăng ký, quy định ở 1440 px và 375 px. Các DOM này khớp sau khi chuẩn hóa mã định danh do React tạo và URL ảnh dạng blob. API báo cáo hoạt động ở cả hai bản.
- Maven package đạt 25/25 test, Vite build đạt. Các interface `AdminMeals`, `MealRegistrations`, `TicketOperations` và `TicketQueries` được kiểm tra qua các route đọc và ghi trên `meal_booking_ver3_20261126`, cổng 55442, có backup. API tạo bản ghi báo bếp, đăng ký cho nhân viên và tạo yêu cầu mua thêm. SQL đối soát có một vé AVAILABLE và một yêu cầu PENDING; số suất thường tăng đúng một. USER gọi API Admin trả 403.

## Clean Architecture và giao diện nhân viên ngày 26/11/2026

- Checkout `D:/Github/he-thong-dat-com`, nhánh `refactor/structure`, commit mốc `24ef74d`. Production Vercel/Render tiếp tục phục vụ `main` commit `656ba80`; trang đăng nhập và API health trả 200 trong lần kiểm tra.
- Maven package đạt 28/28. Vite build thành công, hash CSS khớp bản mốc. `jdeps` trên `application` và `domain` xác nhận không có phụ thuộc trực tiếp hướng ra Spring, JPA, controller, adapter, entity, repository hoặc config.
- Edge so sánh DOM bản mốc và bản mới ở 1440 px và 375 px. Lịch, tra cứu, hộp thực đơn, mua thêm, chợ vé, hồ sơ/đối soát, tổng quan Admin, báo cáo và chi tiết vé đều khớp sau khi chuẩn hóa ID React và URL blob. Xuất XLSX từ bảng lọc tạo được dữ liệu ở cả hai bản.
- API thử nghiệm trả 200 khi đăng nhập đúng, 401 khi sai mật khẩu, 400 khi tháng đối soát sai và 403 khi USER gọi Admin. SQL chỉ đọc trên `meal_booking_ver3_20261126`, cổng 55442, xác nhận V1–V8 và 5 vé thuộc nhân viên kiểm thử, trong đó 4 vé tính tiền tổng 118.000đ.

## Clean Architecture cho toàn hệ thống ngày 26/11/2026

- Checkout `D:/Github/he-thong-dat-com`, nhánh `refactor/structure`, mốc `24ef74d`. Maven clean package đạt 28/28 test. Vite build thành công, vẫn có cảnh báo kích thước chunk ExcelJS. `jdeps` xác nhận bytecode của `application` và `domain` chỉ tham chiếu Java và các lớp nghiệp vụ. Diff đạt kiểm tra khoảng trắng. CSS build có cùng SHA-256 với mốc và các migration V1–V8 giữ nguyên.
- Chạy `mvn spring-boot:run` với profile local trên cổng 8086 và `npm run dev` trên 5188. Health trả UP qua proxy Vite. Flyway xác thực đủ 8 migration trên PostgreSQL riêng `meal_booking_ver3_20261126`, cổng 55442. Backup `before-clean-architecture-regression.dump` được xác thực bằng `pg_restore --list` trước khi ghi.
- Edge đối chiếu DOM của lịch, tra cứu phòng, hộp thực đơn, mua thêm, chợ vé, hồ sơ/đối soát, Tổng quan Admin, báo cáo và chi tiết vé ở 1440 px và 375 px. Cả hai kích thước khớp bản mốc sau khi chuẩn hóa ID React và URL blob. Trình duyệt tạo được XLSX từ báo cáo. API trả 200/401 cho thông tin đăng nhập đúng/sai, 400 cho tháng sai và 403 khi USER gọi Admin.
- API ghi và đọc lại hồ sơ, quy định, phòng ban, ảnh thực đơn, giá, đăng ký và số đã báo bếp. Thử mức giá 26.700đ trên DB riêng, SQL và API cùng thấy mức giá đó trên vé đăng ký và vé mua thêm. SQL xác nhận một đăng ký suất đặc biệt thứ Sáu và báo bếp ghi 1 suất thường, 0 suất đặc biệt.
- Hai lượt duyệt đồng thời cho đơn 32 trả 200 và 409. SQL xác nhận đơn APPROVED sinh đúng một vé. Bài bán 27 có đúng một giao dịch COMPLETED, người nhận và chủ vé trùng nhau. Import lỗi ở dòng thứ hai trả 409 và SQL xác nhận không có bản ghi của dòng đầu. Ảnh thực đơn PNG tải lại khớp đúng 7.710 byte. Đối soát tháng 11 vẫn có 4 vé tính tiền tổng 118.000đ.

## Điều hướng Thông tin cá nhân và Đối soát ngày 26/11/2026

- Edge kiểm tra ở 1440, 375 và 320 px. Desktop có hai nút ngang. Điện thoại mở/đóng danh sách dọc bằng nút và phím Escape. Mỗi lần chỉ hiện mục đang chọn. Menu tài khoản và URL cũ mở thẳng Đối soát. Bản nháp hồ sơ và tháng đã chọn được giữ khi chuyển mục. Tab Tra cứu của trang Đăng ký vẫn mở đúng.
- API đối soát không được gọi khi mở Thông tin cá nhân lần đầu. Khi mở Đối soát, API trả 200 và trình duyệt hiển thị 118.000đ cho tháng 11/2026. SQL chỉ đọc trên PostgreSQL riêng cổng 55442 có backup xác nhận 4 vé tính tiền và tổng 118.000đ.
- Maven 28/28, Vite build đạt, Flyway xác thực 8 migration và kiểm tra diff đạt.

## Kiểu chữ chung và vé đã hủy ngày 26/11/2026

- Maven đạt 29/29. Vite build thành công. Kiểm tra diff đạt và các migration V1–V8 giữ nguyên. Flyway áp dụng V9 trên PostgreSQL riêng cổng 55442 sau khi xác minh backup và kiểm tra catalog bằng pg_restore.
- Trình duyệt kiểm tra font, cỡ tiêu đề và độ rộng trang ở 1440, 375 và 320 px trên Đăng nhập, Đăng ký, Tra cứu, Mua thêm, Chợ vé, Thông tin và Đối soát. Báo cáo và bảng Nhân viên cũng được kiểm tra trên Admin, gồm điều hướng ở 375 và 320 px.
- Từ danh sách Admin, đổi ngày và hủy vé với lý do, API trả 200. Nhân viên mở nút Vé đã hủy hoặc dấu × của ngày để xem nguồn, thời gian, lý do, giá đã ghi và tiền tính 0đ. Các ngày chỉ có vé hủy dùng vàng nhạt với viền đứt. Ngày có vé mua thêm còn hiệu lực vẫn vàng đậm với dấu ×. Kiểm tra được bản nháp đăng ký lại khi còn hạn.
- API xác nhận quyền hủy quản trị, tài khoản khác không nhận dữ liệu vé đã hủy của nhân viên này. SQL xác nhận hai vé Admin hủy có lý do trong vé và nhật ký, một vé tự hủy có thời điểm, vé mua thêm cùng ngày vẫn tính 25.000đ. Nội dung đã ghi trên vé hủy cũ vẫn tồn tại sau migration.

## Giờ chốt, biểu đồ ngày làm việc và menu tài khoản ngày 26/11/2026

- Admin lưu giờ đăng ký 07:15 và giờ hủy 23:20 trên PostgreSQL thử nghiệm cổng 55442 đã sao lưu. Trình duyệt ở 1440 và 375 px hiển thị đúng hai mốc khi mở lại lịch. API xác nhận ngày mai khóa đăng ký mới và đổi loại suất sau 07:15, đồng thời vé đã đăng ký vẫn hủy được trước 23:20. SQL xác nhận hai mốc đã đổi và được trả về 14:45 sau kiểm thử.
- Hai biểu đồ tháng 11/2026 chỉ hiển thị 21 cột thứ Hai đến thứ Sáu. Bấm cột mở bộ lọc chi tiết. Kỳ một ngày thứ Bảy hiện thông báo trống của biểu đồ và vẫn có bảng chi tiết. Menu tài khoản chỉ còn mục Thông tin cá nhân dẫn vào trang chung, tab Đối soát và liên kết cũ hoạt động ở cả hai kích thước.
- Maven đạt 29/29, Vite build và kiểm tra diff đạt. Flyway xác thực 9 migration trên DB thử nghiệm.

## Lưu bản nháp, bỏ chọn và hủy vé ngày 26/11/2026

- Edge 1440 px xác nhận chọn ngày mai chỉ đổi viền và tiền dự kiến. API và PostgreSQL vẫn chưa có vé, tải lại web bỏ bản nháp. Bấm Lưu mới sinh vé AVAILABLE và tô vàng. Edge 375 px xác nhận bỏ chọn chưa lưu giữ vàng và vé cũ, tải lại giữ nguyên vé. Lưu bỏ chọn xóa màu đã đăng ký, dấu × vắng mặt và tiền tính về 0.
- Với giờ bỏ chọn cấu hình muộn hơn giờ đăng ký, API dùng mốc sớm hơn. UI khóa vé đã lưu sau hạn. Gửi bản nháp bỏ chọn đến API trả 400, API hủy trực tiếp của nhân viên trả 403, yêu cầu bỏ chọn từ màn Admin cũ trả 409 nếu đã qua hạn. Vé giữ AVAILABLE cho đến khi Admin xác nhận hủy.
- Admin bỏ chọn hộ trước hạn bằng API và hủy đích danh sau hạn qua giao diện. Nhân viên xem dấu ×, lý do, người hủy và 0đ. SQL xác nhận CANCELLED do ADMIN có lý do và thời điểm, hai sự kiện WITHDRAW_TICKET và một CANCEL_TICKET cho cùng mã vé. Kiểm thử khôi phục giờ cấu hình về 14:45. V10 chuyển vé tự bỏ chọn có bằng chứng trong V9 sang WITHDRAWN và giữ metadata cũ.
- Maven 30/30, Vite build và kiểm tra diff đạt. PostgreSQL riêng cổng 55442 có backup được kiểm tra bằng pg_restore trước khi Flyway áp dụng V10.

## Bố cục Tổng quan và hồ sơ ver3 ngày 26/11/2026

- Edge 1440 px: tiêu đề Tổng quan đứng ngay trước hai thẻ hôm nay/ngày mai như main. Có đủ năm mục quản trị. API tổng quan trả 200, trình duyệt không gọi API báo bếp.
- Edge 375 px: nhân viên đăng nhập, mở lịch và liên kết hồ sơ có hash cũ. Form thông tin và đổi mật khẩu hiển thị, không có tab hoặc request đối soát, trang không tràn ngang.
- PostgreSQL thử nghiệm 127.0.0.1:55442, DB meal_booking_ver3_20261126, có backup được kiểm tra bằng pg_restore. SQL khớp API tổng quan với 2 người hôm nay, 7 người ngày mai, 18 nhân viên và 11 phòng ban. Flyway xác thực V1–V10.
- Maven 30/30, Vite build và git diff --check đạt. Vite vẫn báo cảnh báo kích thước chunk ExcelJS. Cây backend và migration không đổi.

## Căn chỉnh form đăng bán vé

- Given mở Chợ vé trên màn hình rộng, When xem form đăng bán, Then khối ngày ăn và loại vé thẳng hàng; ô số lượng và nút Đăng bán có cùng chiều cao và đáy; thông tin giờ đổi ngày nằm dưới form.
- `npm.cmd run build` PASS với Vite 6.4.6; cảnh báo chunk ExcelJS 940.19 kB. `git diff --check` PASS.

## Di chuyển response sang dto.response (2026-11-30)

- Đã chuyển các response model AdminReportDetail, AdminResponses, CancelledMealTicket, LoginResponse, MealDayResponse, MonthRegistrationResponse, TicketResponses và UserResponse sang package com.mealbooking.backend.dto.response, đồng thời cập nhật package/import trong backend Java.
- Đã thêm Given/When/Then vào spec.md: các endpoint giữ nguyên hợp đồng JSON sau khi chuyển package.
- Xác minh tĩnh: g không còn import các response này từ pplication.model (PASS). Maven compile chưa xác minh được: Maven không tạo được local repository tại C:\.m2\repository, kể cả khi truyền -Dmaven.repo.local=.local/m2.

- Follow-up: phát hiện PowerShell thêm UTF-8 BOM vào source trong lượt cập nhật import. Đã loại BOM khỏi Java source; biên dịch trực tiếp các response model cùng domain enum bằng javac (PASS). Maven compile vẫn bị chặn trước bước biên dịch vì local repository được cấu hình thành C:\\.m2\\repository, thư mục không truy cập được trong môi trường này.

- Cập nhật tiếp các import trong src/test/java còn trỏ package cũ: ReportWorkbookTest, RegistrationPolicyTest, MealRegistrationLedgerTest, CoreUseCasesTest, AdminReportRangeTest. Tìm kiếm toàn ackend/src xác nhận không còn import response từ pplication.model; git diff --check PASS. Maven test chưa chạy được do lỗi local repository đã ghi ở trên.


## Làm mới frontend bằng Ant Design (2026-11-30)

- Cài ntd và @ant-design/icons, cấu hình theme/locale tiếng Việt dùng chung; cập nhật thanh đầu trang, đăng nhập, lịch chọn ngày, bảng tóm tắt và panel suất thứ Sáu, đồng thời áp hệ thống màu/khoảng cách responsive cho hồ sơ, Admin và các trang nghiệp vụ.
- Lịch vẫn hiển thị dạng lưới tháng. Nút từng ngày giữ nguyên onToggleDate/onViewCancelled, trạng thái bản nháp, khóa ngày, số vé, và hành động lưu đăng ký; không đổi API.
pm run build: PASS. Cảnh báo chunk JavaScript chính khoảng 827 kB và chunk ExcelJS khoảng 940 kB.
- Rà soát trực quan qua browser chưa thực hiện được vì browser access host trong phiên không khả dụng; chưa xác minh layout bằng ảnh chụp.


## Điều chỉnh lịch theo giao diện gốc (2026-11-30)

- Theo phản hồi người dùng, giữ lại bố cục lịch cũ với dải ngày lớn bên trái và lưới tháng bên phải, giới hạn khung đăng ký theo chiều rộng cũ.
- Khôi phục phân biệt màu: ngày có vé thường dùng vàng cam (#ffb91f); suất đặc biệt thứ Sáu dùng đỏ cam (#ef5538), giữ nhãn số vé và màu chú thích tương ứng. CSS màu được đặt ưu tiên để rule Ant Design không ghi đè.
pm run build: PASS; cảnh báo chunk chính ~827 kB và ExcelJS ~940 kB. Browser host vẫn không khả dụng để chụp/đối chiếu trực quan.


## Lịch đăng ký theo mẫu dải ngày (2026-12-01)

- Cập nhật `spec.md` với Given/When/Then cho dải ngày bên trái, lưới tháng bên phải, chú thích trạng thái, màu và bố cục điện thoại; thêm `UI-09` vào `tasks.md`.
- `MonthCalendar` hiển thị ngày đang xem và dấu chọn theo bản nháp ở dải màu vàng; lưới dùng ngày tròn, màu vàng cho đăng ký, đỏ cam cho suất đặc biệt, trắng cho chưa đăng ký. Callback chọn ngày, xem vé hủy và điều hướng tháng vẫn dùng luồng hiện có.
- `npm.cmd run build`: PASS với Vite 6.4.6, 117 modules. Cảnh báo kích thước chunk còn lại: chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test`: PASS, 30/30 test. Maven dùng repository trong `backend/.m2/repository` vì đường dẫn mặc định `C:\.m2\repository` không truy cập được trong môi trường này.
- Chưa hoàn tất rà soát trực quan desktop/mobile: browser access host báo không khả dụng; cửa sổ local đang ở trang đăng nhập nên không thực hiện đăng nhập. Không lưu hay sửa dữ liệu DB. `UI-09` giữ trạng thái BLOCKED, chưa đánh dấu verified.
- API/SQL smoke không chạy vì chưa xác minh DB thử nghiệm riêng cùng backup cho lượt này. `git diff --check` cũng không chạy được do thư mục workspace hiện không có `.git`.
## Điều hướng user theo shell Admin (2026-12-01)

- Cập nhật `spec.md` và thêm `UI-10` trong `tasks.md`: khu vực user có sidebar chức năng; nút Quản trị chỉ dành cho role ADMIN; menu avatar chỉ gồm Thông tin cá nhân và Đăng xuất.
- Thêm `UserWorkspaceLayout` cho các route được bảo vệ, với Đăng ký cơm, Thực đơn tuần, Mua thêm vé, Chợ vé và Tra cứu phòng ban. Sidebar chuyển thành menu gọn trên điện thoại. Route thực đơn/phòng ban tiếp tục mở đúng popup/tab hiện có.
- `AppHeader` bỏ thanh link ngang. Nút Quản trị đặt cạnh avatar và kiểm tra `user.role === 'ADMIN'`; menu avatar còn đúng hai mục yêu cầu. Chặn Admin ở route/API giữ nguyên.
- `npm.cmd run build`: PASS với Vite 6.4.6, 119 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test`: exit 0; 30/30 test. Không sửa backend.
- Chưa xác minh trực quan desktop/mobile vì browser access host không khả dụng. `UI-10` giữ BLOCKED, chưa đánh dấu verified. Không đăng nhập hoặc ghi dữ liệu DB; API/SQL smoke không chạy do chưa xác minh DB thử nghiệm riêng cùng backup. `git diff --check` không chạy được vì workspace không có `.git`.
## Bố cục lịch, Suất thứ Sáu và Tổng kết tháng (2026-12-01)

- Bổ sung Given/When/Then vào `spec.md`; thêm `UI-11` vào `tasks.md`.
- Bỏ Thực đơn tuần khỏi sidebar. Nút xem thực đơn trong Tổng kết tháng và liên kết ảnh trong panel thứ Sáu vẫn mở popup menu hiện có.
- Đưa panel Suất thứ Sáu vào cột bên phải lịch và giữ panel hiển thị cố định; mặc định dùng thứ Sáu còn hạn sớm nhất, đổi theo ngày thứ Sáu được bấm/chọn, hiện hướng dẫn khi không có ngày phù hợp. Chuyển Tổng kết tháng xuống dưới hàng lịch/panel; trên màn hình hẹp xếp lịch, panel thứ Sáu, tổng kết theo chiều dọc.
- `npm.cmd run build`: PASS với Vite 6.4.6, 119 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test`: exit 0, 30/30 test; không đổi backend.
- Rà soát browser desktop/mobile chưa làm được vì browser access host không khả dụng; `UI-11` giữ BLOCKED, chưa đánh dấu verified. Không truy cập hoặc ghi DB; API/SQL smoke chưa chạy vì chưa xác minh DB thử nghiệm riêng có backup. `git diff --check` không khả dụng vì workspace không có `.git`.

## Căn chiều cao lịch và bố cục Tổng kết tháng (2026-12-01)

- Given lịch đăng ký và panel Suất thứ Sáu hiển thị cạnh nhau trên desktop → When nội dung hai khối có chiều cao tự nhiên khác nhau → Then lịch bỏ chiều cao cố định cũ và cả hai khối giãn theo cùng chiều cao hàng. Panel thứ Sáu dùng bố cục flex để phần ghi chú nằm cuối panel.
- Tổng kết tháng hiển thị theo thứ tự Tổng ngày ăn, Tổng vé hợp lệ (khi khác số ngày), Đơn giá áp dụng, rồi Tiền dự kiến/Tổng tiền. Các mục thành thẻ riêng; tổng tiền có nền nhấn. Trên màn hình nhỏ, thẻ tự xếp lại thành một cột khi cần.
- `npm.cmd run build`: PASS với Vite 6.4.6, 119 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Browser host vẫn không khả dụng nên chưa đối chiếu ảnh desktop/mobile; `UI-12` giữ BLOCKED, chưa đánh dấu verified. API/SQL smoke không chạy vì chưa xác minh PostgreSQL thử nghiệm riêng và backup; không truy cập DB. `git diff --check` không khả dụng vì workspace không có `.git`.

## Cân lại Tổng kết tháng (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-13` trong `tasks.md` trước khi sửa giao diện.
- Tách Tổng kết tháng thành hàng tiêu đề/nút thao tác và dải chỉ số cân đối. Ba chỉ số dùng ba cột; khi có số vé hợp lệ riêng thì chia bốn cột trên desktop hoặc 2×2 trên màn hình vừa. Nút đặt cạnh nhau; trên điện thoại phần đầu xếp dọc và số tiền giữ một dòng.
- `npm.cmd run build`: PASS với Vite 6.4.6, 119 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Browser host không khả dụng nên chưa xem ảnh desktop/mobile; `UI-13` giữ BLOCKED, chưa đánh dấu verified. Không chạy API/SQL smoke vì chưa xác minh PostgreSQL thử nghiệm riêng và backup; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Nút lưu và điều hướng giữa User/Admin (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-14` trong `tasks.md` trước khi sửa giao diện.
- Căn giữa nút Lưu đăng ký trong footer; ghi chú bản nháp nằm ở hàng riêng và không đẩy nút khỏi tâm. Header chỉ hiện nút điều hướng bổ sung cho ADMIN: ngoài `/admin` là “Quản trị” → `/admin`; tại `/admin` là “Về màn hình user” → `/dang-ky`.
- `npm.cmd run build`: PASS với Vite 6.4.6, 119 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Chưa kiểm tra tương tác trực tiếp vì browser host không khả dụng; `UI-14` giữ BLOCKED, chưa đánh dấu verified. API/SQL smoke không chạy do chưa xác minh DB PostgreSQL thử nghiệm riêng và backup; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Đồng bộ giao diện toàn FE theo màn Đăng ký cơm (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-15` trong `tasks.md` trước khi sửa giao diện.
- Thêm `ui-system.css` làm lớp trình bày cuối cùng: thống nhất màu navy/vàng cam, nền trung tính, kiểu chữ, bo góc, bóng thẻ, điều khiển form, trạng thái focus/hover và dialog trên các màn Đăng nhập, Đăng ký, Hồ sơ, Mua thêm, Chợ vé, Tra cứu, Admin và Báo cáo. Giữ quy tắc responsive hiện có; không đổi route, API, quyền hay luồng dữ liệu.
- Chuẩn hóa tiêu đề TicketPageFrame thành một heading cấp trang thay cho lặp lại tên trang hai lần. Các bảng tiếp tục cuộn ngang trong khung trên màn hẹp.
- `npm.cmd run build`: PASS với Vite 6.4.6, 120 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Browser host không khả dụng nên chưa đối chiếu ảnh các màn desktop/mobile; `UI-15` giữ BLOCKED, chưa đánh dấu verified. Không chạy API/SQL smoke vì chưa xác minh PostgreSQL thử nghiệm riêng và backup; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Hiển thị tháng trong dải lịch đăng ký (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-16` trong `tasks.md` trước khi sửa component.
- Số lớn trong dải lịch chuyển sang số tháng (`1`–`12`); nhãn dưới lấy tên tháng tiếng Anh viết hoa từ `MONTH_LABELS` và năm theo dạng `DECEMBER - 2027`. Ngày đang chọn vẫn được đánh dấu trên lưới và dấu trạng thái giữ nguyên.
- `npm.cmd run build`: PASS với Vite 6.4.6, 120 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Chưa kiểm tra ảnh trực tiếp vì browser host không khả dụng; `UI-16` giữ BLOCKED, chưa đánh dấu verified. Không chạy API/SQL smoke; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Co giãn màn Đăng ký theo kích thước thiết bị (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-17` trong `tasks.md` trước khi sửa CSS.
- Màn Đăng ký dùng hết bề rộng nội dung trên laptop; lịch và panel thứ Sáu chia cột theo tỷ lệ. Dưới 900 px, các khối xếp dọc và lịch/panel dùng hết bề rộng khả dụng. Trên điện thoại, dải tháng nằm phía trên lưới, các ô ngày giữ tỷ lệ vuông và co theo chiều rộng bảng để không tràn.
- `npm.cmd run build`: PASS với Vite 6.4.6, 120 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Chưa kiểm tra viewport trực tiếp vì browser host không khả dụng; `UI-17` giữ BLOCKED, chưa đánh dấu verified. Không chạy API/SQL smoke; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Đưa dải tháng lên trên lưới ở cột lịch hẹp (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-18` trong `tasks.md` trước khi sửa giao diện.
- Bọc lịch bằng container theo chiều rộng cột thực tế. Khi cột dưới 560 px, dùng container query để chuyển dải tháng thành hàng ngang phía trên lưới; số tháng, mũi tên và tên tháng/năm thẳng hàng. Vùng lưới tận dụng toàn bộ chiều rộng, ô ngày giữ hình tròn và kích thước vừa phải.
- `npm.cmd run build`: PASS với Vite 6.4.6, 120 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Browser host không khả dụng nên chưa xác minh trực quan tại viewport có cột lịch hẹp; `UI-18` giữ BLOCKED, chưa đánh dấu verified. Không chạy API/SQL smoke; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Thu gọn khoảng cách các cột ngày (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-19` trong `tasks.md` trước khi sửa CSS.
- Trong chế độ dải tháng ở phía trên, bảy cột ngày/thứ dùng track gần kích thước ô tròn, khoảng cách ngang nhỏ và căn giữa. Tên thứ tiếp tục nằm thẳng trục với ngày tương ứng; lưới không kéo giãn theo toàn bộ nền.
- `npm.cmd run build`: PASS với Vite 6.4.6, 120 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Chưa kiểm tra trực quan vì browser host không khả dụng; `UI-19` giữ BLOCKED, chưa đánh dấu verified. Không chạy API/SQL smoke; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Tỷ lệ ô ngày theo kích thước bảng lịch (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-20` trong `tasks.md` trước khi sửa CSS.
- Trong chế độ lịch gọn, đường kính ô, cỡ số và track bảy ngày tăng/giảm theo chiều rộng container bằng container query units. Các ô lớn hơn dùng gần hết chiều ngang, nội dung lưới căn lên đầu vùng nền và chiều cao bảng đi theo số hàng/ngày.
- `npm.cmd run build`: PASS với Vite 6.4.6, 120 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test` (repository local tại `backend/.m2/repository`): PASS, exit 0; 30/30 test. Không sửa backend.
- Chưa đối chiếu ảnh trực quan vì browser host không khả dụng; `UI-20` giữ BLOCKED, chưa đánh dấu verified. Không chạy API/SQL smoke; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Mở rộng nội dung các màn hình user (2026-12-01)

- Thêm Given/When/Then vào `spec.md` và `UI-21` vào `tasks.md` trước khi sửa CSS.
- Gỡ giới hạn `max-width: 1440px` của vùng nội dung user; các trang ticket (`preview-page`) và hồ sơ (`profile-page`) dùng toàn bộ chiều rộng khả dụng sau sidebar. Trang Đăng ký cơm vẫn giữ giới hạn riêng để cân bằng lịch với panel Suất thứ Sáu; padding hiện có giữ lề an toàn theo breakpoint.
- `npm.cmd run build`: PASS với Vite 6.4.6, 120 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test`: PASS, 30/30 test. Maven dùng local repository `backend/.m2/repository` với settings tạm; dependency được xác minh sau khi cho phép network ngoài sandbox. Không sửa backend.
- Chưa đối chiếu trực quan vì browser host không khả dụng; `UI-21` giữ BLOCKED, chưa đánh dấu verified. API/SQL smoke không chạy vì đây là thay đổi CSS và chưa xác minh PostgreSQL test riêng có backup; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Hiển thị bảng giá áp dụng theo ngày hiệu lực (2026-12-01)

- Cập nhật Given/When/Then trong `spec.md` và thêm `UI-22` vào `tasks.md` trước khi sửa code.
- API lịch tháng bổ sung ngày `effectiveFrom` của giá thường và giá đặc biệt bên cạnh số tiền đã có. Phần Tổng kết tháng gom các ngày cùng loại giá thành một dòng cho mỗi mốc hiệu lực, hiển thị số tiền mỗi vé và ngày hiệu lực; giá đổi giữa tháng tạo dòng mới. Cách tính tổng vẫn dùng snapshot giá trên vé.
- `npm.cmd run build`: PASS với Vite 6.4.6, 120 modules. Cảnh báo chunk ExcelJS 940.19 kB vượt ngưỡng 500 kB.
- `mvn.cmd test`: PASS, 30/30 test; kiểm tra thêm mốc hiệu lực trước tháng, đổi giá trong tháng và giá đặc biệt hết hiệu lực.
- Chưa xác minh giao diện trực tiếp vì browser host không khả dụng; `UI-22` giữ BLOCKED, chưa đánh dấu verified. API/SQL smoke chưa chạy do chưa xác minh PostgreSQL test riêng có backup; không truy cập DB. Workspace không có `.git` nên không chạy được `git diff --check`.

## Hai suất thường ngày 01–02/12/2026

- Given DB thử nghiệm có hai vé đăng ký tháng còn khả dụng ghi 25.000đ mỗi vé, với mức 30.000đ hiệu lực từ 30/11/2026 → When Flyway áp dụng V13 và người dùng mở lại lịch → Then SQL, API JWT và Edge đều cho tổng 60.000đ. Trước V13, cả ba đều cho 50.000đ dù API và bảng giá của lịch hiện 30.000đ/vé. Chọn thêm một ngày giá 30.000đ trong bản nháp nâng tổng sau V13 lên 90.000đ.
- PostgreSQL 18.6 chạy trên cụm thử nghiệm riêng tại `127.0.0.1:55423/meal_price_20261201_smoke`. Đã xác minh bản sao lưu `before-v13.dump` bằng `pg_restore --list` trước V13. Flyway xác thực V1–V12 và áp dụng V13 thành công. SQL đối soát cả giá và mã bảng giá của hai vé. Chín vé đối chứng giữ giá 25.000đ, gồm vé mua thêm, chuyển nhượng, đã chuyển lại cho chủ gốc, đang bán, đã sử dụng, đã hủy, đã bỏ chọn, ngày trước mốc và ngày sang kỳ giá khác. Số tiền yêu cầu mua thêm và giao dịch chuyển nhượng giữ nguyên.
- Maven test đạt 30/30. Vite build đạt với cảnh báo kích thước chunk ExcelJS. Đã rà soát các dòng thay đổi. Workspace thiếu `.git`, nên không chạy được `git diff --check` trên cây làm việc. V13 mới được áp dụng trên DB kiểm thử.

## Cập nhật giá vé đã đăng ký khi Admin lưu giá (2026-12-01)

- Given nhân viên đã đăng ký sáu vé thường và có mốc giá khác từ 08/12 → When Admin lưu mức 32.000đ từ 04/12 qua giao diện Edge → Then tổng trên lịch mở lại tăng từ 178.000đ lên 182.000đ. API xác nhận hai vé ngày 04/12 và 07/12 đổi giá, vé trước mốc vẫn 30.000đ và vé 08/12 vẫn 28.000đ.
- Sửa lại mốc 04/12 thành 33.000đ cập nhật cùng dòng giá và tổng vé thường thành 184.000đ. Vé thường đăng ký sau dùng 33.000đ. Sửa giá đặc biệt thành 42.000đ cập nhật vé đặc biệt đã đăng ký. SQL xác nhận cả số tiền và liên kết tới dòng giá, cùng mức đã ghi của vé mua thêm, đã chuyển nhượng, đang bán, đã sử dụng, đã hủy và bỏ chọn.
- Kiểm thử hai yêu cầu đồng thời quan sát được luồng đăng ký giữ khóa đọc lịch giá, trong khi yêu cầu sửa giá đang chờ. Vé mới ban đầu được ghi 28.000đ và được đồng bộ thành 31.000đ sau khi giao dịch lưu giá hoàn tất. Khi ràng buộc kiểm thử chặn cập nhật vé, API trả lỗi và cả giá đã lưu lẫn giá các vé giữ nguyên. Tổng báo cáo tháng sau đối soát là 539.000đ trên cả API và SQL.
- PostgreSQL 18.6 riêng tại `127.0.0.1:55423/meal_price_20261201_smoke`. Đã xác minh catalog của bản sao lưu `before-admin-repricing.dump` trước khi thử lưu giá. Maven test 30/30, Vite build đạt với cảnh báo kích thước chunk ExcelJS. Đã rà soát các đoạn thay đổi trực tiếp do workspace thiếu `.git`. Thay đổi mới được chạy trên môi trường thử nghiệm.

## Áp dụng giá mới cho cả vé đã mua và vé phát hành sau (2026-12-01)

- Given nhân viên đang sở hữu hai vé mua thêm đã duyệt và một vé nhận chuyển nhượng giá 30.000đ/vé → When Admin lưu 50.000đ từ 01/12 qua Edge → Then vẫn ba vé đó, tổng trên lịch mở lại tăng từ 90.000đ lên 150.000đ. Lịch của người đăng ký tháng cũng cập nhật. Mốc giá đã đặt từ 04/12 tiếp tục tính 33.000đ.
- API JWT xác nhận yêu cầu hai vé gửi trước giờ đổi giá vẫn ghi tổng lúc gửi 60.000đ, hai vé phát hành khi duyệt ghi 100.000đ. Vé mua thêm và vé đăng ký sau đều ghi 50.000đ/vé. Gửi yêu cầu với báo giá cũ trả 409. Bài đang bán hiển thị giá mới, giao dịch mới ghi 50.000đ và giao dịch cũ vẫn hiển thị 30.000đ.
- SQL xác nhận 13 vé hợp lệ trong kỳ đều ghi 50.000đ và liên kết đúng dòng giá, gồm vé đã sử dụng trong kỳ. Vé ngày 30/11 và vé hủy giữ 25.000đ. Báo cáo tháng và SQL cùng ghi 1.055.000đ. DB PostgreSQL 18.6 riêng tại `127.0.0.1:55423/meal_price_20261201_smoke`; đã xác minh catalog của `before-50000-save.dump` trước thao tác lưu giá.
- Maven test 30/30, gồm ca duyệt theo giá hiệu lực và giữ tổng lúc gửi. Vite build đạt với cảnh báo kích thước chunk ExcelJS. Đã rà soát các đoạn sửa trực tiếp do workspace thiếu `.git`. Chạy xác minh trên môi trường thử nghiệm.

## Chỉ lưu giá với mốc ngày hôm sau (2026-12-01)

- Given hôm nay là 01/12 theo giờ Việt Nam → When mở form Admin trên Edge → Then cả hai ô ngày áp dụng đều chỉ đọc và hiển thị 02/12. Lưu 55.000đ từ 02/12 thành công, giá hiện tại vẫn 50.000đ và tổng sáu vé của tài khoản thử nghiệm đổi từ 247.000đ lên 257.000đ.
- API JWT trả 400 với các mốc 30/11, 01/12, 03/12 và 04/12, bảng giá giữ nguyên sau các yêu cầu bị từ chối. Sửa lại mốc 02/12 thành 56.000đ thành công, giữ mốc 04/12 đã đặt là 33.000đ. SQL xác nhận ba vé thường 01/12 giữ 50.000đ, mười vé thường ngày 02–03/12 cập nhật thành 56.000đ, báo cáo tháng và SQL cùng ra 1.115.000đ.
- PostgreSQL 18.6 riêng tại `127.0.0.1:55423/meal_price_20261201_smoke`; đã xác minh bản sao lưu `before-tomorrow-price.dump` trước khi lưu. Maven test 32/32, gồm hai kiểm thử biên giao ngày theo giờ Việt Nam. Vite build đạt với cảnh báo kích thước chunk ExcelJS. Đã rà soát các đoạn sửa trực tiếp do thiếu `.git`. Chạy xác minh trên môi trường thử nghiệm.

## Chọn mốc giá sau ngày mai (2026-12-01)

- Given hôm nay là 01/12 theo giờ Việt Nam → When mở form Admin trên Edge → Then ngày sớm nhất và giá trị mặc định là 03/12 cho cả hai loại vé. Form chặn 02/12. Chọn 07/12 và lưu 34.000đ thành công, tổng lịch của tài khoản mẫu đổi từ 259.000đ lên 260.000đ.
- API JWT trả 400 cho 30/11, 01/12 và 02/12. Bảng giá sau các yêu cầu bị từ chối khớp dữ liệu trước đó. API nhận mốc 03/12 với giá 60.000đ và mốc 07/12 với giá 34.000đ. SQL xác nhận vé 01/12 và 02/12 lần lượt giữ 50.000đ và 56.000đ, vé ngày 03/12 và 07/12 đổi theo kỳ. Tổng báo cáo tháng và SQL cùng ra 1.154.000đ.
- PostgreSQL 18.6 riêng tại `127.0.0.1:55423/meal_price_20261201_smoke`; đã xác minh bản sao lưu `before-price-after-tomorrow.dump` trước khi lưu giá. Maven test 32/32, gồm kiểm thử ngày giới hạn dịch qua nửa đêm và nhận các mốc muộn hơn. Vite build đạt với cảnh báo kích thước chunk ExcelJS. Đã rà soát các đoạn sửa trực tiếp do thiếu `.git`. Bản sửa mới chạy trên môi trường thử nghiệm.

## Chọn mốc giá từ ngày mai trở đi (2026-12-01)

- Given hôm nay là 01/12 theo giờ Việt Nam → When mở form Admin trên Edge → Then hai ô ngày áp dụng mặc định 02/12 và có thể chọn muộn hơn. Form chặn 01/12. Lưu 57.000đ từ 02/12 và 35.000đ từ 07/12 thành công. Tổng trên lịch mẫu tăng từ 264.000đ lên 266.000đ.
- API JWT trả 400 cho 30/11 và 01/12, bảng giá giữ nguyên sau hai yêu cầu đó. Sửa mốc 02/12 thành 58.000đ thành công. SQL xác nhận vé 01/12 giữ 50.000đ, vé 02/12 tính 58.000đ và vé 03/12 giữ mức 60.000đ đã lên lịch. Tổng báo cáo tháng khớp SQL ở 1.169.000đ.
- Đã xác minh bản sao lưu `before-tomorrow-inclusive.dump` từ PostgreSQL 18.6 thử nghiệm riêng trước khi lưu giá. Maven test đạt 32/32, Vite build đạt với cảnh báo kích thước chunk ExcelJS. Đã rà soát trực tiếp các đoạn sửa vì workspace thiếu `.git`. Bản sửa mới chạy trên môi trường thử nghiệm.

## Kiểm tra bản ver2 trước khi đẩy (2026-12-01)

- Checkout riêng từ `dthinh1900/He-thong-dat-com` tại `d889c9d`. Bản mã nguồn gồm thay đổi giao diện và đơn giá đã kiểm thử. Kiểm tra diff trên checkout Git đạt, giữ V1–V12 và thêm V13.
- Maven test 32/32. Vite build đạt với cảnh báo kích thước chunk ExcelJS. Flyway xác thực V1–V13 trên PostgreSQL thử nghiệm riêng đã sao lưu.
- API JWT từ chối mốc 01/12. Edge lưu giá 59.000đ từ 02/12 và tổng lịch mẫu đổi từ 267.000đ lên 268.000đ. SQL xác nhận năm vé ngày 02/12 đổi giá, mốc 01/12 và 03/12 giữ giá đã đặt, tổng tháng khớp API ở 1.174.000đ.
