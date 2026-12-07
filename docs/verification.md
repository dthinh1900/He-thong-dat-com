# Bằng chứng kiểm thử sprint

## 04/12/2026 — Tải trước dữ liệu màn chức năng

- **VIEW-DATA-01**. Given đăng nhập và đợi tải nền trên Edge → When chặn các API đã tải và chuyển giữa chín màn Quản trị, sau đó thử tương tự với tài khoản nhân viên → Then các màn vẫn hiển thị dữ liệu đã nhận và không phát sinh yêu cầu trùng. Hồ sơ dùng dữ liệu của phiên đang mở. Khu Nhân viên không gọi API Quản trị. Đổi Tổng quan từ Theo ngày sang Theo tháng gửi truy vấn mới.
- Given dữ liệu đã quá 60 giây và lần tải tiếp theo bị lỗi kết nối → When mở Chợ vé → Then màn hiện lỗi và nút Thử lại tải được dữ liệu sau khi kết nối khôi phục. Kiểm tra riêng các yêu cầu đồng thời, thời hạn, bộ nhớ tạm sau thao tác ghi, mốc lọc theo ngày và phiên chợ, lỗi 401 của phiên cũ và đổi tài khoản.
- Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk. Edge dùng JWT với PostgreSQL thử nghiệm có bản sao lưu `before-workspace-prefetch.dump`. Số dòng và mã băm của 11 bảng nghiệp vụ khớp trước và sau. Diff được đối chiếu theo bản chụp đầu lượt.

## 04/12/2026 — Nút cạnh logo VP, vắt qua mép thanh bên

- **NAV-BRAND-01**. Given dùng menu Quản trị hoặc Nhân viên → When đóng và mở thanh bên ở 761, 895 và 1.440 px → Then nút nằm cùng hàng và cách logo VP 7 px. Nút rộng 36 px chia đều 18 px trong và 18 px ngoài mép phải ở cả hai trạng thái và trong lúc chuyển động. Đã nhấp thử cả hai nửa nút trên Edge. Thanh thu gọn rộng 72 px.
- Đã kiểm tra Enter, phím cách, giảm chuyển động, cuộn danh sách Quản trị ở 895 × 420 px và menu điện thoại 375 px ở cả hai khu vực. Maven đạt 34/34 và Vite build thành công. Edge dùng API thật qua JWT trên PostgreSQL thử nghiệm, đã kiểm tra catalog `before-sidebar-edge-vp.dump` và đối chiếu số dòng cùng mã băm của 11 bảng nghiệp vụ.

## 04/12/2026 — Nút thu gọn cạnh logo VP

- **NAV-BRAND-01**. Given đăng nhập Quản trị hoặc Nhân viên → When mở rộng và thu gọn thanh bên trên Edge ở 761, 895 và 1.440 px → Then cả hai trạng thái dùng chung hàng cho logo và nút, cách nhau 7 px. Đo các khung hình trung gian xác nhận nút luôn nằm cạnh logo, vùng nội dung chuyển động cùng mép thanh bên. Thanh thu gọn rộng 102 px và các biểu tượng vẫn căn giữa.
- Ở 895 × 420 px, cuộn tới cuối danh sách Quản trị vẫn thấy logo và nút. Enter và phím cách đổi trạng thái, tiêu điểm giữ trên nút. Menu điện thoại ở 375 px mở, chuyển mục và đóng được cho cả hai vai trò. Giảm chuyển động vẫn hoạt động.
- Edge dùng API thật qua JWT trên PostgreSQL thử nghiệm riêng. Catalog `before-sidebar-vp.dump` đã được kiểm tra. Số dòng và mã băm của 11 bảng nghiệp vụ khớp trước và sau. Maven đạt 34/34, Vite build thành công và diff đã được kiểm tra.

## 04/12/2026 — Chuyển màn trong 500 ms

- **VIEW-MOTION-01**. Edge đo đủ 500 ms ở 28 lượt chuyển màn Quản trị và Nhân viên tại 375 và 1.440 px. Back, bộ lọc, hộp thoại và tùy chọn giảm chuyển động đều đạt. Maven đạt 34/34, Vite build thành công, dữ liệu 11 bảng PostgreSQL thử nghiệm khớp trước và sau theo số dòng và mã băm.

## 04/12/2026 — Giảm tốc hiệu ứng chuyển màn

- **VIEW-MOTION-01**. Edge xác nhận thời lượng 340 ms ở cả 28 lượt chuyển màn Quản trị và Nhân viên tại 375 và 1.440 px. Đổi bộ lọc hoặc mở hộp thoại không phát lại hiệu ứng, Back và tùy chọn giảm chuyển động vẫn hoạt động. Maven đạt 34/34, Vite build thành công, mã băm và số dòng ở 11 bảng PostgreSQL thử nghiệm khớp trước và sau.

## 04/12/2026 — Hiệu ứng khi chuyển màn chức năng

- **VIEW-MOTION-01**. Given đã đăng nhập Quản trị hoặc Nhân viên → When chuyển màn trên Edge ở 375 và 1.440 px → Then 28 lượt đo có chuyển động từ dưới lên, độ mờ giảm dần và độ trong suốt về 0 trong 240 ms. Đo được các trạng thái trung gian. Thanh đầu trang, tiêu đề và thanh bên giữ vị trí, và trang vừa chiều rộng khung nhìn.
- Đổi bộ lọc Theo tháng và mở/đóng Tra cứu phòng không phát lại hiệu ứng. Back về Tổng quan chạy lại hiệu ứng và giữ chế độ Theo tháng đã chọn. Tùy chọn giảm chuyển động được kiểm tra ở cả hai khu vực.
- Edge dùng API thật qua JWT trên PostgreSQL thử nghiệm riêng. Đã kiểm tra catalog `before-view-motion.dump`, và số dòng cùng mã băm của 11 bảng nghiệp vụ khớp trước và sau. Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk và diff đã được kiểm tra.

## 04/12/2026 — Căn giữa Quy định, thu gọn Tổng quan và chuyển động menu

- **ADMIN-POLISH-01**. Given quản trị viên mở Quy định → When kiểm tra trên Edge từ 320 đến 1.920 px → Then ở cả 7 độ rộng, khoảng trống hai bên biểu mẫu chênh dưới 1 px và trang vừa khung nhìn. Hai trường giờ khớp API và khi chỉnh bản nháp, nút Lưu cấu hình bật.
- **ADMIN-POLISH-02**. Given mở Tổng quan → When chọn Theo ngày và Theo tháng ở cùng 7 độ rộng → Then cả 14 lượt có hai thẻ bằng nhau và cùng hàng. Ngày 04/12 hiện 2 suất, 50.000đ và tháng 12 hiện 3 suất, 75.000đ, khớp truy vấn SQL. Cả hai chế độ tạo được tệp XLSX.
- **NAV-MOTION-01**. Given dùng menu Quản trị hoặc Nhân viên → When thu gọn và mở rộng ở 820, 1.280 hoặc 1.440 px → Then có các khung hình trung gian và mép thanh bên, tâm nút, mép nội dung lệch dưới 1 px. Menu điện thoại mở và đóng từ từ ở 375 px, đóng khi chọn mục hoặc bấm Escape. Chế độ giảm chuyển động đổi trạng thái ngay.
- Edge dùng API thật qua JWT trên PostgreSQL thử nghiệm riêng. Đã kiểm tra catalog `before-admin-polish.dump`. Số dòng và mã băm của 11 bảng nghiệp vụ khớp trước và sau. Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Diff đã được kiểm tra theo bản chụp trước khi sửa.

## 04/12/2026 — Nền kem và bề mặt nội dung

- **WARM-UI-01**. Given tài khoản quản trị đăng nhập qua JWT → When mở chín mục trên Edge ở 320, 375, 760, 895, 1.440 và 1.920 px → Then cả 54 lượt có đúng tiêu đề, họa tiết bát cơm, nền nội dung `#FFF8EB` và thẻ trắng với viền `#EEE5D5`, bo 12 px. Nền phủ tới cuối khung nhìn trên điện thoại, bảng rộng cuộn trong khung. Đã mở hộp thoại thêm nhân viên và kiểm tra nền trắng.
- 456 phép đo bộ lọc, tìm kiếm và các điều khiển liên quan khớp bản dựng trước khi sửa, gồm vị trí, kích thước, khoảng cách, viền, màu, kiểu chữ và bóng. Thanh đầu trang và thanh bên khớp khi đối chiếu trước và sau. Tìm kiếm nhân viên hiển thị kết quả rỗng với từ khóa thử và trả lại danh sách khi xóa từ khóa.
- **WARM-UI-02**. Given mở bốn màn nhân viên và trang Đăng nhập → When đối chiếu trên Edge ở cùng sáu độ rộng → Then 24 lượt màn nhân viên và 6 lượt trang Đăng nhập đạt. Ảnh nền nhân viên và ảnh món ăn ở Đăng nhập dùng cùng tệp như bản trước. Ba bảng Đăng ký cơm có cùng tọa độ, kích thước và màu từng trạng thái ngày. Khung Đăng nhập giữ vị trí và kích thước. Tài khoản nhân viên nhận 403 khi gọi API Quản trị.
- Smoke dùng PostgreSQL 18.6 kiểm thử tại `127.0.0.1:55487/meal_user_admin_style`, đã kiểm tra catalog bản sao lưu `before-warm-ui.dump`. SQL khớp Tổng quan ngày 04/12 với 2 suất và 50.000đ, và báo giá suất thường ngày 07/12 là 25.000đ. Số dòng và mã băm của 11 bảng nghiệp vụ khớp trước và sau. Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk, và diff được kiểm tra theo bản chụp nguồn.

## 04/12/2026 — Menu, tiêu đề và thẻ khu vực nhân viên

- **USER-UI-01**. Given tài khoản nhân viên đăng nhập qua JWT → When mở Đăng ký cơm, Mua thêm vé, Chợ vé và Thông tin cá nhân trên Edge ở 320, 375, 760, 820, 1.440 và 1.920 px → Then cả 24 lượt có đúng tiêu đề, thẻ thẳng hàng và trang không tràn ngang. Thanh bên dùng cùng màu Quản trị, đánh dấu đúng mục, thu gọn còn 72 px và cho chuyển mục qua biểu tượng. Menu điện thoại tự đóng khi chọn mục. Back về đúng màn. Ảnh tải trên trình duyệt khớp SHA-256 với tệp nền hiện có.
- Edge mở được thực đơn, tra cứu phòng, báo giá, lịch sử mua thêm và Chợ vé. Khi mô phỏng lỗi mạng Chợ vé, thông báo hiện trong thẻ và nút Thử lại tải được dữ liệu sau khi kết nối khôi phục. Tài khoản nhân viên nhận 403 từ API Quản trị. Tài khoản quản trị vẫn mở được Tổng quan và Nhân viên.
- So sánh bản trước và sau ở 13 độ rộng cho kết quả giống nhau về kích thước và vị trí tương đối của ba bảng Đăng ký cơm. Smoke lịch gốc kỳ vọng xếp dọc ở 760 px, trong khi cả hai bản dùng hai cột tại đó. Bản sao bài thử điều chỉnh riêng kỳ vọng 760 px đạt toàn bộ kiểm tra lịch.
- PostgreSQL 18.6 chạy riêng tại `127.0.0.1:55487/meal_user_admin_style`. Catalog của `before-user-admin-style.dump` đã được kiểm tra trước khi chạy trình duyệt. SQL khớp báo giá 25.000đ ngày 07/12 và tổng lịch ba vé, 75.000đ, gồm hai vé ngày 04/12 và một vé ngày 07/12. Số dòng và mã băm nội dung của 11 bảng nghiệp vụ khớp trước và sau. Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk, và diff được rà theo bản chụp nguồn.

## 03/12/2026 — Màu trạng thái lọc ngày và tháng

- **ADMIN-OVERVIEW-MODE-01**. Given quản trị viên mở Tổng quan → When chuyển giữa Theo ngày và Theo tháng trên Edge ở 375 và 1.440 px → Then nút đang chọn dùng nền `#FFB81C`, nút còn lại hiện trên nền trung tính, trường ngày hoặc tháng thay đổi tương ứng. Đã đối chiếu API với SQL trên PostgreSQL kiểm thử đã sao lưu và xác nhận ba tài khoản khớp trước và sau. Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk.

## 03/12/2026 — Page Header Quản trị và viền lọc Tổng quan

- **ADMIN-HEADER-01**. Given quản trị viên đang đăng nhập → When mở chín mục trên Edge ở bảy độ rộng từ 320 đến 1.920 px → Then 63 lượt hiển thị đúng tiêu đề và biểu tượng, có nền chuyển vàng kem và SVG ở mép phải. Header trên cùng, Sidebar và Page Header giữ cùng phần tử khi đổi mục. Họa tiết không nhận thao tác chuột. Không có tràn ngang toàn trang.
- **ADMIN-OVERVIEW-MODE-01**. Viền vàng nhạt làm nổi cụm Theo ngày và Theo tháng. Đã chuyển hai chế độ và xác nhận trường ngày/tháng cùng báo cáo tương ứng. Kết quả 36 phép đo các trường lọc trên Edge khớp bản đối chiếu MUI gần nhất, gồm vị trí, kích thước và kiểu hiển thị của từng điều khiển.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. API và SQL khớp hai suất, 50.000đ ngày 04/12/2026 và ba suất, 75.000đ tháng 12/2026. Dữ liệu nhân viên khớp trước và sau trên PostgreSQL kiểm thử đã sao lưu bằng `before-admin-page-header.dump`.

## 03/12/2026 — Nút điều khiển vắt mép Sidebar Quản trị

- **ADMIN-NAV-04**. Given Sidebar ở độ rộng 895 hoặc 1.366 px → When mở rộng hoặc thu gọn trên Edge → Then nút 36 × 36 px chia đều 18 px ở hai bên mép phải. Cả hai nửa nhận con trỏ và có thể bấm phần nhô ra. Tooltip, chevron, hover, chuyển màu và phím Enter đều đạt. Nút giữ vị trí khi cuộn thanh bên ở 895 × 420 px. Số đo Header, khối nhận diện, mục menu đầu và bộ lọc khớp bản trước ở mỗi trạng thái. Menu thu gọn trên điện thoại vẫn mở được.
- Maven đạt 34/34 và Vite build thành công với cảnh báo kích thước chunk. API và SQL khớp hai suất, 50.000đ ở ngày thử 04/12/2026. Ba tài khoản khớp bản chụp trước smoke trên PostgreSQL thử nghiệm đã sao lưu bằng `before-admin-sidebar-edge.dump`.

## 03/12/2026 — Nút thu gọn Sidebar Quản trị

- **ADMIN-NAV-03**. Given quản trị viên ở Tổng quan → When thu gọn bằng chuột và mở rộng bằng Enter trên Edge ở 895 và 1.366 px → Then nút luôn hiện ở hai trạng thái, có kích thước 36 × 36 px, đúng hướng chevron và tooltip, viền `#E8EAF0`, nền trắng và hover `#FFF3CD` với chuyển màu 200 ms. Số đo Header, khu nhận diện, biểu trưng, mục menu đầu và thanh lọc của từng trạng thái khớp trước và sau. Đã mở Nhân viên từ Sidebar thu gọn và kiểm tra menu điện thoại ở 375 px.
- Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk. Tổng quan ngày 04/12/2026 trả hai suất, 50.000đ, khớp SQL. Ba tài khoản khớp trước và sau trên PostgreSQL kiểm thử đã sao lưu bằng `before-admin-sidebar-toggle.dump`.

## 03/12/2026 — Chuẩn hóa Admin SPA bằng Material UI

- **ADMIN-MUI-02**. Chụp và ghi số đo trước khi sửa nguồn. Đối chiếu trên Edge ở 375, 768, 895, 1.280, 1.440 và 1.920 px cho sáu khu vực lọc trong Tổng quan, Nhân viên, Thực đơn, Duyệt mua thêm, Lịch sử trao đổi và Đối soát. Cả 36 lượt và 318 phần tử có kết quả giống nhau về vị trí, kích thước, khoảng cách, font, màu, viền và bán kính bo. Vùng thanh lọc Nhân viên trong ảnh chụp ở 375 và 1.440 px giống nhau từng pixel. Các đoạn JSX của toolbar, bộ lọc tháng lịch ăn và ô Chỉ người đã đặt khớp nguồn trước sửa.
- **ADMIN-MUI-01**. Bản Vite build đạt 45 lượt kiểm tra trên chín mục ở 375, 768, 1.280, 1.366 và 1.920 px. Đã kiểm tra giữ layout khi điều hướng, Back/Forward, URL tháng trực tiếp, menu tài khoản mở và đóng bằng Escape, đóng chi tiết vé, phân quyền và tải ba tệp Excel. Trên bản sao PostgreSQL dùng một lần đã thử tạo phòng ban, phân trang 15 + 1, ngừng và kích hoạt tài khoản, nhập XLSX, tải thực đơn, lưu giá, lưu giờ chốt, duyệt và từ chối mua thêm, hai màn lịch sử và đọc tệp Excel chi tiết đã xuất.
- SQL xác nhận yêu cầu duyệt phát hành một vé, yêu cầu từ chối không phát hành vé, tài khoản đã nhập hoạt động, giá và giờ chốt khớp API. Ba tài khoản trên cơ sở dữ liệu thử gốc khớp trước và sau. Tổng quan 04/12/2026 khớp API và SQL với hai suất, tổng 50.000đ. Đã kiểm tra catalog `before-admin-mui.dump` và dọn bản sao dùng một lần.
- Maven đạt 34/34. Vite build thành công. CSS xuất bản giảm từ 129.781 xuống 127.334 byte. Chunk JavaScript chính tăng từ khoảng 587 lên 729 kB và Vite vẫn cảnh báo kích thước chunk. Dùng `@mui/material` 9.6.0, `@emotion/react` và `@emotion/styled` hiện có. Các icon dùng `SvgIcon` của MUI.

### Tệp cập nhật

- Theme và layout dùng `frontend/src/theme.js` và `frontend/src/pages/AdminLayout.jsx`. Các thành phần dùng chung nằm trong `frontend/src/components` gồm `AdminUi.jsx`, `AppHeader.jsx`, `WorkspaceLayout.jsx`, `RequestFeedback.jsx` và `ToastViewport.jsx`.
- Các màn cập nhật gồm `AdminRegistrationsSection.jsx`, `AdminPeopleSection.jsx`, `AdminMenuSection.jsx`, `AdminMealPrices.jsx`, `AdminEmployeeDialog.jsx`, `AdminDepartmentDialog.jsx`, `AdminBulkImport.jsx` và `AdminCancellationDialog.jsx` trong `features/admin`; `AdminTicketTransactions.jsx` và `TicketDisplay.jsx` trong `features/tickets`; `ReportDashboard.jsx` và `ReportEmployeeDrawer.jsx` trong `features/reports`.
- CSS tinh gọn trong `admin-system.css`, `admin.css`, `meal-overview.css`, `ui-system.css` và `features/reports/report.css`. Các thay đổi sử dụng những tệp hiện có. Yêu cầu và kết quả được cập nhật trong `spec.md`, `tasks.md` và biên bản này.

## 03/12/2026 — Khoảng cách nút Tìm kiếm nhân viên

- **ADMIN-EMPLOYEE-FILTER-02**. Given quản trị viên mở Nhân viên → When đo trên Edge ở bảy độ rộng từ 320 đến 1.920 px → Then bốn góc nút Tìm kiếm đều có bán kính 9 px và cách ô nhập 10 px. Khi cùng hàng, nút cũng cách ô Phòng ban 10 px. Tìm kiếm, bộ lọc kết hợp và Xóa lọc đều đạt.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Kết quả lọc khớp API và SQL. Ba tài khoản khớp trước và sau trên PostgreSQL kiểm thử đã sao lưu bằng `before-employee-search-spacing.dump`.

## 03/12/2026 — Co giãn thanh lọc Nhân viên

- **ADMIN-EMPLOYEE-FILTER-01**. Given quản trị viên mở Nhân viên → When đo trên Edge ở 320, 375, 768, 895, 1.024, 1.440 và 1.920 px → Then thanh lọc không tràn ngang. Từ 1.024 xuống 895 px, ô tên hoặc tài khoản co từ 254 xuống 167 px, còn hai ô chọn giữ 160 và 148 px. Ở 1.440 px, Phòng ban rộng 241 px và Trạng thái rộng 173 px. Import và Thêm nhân viên ở hàng riêng, nút Tìm kiếm có nền vàng nhạt.
- Tìm theo tài khoản kết hợp Phòng ban và Trạng thái trả đúng nhân viên, Xóa lọc đặt lại cả ba trường. Kết quả Edge khớp API và SQL. Ba tài khoản khớp trước và sau trên PostgreSQL kiểm thử đã sao lưu bằng `before-employee-filter.dump`. Maven đạt 34/34 và Vite build thành công với cảnh báo kích thước chunk.

## 03/12/2026 — Nút thao tác trên thanh lọc Quản trị

- **ADMIN-TOOLBAR-01**. Given quản trị viên mở Tổng quan hoặc Nhân viên → When xem bản Vite build ở 375, 768, 1.280, 1.366 và 1.920 px → Then Xuất Excel nằm trong thanh lọc Tổng quan, Import và Thêm nhân viên nằm trong thanh lọc Nhân viên. Các nút nằm gọn trong khung. Đã thử xuất Excel, tải mẫu nhập, mở và đóng hộp thoại Thêm nhân viên trên Edge.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Smoke SPA đạt 45 lượt. Ngày 04/12/2026 có hai suất và 50.000đ trên UI, API và SQL. Tổng theo ngày khớp trước và sau trên PostgreSQL kiểm thử đã sao lưu bằng `before-admin-toolbar.dump`.

## 03/12/2026 — Redesign SPA Quản trị

- **ADMIN-SPA-01**. Given quản trị viên đăng nhập qua bản Vite build → When mở chín mục ở 375, 768, 1.280, 1.366 và 1.920 px → Then 45 lượt giữ nguyên phần tử Header, Sidebar và khung nội dung, chọn đúng mục theo URL và không tràn ngang toàn trang. Back/Forward khôi phục bộ lọc Nhân viên và chuyển qua lại vẫn giữ bản nháp Quy định. Menu thu gọn giữ các nút điều hướng và tooltip. Mở trực tiếp `/admin?section=reports&month=2026-12` hiển thị tháng 12. Tài khoản USER quay lại Đăng ký cơm và API nhân viên trả 403.
- **ADMIN-SPA-02**. Given dữ liệu có sẵn trên PostgreSQL kiểm thử → When lọc và xuất báo cáo → Then đã tải Excel danh sách đặt cơm, mẫu nhập, báo cáo tổng hợp và báo cáo chi tiết. ExcelJS mở được báo cáo chi tiết và đọc được các dòng dữ liệu. Đã mở và đóng chi tiết vé, mở hộp thoại Nhân viên, hủy xác nhận, tìm kiếm và kiểm tra hai mục lịch sử trao đổi.
- Trên bản sao `mui_admin_spa_write_smoke`, đã thử tạo phòng ban, phân trang Nhân viên thành 15 + 1 dòng, ngừng và kích hoạt lại tài khoản, nhập XLSX qua giao diện, tải ảnh thực đơn, lưu giá theo ngày, lưu giờ chốt, duyệt và từ chối hai yêu cầu mua thêm. SQL trong bản sao xác nhận yêu cầu được duyệt phát hành một vé, yêu cầu bị từ chối không phát hành vé, hai tài khoản thử hoạt động, giá và giờ chốt khớp kết quả đọc lại. Bản sao dùng một lần được xóa sau khi đối soát. Cơ sở dữ liệu mẫu ban đầu khớp tổng trước và sau, gồm hai suất và 50.000đ ngày 04/12/2026. Đã kiểm tra catalog bản sao lưu `before-admin-spa.dump`.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Kiểm tra khoảng trắng trên các tệp nguồn và phần tài liệu vừa cập nhật.

### Tệp triển khai

- Tạo `frontend/src/routes/adminSections.jsx`, `frontend/src/components/AdminUi.jsx` và `frontend/src/styles/admin-system.css`. Đổi `frontend/src/pages/AdminPage.jsx` thành `frontend/src/pages/AdminLayout.jsx` để quản lý tiêu đề, thao tác chính và `Outlet` của React Router.
- Cập nhật `frontend/src/routes/AppRoutes.jsx`, `frontend/src/main.jsx`, `frontend/src/theme.js` và các thành phần `AppHeader`, `WorkspaceLayout`, `ModalDialog`, `ToastViewport` trong `frontend/src/components`.
- Cập nhật `AdminRegistrationsSection`, `AdminPeopleSection`, `AdminMenuSection`, `AdminDepartmentDialog`, `AdminEmployeeDialog`, `AdminBulkImport` và `useAdminPeople` trong `frontend/src/features/admin`, `AdminTicketTransactions` trong `frontend/src/features/tickets`, cùng `ReportDashboard`, `ReportEmployeeDrawer` và `report.css` trong `frontend/src/features/reports`.
- Cập nhật các stylesheet `admin.css`, `meal-overview.css`, `redesign.css`, `ui-system.css`, `user-workspace.css`, cùng `spec.md`, `plan.md`, `tasks.md` và biên bản này. Năm thành phần dùng chung trong `AdminUi.jsx` phụ trách vị trí nút thao tác, toolbar, số liệu, phân trang và xác nhận.

## 03/12/2026 — Tông vàng cam của Quản trị

- **ADMIN-COLOR-01**. Given quản trị viên đăng nhập trên Edge → When mở chín mục Quản trị ở 375, 895 và 1.440 px → Then thanh menu và dải tiêu đề dùng tông vàng cam với chữ xanh navy. Cả 27 lượt giữ thẳng hàng với khung nội dung. Menu điện thoại, thanh thu gọn và mục đang mở dùng cùng bảng màu. Thanh cuộn menu vẫn ẩn. Thanh menu nhân viên vẫn xanh navy.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. UI, API và SQL cùng có hai suất, tổng 50.000đ ngày 04/12/2026. Tổng theo ngày khớp trước và sau kiểm thử trên PostgreSQL riêng đã sao lưu bằng `before-admin-colors.dump`.

## 03/12/2026 — Thanh cuộn menu Quản trị

- **ADMIN-NAV-02**. Given danh sách menu dài hơn khung hiển thị → When mở thanh bên ở 895 × 520 px và menu thu gọn ở 375 × 590 px trên Edge → Then thanh cuộn ẩn, con lăn vẫn cuộn danh sách và phím Enter vẫn mở mục Đối soát chi tiết sau khi lấy tiêu điểm. Vùng nội dung Quản trị và menu nhân viên dùng kiểu thanh cuộn hiện có.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. UI, API và SQL cùng có hai suất, tổng 50.000đ ngày 04/12/2026. Tổng theo ngày khớp trước và sau khi kiểm thử trên PostgreSQL riêng đã sao lưu bằng `before-admin-nav.dump`.

## 03/12/2026 — Dải tiêu đề chung của Quản trị

- **ADMIN-TITLE-02**. Given quản trị viên đăng nhập trên Edge → When đi qua chín mục từ menu trên bản Vite build ở 375, 895 và 1.440 px → Then cả 27 lượt có chữ trắng trên dải nền xanh navy phủ hết chiều ngang. Mép chữ lệch dưới 1 px so với khung nội dung và trang không tràn ngang. Đã xem ảnh Tổng quan đặt cơm ở 895 px và Quy định ở 375 px.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Ngày 04/12/2026 có hai suất, tổng 50.000đ trên UI, API và SQL. Tổng theo ngày giữ nguyên trước và sau smoke trên PostgreSQL kiểm thử. Đã kiểm tra catalog bản sao lưu `before-admin-title.dump`.

## 03/12/2026 — Tiêu đề Tổng quan đặt cơm

- **ADMIN-OVERVIEW-TITLE-01**. Given quản trị viên mở Tổng quan đặt cơm trên Edge → When xem bản Vite build ở 320, 375, 768, 895, 1.205 và 1.440 px → Then tiêu đề có nền chuyển xanh nhạt, chữ xanh đậm và nét vàng cao 3 px. Mép chữ lệch dưới 1 px so với bộ lọc ở cả sáu độ rộng. Màn Nhân viên dùng kiểu tiêu đề chung. Đã xem ảnh chụp ở 895 px.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. UI, API và PostgreSQL kiểm thử cùng cho kết quả hai suất, tổng 50.000đ ngày 04/12/2026. Tổng theo ngày khớp trước và sau smoke. Đã kiểm tra catalog bản sao lưu `before-admin-overview-title.dump`.

## 03/12/2026 — Nền khu vực Quản trị

- **ADMIN-BG-01**. Given quản trị viên đăng nhập trên Edge qua bản Vite build → When mở Tổng quan đặt cơm ở 320, 375, 768, 1.205 và 1.440 px → Then vùng nội dung hiển thị nền xanh lam nhạt, không tràn ngang và các ô thống kê, khung bảng, ô chọn phòng ban có nền trắng. Đã xem ảnh chụp ở 375 và 1.205 px. Chuyển sang Nhân viên và Quy định giữ cùng nền. Đăng nhập và Đăng ký cơm tiếp tục tải JPEG riêng của từng khu vực.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Ngày 04/12/2026 có hai suất, tổng 50.000đ trên trình duyệt, API và SQL. Số suất và tổng tiền theo ngày khớp trước và sau smoke trên PostgreSQL riêng `127.0.0.1:55481/mui_ui_smoke`. Đã kiểm tra catalog của bản sao lưu `before-admin-background.dump`.

## 03/12/2026 — Độ rõ và độ trong của nền khu vực nhân viên

- **UI-28**. Given ứng dụng chạy trên Vite dev → When mở `/dang-ky` từ trình duyệt tích hợp của VS Code → Then ảnh bàn ăn hiển thị sau khi Vite phân giải đường dẫn qua import. Edge xác nhận URL của ảnh trả HTTP 200 và JPEG giải mã được ở độ rộng 1.672 px. Vite build xuất ảnh với tên có hash.
- **UI-29**. Given ảnh nền tải được → When mở Đăng ký cơm trên Edge ở bảy độ rộng từ 320 đến 1.440 px → Then khung trắng bán trong suốt, ảnh phía sau khung mờ 9 px và trang không tràn ngang. Đã xem ảnh chụp ở 375 và 1.440 px. Kiểm tra thêm Mua thêm vé, Chợ vé, Thông tin cá nhân và nền dự phòng khi chặn yêu cầu ảnh. Đăng nhập dùng ảnh riêng. Quản trị dùng bố cục riêng.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. API và SQL cùng trả tổng tháng 75.000đ. Ba vé thử khớp bản chụp trước smoke trên PostgreSQL riêng `127.0.0.1:55481/mui_ui_smoke`. Đã kiểm tra catalog bản sao lưu `before-user-background-dev-fix.dump`.

## 03/12/2026 — Ảnh nền khu vực nhân viên

- **UI-28**. Given nhân viên đăng nhập trên Edge → When mở Đăng ký cơm, Mua thêm vé, Chợ vé và Thông tin cá nhân → Then bốn màn dùng cùng ảnh bàn ăn. Ảnh tải HTTP 200, khác tệp của màn Đăng nhập và không được dùng trong vùng Quản trị. Đo trên 7 độ rộng từ 320 đến 1.440 px, kiểm tra khung lịch và hồ sơ vẫn có nền trắng, ảnh cắt theo bố cục điện thoại. Khi chặn URL ảnh, lịch vẫn mở trên nền sáng dự phòng.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. SQL xác nhận ba vé khớp trước/sau và tổng tháng 75.000đ khớp API. PostgreSQL thử nghiệm `127.0.0.1:55481/mui_ui_smoke` đã xác minh và kiểm tra catalog bản sao lưu `before-user-workspace-photo.dump`. Rà diff với bản chụp trước sửa.
- Ảnh được tạo bằng ImageGen tích hợp và mã hóa thành JPEG 1.672 × 941 px, 202.782 byte. [Tệp ảnh nền khu vực nhân viên](../frontend/src/assets/user-lunch-room.jpg)

### Prompt ImageGen cho ảnh nền khu vực nhân viên

> Tạo ảnh chụp ẩm thực chân thực, sáng và thoáng để làm nền khu vực nhân viên của hệ thống đặt cơm trưa. Ảnh ngang 16:9, góc chụp chéo khoảng 35 độ như ngồi trước bàn. Bối cảnh là bàn gỗ sáng trong phòng ăn Việt Nam cạnh cửa sổ, ánh nắng dịu. Góc dưới bên phải có mâm cơm với cá kho trong tô gốm nâu, bát canh rau xanh, bát cơm nhỏ và rau luộc. Các món và đồ gốm hiện rõ ở cạnh dưới và bên phải; vùng giữa và phía trên sáng, ít chi tiết, phù hợp đặt giao diện phía trước. Tông kem, gỗ ấm và xanh lá nhạt, khác hẳn ảnh chụp từ trên xuống trên nền xanh navy. Không người, không chữ, không logo, không watermark. Chỉ tạo ảnh nền.

## 03/12/2026 — Dòng giới thiệu Đăng nhập

- **LOGIN-UI-06**. Given mở Đăng nhập trên Edge ở 1.440 px → When đọc dòng thứ ba trong phần giới thiệu → Then nội dung là “Mua thêm vé ăn”. Maven đạt 34/34 và Vite build thành công với cảnh báo kích thước chunk. Smoke đăng nhập nhân viên và Admin đạt. SQL xác nhận ba tài khoản khớp trước và sau trên PostgreSQL riêng `127.0.0.1:55481/mui_ui_smoke` đã kiểm tra catalog bản sao lưu `before-login-copy.dump`. Diff được so với bản chụp trước sửa.

## 03/12/2026 — Ảnh nền Đăng nhập

- **LOGIN-UI-05**. Given mở Đăng nhập trên Edge → When ảnh tải thành công → Then desktop dùng ảnh cho cả vùng đăng nhập, điện thoại dùng ảnh trong khung nhận diện, chữ và biểu mẫu vẫn đọc rõ. Kiểm tra bố cục tại 9 độ rộng từ 320 đến 1.920 px và xem ảnh chụp ở 375, 1.213 và 1.440 px. Chặn URL JPEG trong Edge để xác nhận nền dự phòng vẫn hiển thị và ô đăng nhập vẫn dùng được.
- Smoke thử mật khẩu sai nhận 401, hiện/ẩn mật khẩu, đăng nhập nhân viên có ghi nhớ, tải lại phiên, đăng xuất và đăng nhập Admin. Vai trò khớp SQL và ba hàng tài khoản khớp trước/sau trên PostgreSQL riêng `127.0.0.1:55481/mui_ui_smoke`, đã kiểm tra catalog của `before-login-photo.dump`. Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Rà diff với bản chụp trước sửa.
- Ảnh được tạo bằng ImageGen tích hợp và mã hóa thành JPEG 1.672 × 941 px, 248.338 byte. [Tệp ảnh nền](../frontend/src/assets/login-lunch.jpg)

### Prompt ImageGen cho ảnh nền Đăng nhập

> Tạo ảnh chụp ẩm thực chân thực làm nền màn đăng nhập hệ thống đặt cơm trưa, bố cục ngang 16:9. Chụp từ trên xuống một suất cơm Việt Nam với cơm trắng, gà nướng sả, dưa leo, rau xanh và chén nước chấm nhỏ trên mặt bàn đá xanh navy mờ. Cụm thức ăn rõ nét nằm ở phần ba bên trái và hơi thấp hơn tâm. Vùng trên, giữa và phải có nền tối thoáng để đặt chữ và biểu mẫu. Ánh sáng cửa sổ dịu, màu thực phẩm tự nhiên, không người, không chữ, không logo, không watermark. Chỉ tạo ảnh nền.

## 03/12/2026 — Căn lại giao diện Đăng nhập

- **LOGIN-UI-04**. Given mở Đăng nhập trên Edge → When đo ở 320, 375, 430, 650, 651, 768, 1.024, 1.440 và 1.920 px → Then khung nằm giữa theo chiều ngang, nhóm nhận diện và biểu mẫu cùng trục với từng phần. Trên desktop, hai phần cùng kích thước, tiêu đề ngang nhau và khung căn giữa theo chiều dọc. Trên điện thoại, hai phần xếp dọc và không tràn ngang. Ở 320 × 568 px, cuộn dọc tới nút Đăng nhập được.
- Đã kiểm tra hiện/ẩn mật khẩu, lỗi 401 khi nhập sai, đăng nhập nhân viên có ghi nhớ, tải lại phiên, đăng xuất và đăng nhập Admin bằng session storage. Mở đường dẫn hồ sơ khi chưa đăng nhập rồi đăng nhập dẫn về `/dang-ky` trên cả hai bản. SQL đối chiếu đúng tài khoản, vai trò và trạng thái với phiên đăng nhập. Ba hàng tài khoản khớp trước và sau trên PostgreSQL riêng `127.0.0.1:55481/mui_ui_smoke` đã sao lưu bằng `before-login-layout.dump`. Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Đã kiểm tra diff với bản chụp trước sửa.

## 03/12/2026 — Bố cục Thông tin nhân viên

- **ADMIN-EMPLOYEE-LAYOUT-01**. Given quản trị viên đăng nhập và mở Thông tin nhân viên → When đo hộp thoại ở 320, 375, 1.205 và 1.440 px trên Edge → Then tiêu đề và avatar căn giữa trong sai số dưới 1 px, hai cột thông tin bằng nhau và hai nút đều kích thước. Ở viewport 1.205 × 480 px, cuộn hết nội dung vẫn giữ tiêu đề và hàng nút tại cùng vị trí. Bảng vé cuộn ngang trên điện thoại, ngày ăn và giá vé nằm trên một dòng.
- Đã mở chế độ sửa, xác minh giá trị các trường rồi hủy. Đã mở hộp thoại hủy suất và dùng Escape để đóng, sau đó xác minh vẫn ở Thông tin nhân viên. Tài khoản ngừng hoạt động hiện nút Kích hoạt lại và lịch sử rỗng đúng với API. SQL trên PostgreSQL thử nghiệm `127.0.0.1:55481/mui_ui_smoke` đối chiếu đúng nhân viên và ba mã vé. Đã xác minh catalog của `before-employee-details-layout.dump` trước smoke. Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk. Rà diff khoảng trắng với bản chụp trước sửa.

## 03/12/2026 — Trạng thái hoạt động của nhân viên

- **ADMIN-EMPLOYEE-STATUS-01**. Given quản trị viên mở chi tiết nhân viên thử → When hủy xác nhận ngừng hoạt động → Then trình duyệt không gửi PATCH. Khi xác nhận ngừng hoạt động rồi kích hoạt lại, trình duyệt gửi đúng hai PATCH với `active=false` và `active=true`. Nút, nhãn và danh sách cập nhật theo API. Trong thời gian ngừng hoạt động, cả đăng nhập mới và JWT đã cấp đều nhận 401. Khi kích hoạt lại, đăng nhập thành công. Lưu thông tin nhân viên đang ngừng hoạt động giữ trạng thái và request sửa không có trường `active`. Kiểm tra thêm USER bị từ chối với 403 khi đổi trạng thái, Admin tự ngừng nhận 409 và API DELETE tương thích vẫn ngừng tài khoản thử.
- **ADMIN-EMPLOYEE-STATUS-02**. Given có hai tài khoản hoạt động và một tài khoản ngừng hoạt động ở hai phòng ban → When lọc trên Edge ở 1.205 và 375 px → Then các hàng và số đếm khớp trạng thái. Kết hợp phòng ban và từ khóa cho kết quả tương ứng, bộ lọc hiển thị trạng thái rỗng khi không khớp, Xóa lọc khôi phục danh sách đầy đủ.
- PostgreSQL thử nghiệm `127.0.0.1:55481/mui_ui_smoke` được xác minh và kiểm tra catalog của `before-employee-status.dump` trước smoke. SQL xác nhận trạng thái cuối của ba tài khoản khớp API, đồng thời mã vé, ngày ăn, trạng thái, giá và chủ sở hữu của cả ba vé thử khớp bản chụp trước thao tác. Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk. Rà diff khoảng trắng bằng `git diff --no-index --check` với bản chụp trước chỉnh sửa.

## 03/12/2026 — Thu gọn Thông tin cá nhân

- **PROFILE-UI-01**. Given nhân viên đăng nhập qua JWT → When mở Thông tin cá nhân từ menu tài khoản trên Edge ở 375 và 1.366 px → Then biểu mẫu chỉ có tên đăng nhập, họ và tên, số điện thoại, phòng ban và hai ô đổi mật khẩu. Kiểm tra DOM và ảnh chụp ở cả hai độ rộng. Lưu họ tên, điện thoại và mật khẩu thành công, tải lại thấy thông tin mới. API đăng nhập trả 401 với mật khẩu cũ và thành công với mật khẩu mới trước khi khôi phục mật khẩu của tài khoản thử.
- API và SQL cùng xác nhận hồ sơ giữ đúng email, mã nhân viên, vai trò và trạng thái tài khoản. Dùng PostgreSQL riêng tại `127.0.0.1:55481/mui_ui_smoke`, xác minh đích và kiểm tra catalog bản sao lưu `before-profile-fields.dump` trước smoke. Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk. Rà diff khoảng trắng bằng `git diff --no-index --check` với bản chụp trước sửa.

## 03/12/2026 — Viền bảng Nhân viên

- **ADMIN-UI-07**. Given quản trị viên đăng nhập bằng JWT và danh sách có kết quả → When mở Nhân viên trên Edge ở 375, 1.154 và 1.366 px → Then đường phân cách giữa số nhân viên và tiêu đề cột dày 1 px, lớp cuộn bên trong có bán kính góc 0 px và khung ngoài vẫn bo góc. Ở 375 px, cuộn ngang trong bảng hoạt động. Tìm `mui_user` cập nhật số đếm về một nhân viên và mép bảng vẫn liền. Bảng Phòng ban giữ kiểu viền hiện có.
- So sánh ảnh trước và sau tại 1.154 px. Hai tài khoản hiển thị khớp API và SQL trên PostgreSQL riêng `127.0.0.1:55481/mui_ui_smoke`. Đã xác minh đích và kiểm tra catalog bản sao lưu `before-employee-heading.dump` trước smoke. Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk. Rà diff khoảng trắng bằng `git diff --no-index --check` với bản chụp trước sửa.

## 03/12/2026 — Tích hợp Material UI

- **UI-MUI-01**. Given hai bản giao diện dùng cùng tài khoản và PostgreSQL thử nghiệm → When so sánh trên Edge ở 13 độ rộng từ 320 đến 1.600 px → Then vị trí và kích thước của thanh bên, lịch, các khung đăng ký và nút Lưu khớp giữa hai bản. Cả hai giữ cùng màu nền thanh bên và lịch. Đã xem ảnh đăng nhập, đăng ký, mua thêm và quản trị trên desktop hoặc điện thoại. Kịch bản lịch có sẵn `--calendar-ratio` thất bại ở kỳ vọng xếp ba khung tại 760 px trên cả hai bản.
- Given tài khoản nhân viên hoặc quản trị và JWT thật → When đăng nhập, đổi hiển thị mật khẩu, thao tác lịch/Hoàn tác/Lưu, xem ảnh thực đơn, tra cứu phòng, sửa hồ sơ, gửi và duyệt mua thêm → Then các luồng chạy qua API. Escape đóng hộp thoại và thực đơn trả tiêu điểm về nút mở. Khi chặn riêng API báo giá, thông báo lỗi kết nối và nút Thử lại xuất hiện, bấm Thử lại sau khi khôi phục kết nối tải được giá. API Admin trả 401 khi chưa đăng nhập và 403 với JWT nhân viên. Đã kiểm tra điều hướng và tải bảng báo cáo, trình duyệt không ghi nhận ngoại lệ JavaScript.
- PostgreSQL 18.6 thử nghiệm tại `127.0.0.1:55481/mui_ui_smoke`. Xác minh đích và kiểm tra catalog của `before-flyway.dump` trước Flyway, sau đó kiểm tra `before-browser-fixtures.dump` trước khi tạo dữ liệu thử. Flyway áp dụng 14/14 migration. SQL xác nhận hồ sơ cập nhật đúng, ảnh PNG 68 byte khớp nội dung API, yêu cầu đã duyệt phát hành một vé 25.000đ. Tổng tháng có ba vé gồm hai vé đăng ký và một vé mua thêm, API và SQL cùng trả 75.000đ.
- `mvn test` đạt 34/34. `npm run build` thành công. Vite cảnh báo chunk ứng dụng 575 kB và chunk ExcelJS 940 kB sau khi minify. Workspace thiếu `.git`, đã rà thay đổi bằng `git diff --no-index` và đối chiếu khoảng trắng với bản chụp trước sửa.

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
-
pm run build: PASS. Cảnh báo chunk JavaScript chính khoảng 827 kB và chunk ExcelJS khoảng 940 kB.
- Rà soát trực quan qua browser chưa thực hiện được vì browser access host trong phiên không khả dụng; chưa xác minh layout bằng ảnh chụp.


## Điều chỉnh lịch theo giao diện gốc (2026-11-30)

- Theo phản hồi người dùng, giữ lại bố cục lịch cũ với dải ngày lớn bên trái và lưới tháng bên phải, giới hạn khung đăng ký theo chiều rộng cũ.
- Khôi phục phân biệt màu: ngày có vé thường dùng vàng cam (#ffb91f); suất đặc biệt thứ Sáu dùng đỏ cam (#ef5538), giữ nhãn số vé và màu chú thích tương ứng. CSS màu được đặt ưu tiên để rule Ant Design không ghi đè.
-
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

## 02/12/2026 — Nhật ký backend theo ngày và PostgreSQL

- **LOG-01**. Given Logback dùng giờ Việt Nam → When mô phỏng thời điểm ngay trước và sau 00:00 → Then hai dòng được ghi đúng tệp `application-2026-12-02.log` và `application-2026-12-03.log`. Trên backend chạy thật, các dòng kết quả API và job được đối chiếu nguyên dòng giữa console và file.
- **LOG-02**. Given có tài khoản thử nghiệm USER và ADMIN → When gọi health, đăng nhập, API cá nhân, API Admin và gây lỗi truy vấn trên DB riêng → Then đối chiếu được mã `X-Request-Id`, route, mã HTTP 200/401/403/404/500 và thời lượng trong file/SQL. Edge qua Vite xác nhận đăng nhập, lịch đăng ký trên desktop/điện thoại và Tổng quan Admin. Ba mã request lấy từ trình duyệt khớp file và ba dòng SQL tương ứng. JWT, mật khẩu thử và các giá trị đánh dấu trong query, cookie, URL và header gửi vào đều vắng mặt trong console/file.
- **LOG-03**. Given job hết hạn bài bán vé chạy mỗi phút → When lượt đầu không có bài, lượt sau bị tạm thu quyền đọc bảng chợ vé, rồi khôi phục quyền và thêm một bài đã quá hạn → Then PostgreSQL và log ghi `SUCCESS` với 0, `FAILED` với loại lỗi và `SUCCESS` với 1. SQL xác nhận bài thành `EXPIRED`, vé về `AVAILABLE` và có một sự kiện hết hạn trong `audit_logs`.
- **LOG-04**. Given tạm thu quyền INSERT vào `api_request_logs` → When gọi health → Then API vẫn trả 200, console/file có cảnh báo kèm mã request và DB ghi lại được sau khi cấp lại quyền. Kiểm tra riêng với executor đầy xác nhận lời gọi ghi log trả về và file có cảnh báo kèm mã.
- PostgreSQL 18.6 thử nghiệm riêng tại `127.0.0.1:55429/meal_logging_20261202_smoke`. Xác minh catalog của `before-v14.dump` bằng `pg_restore --list` sau V13 và trước khi chạy V14. Sau V14, Flyway có 14 migration thành công và hai tài khoản thử nghiệm từ bản trước vẫn đăng nhập được. Hash của 13 file migration cũ giữ nguyên.
- `mvn.cmd test` đạt 32/32. `npm.cmd run build` thành công với cảnh báo kích thước chunk ExcelJS. Rà soát thay đổi bằng bản chụp file và `git diff --no-index --check` vì workspace thiếu `.git`.

## 02/12/2026 — Tra cứu phòng và tổng quan đặt cơm

- **MEAL-UI-01**. Given hai ngày 07/12 và 08/12 còn mở → When chọn cả hai, bỏ chọn rồi chọn lại một ngày → Then lịch cập nhật bản nháp, không hiện toast và không gửi POST. Bấm Lưu một lần trả HTTP 200, hiện thông báo thành công và tạo hai vé đúng ngày. Edge xác nhận 01/12 bị khóa, có viền đứt, lý do và con trỏ hạn chế.
- **MEAL-UI-02**. Given tài khoản có đồng nghiệp cùng phòng và có người thuộc phòng khác → When mở Tra cứu phòng cạnh ngày hoặc qua đường dẫn cũ → Then Edge desktop và 375 px hiện hộp thoại với một người Đã đặt và một người Chưa đặt. API chỉ trả phòng của phiên JWT, bỏ qua thông tin chi phí cá nhân trong phản hồi tra cứu. Yêu cầu phòng khác trả 403 và yêu cầu thiếu JWT trả 401.
- **MEAL-ADMIN-01**. Given hai phòng có vé thường ngày 02/12 và một người có cả suất thường mua thêm lẫn suất đặc biệt ngày 04/12 → When mở Quản trị từ dropdown → Then Tổng quan ngày hiện đủ hai phòng, cả trạng thái Chưa đặt, 2 suất và 50.000đ. Ngày thứ Sáu hiện 1 thường, 1 đặc biệt và 65.000đ. Tải XLSX từ Edge và đọc lại được đúng một dòng nhân viên cùng hai loại suất và 65.000đ. Sau khi lưu hai ngày trong bài thử nhân viên, chế độ tháng và SQL cùng ghi 6 suất, 165.000đ. Ở 375 px, cột phòng rộng 114 px và chỉ khung bảng cuộn ngang.
- **MEAL-ADMIN-02–03**. Given Admin dùng menu riêng → When thu gọn sidebar, chuyển Nhân viên/Phòng ban và mở biểu mẫu thêm người → Then trình duyệt xác nhận hai phần tách riêng và biểu mẫu bỏ mã nhân viên/email. API tạo tài khoản không cần mã, sửa vẫn dùng cùng mã nội bộ. Tải ảnh cho tuần 23/11 và 30/11, API trả đúng hai tuần và byte ảnh. Edge mở lại được ảnh tuần 23/11 từ danh sách.
- PostgreSQL 18.6 riêng tại `127.0.0.1:55429/meal_logging_20261202_smoke`. Kiểm tra catalog của `before-ui-smoke.dump` bằng `pg_restore --list` trước khi ghi dữ liệu thử. Flyway xác thực 14 migration. Maven đạt 32/32. Vite build thành công với cảnh báo chunk ExcelJS. Kiểm tra diff bằng bản ZIP nguồn và `git diff --no-index --check` vì workspace thiếu `.git`.
- XLSX hiện dùng các cột ngày/tháng, phòng ban, họ tên, số suất, loại suất khi có và tiền ăn. Cần mẫu chị Linh ghim để đối chiếu định dạng.

## 02/12/2026 — Kích thước nút ngày trên lịch

- **UI-23**. Given lịch tháng có vòng tròn chú thích và nút ngày có số vé → When đăng nhập bằng Edge qua Vite và xem lịch từ 320 đến 1600 px → Then nút ngày tròn, đường kính chênh tối đa 2 px so với vòng chú thích ở chín độ rộng đã thử. Lịch đủ bảy cột, không tràn. Khi chuyển sang tháng có sáu hàng, nền cao thêm đúng một hàng. Hai ảnh ở 390 và 1280 px xác nhận số ngày và dấu đếm `1–1` đọc được.
- Browser smoke `node tests/browser-smoke.mjs --calendar-ratio` qua đăng nhập JWT và API lịch tháng, không gửi yêu cầu lưu. PostgreSQL 18.6 riêng tại `127.0.0.1:55429/meal_logging_20261202_smoke` có backup `before-calendar-smoke.dump` đã kiểm tra catalog. SQL xác nhận 04/12 có một suất thường và một suất đặc biệt.
- Maven đạt 32/32. Vite build thành công với cảnh báo chunk ExcelJS. Kiểm tra diff theo từng file từ bản chụp trước khi sửa vì workspace thiếu `.git`.

## 02/12/2026 — Khoảng cách giữa thứ và ngày trên lịch

- **UI-24**. Given lịch có bảy cột → When đăng nhập trên Edge và mở lịch ở chín độ rộng từ 320 đến 1600 px → Then lưới nằm giữa nền. Tâm tên thứ và tâm ngày thẳng hàng, khoảng cách tâm theo chiều ngang và dọc chênh dưới 0,2 px. Kiểm tra ảnh ở 390 và 1280 px xác nhận dấu đếm vé vẫn đọc được. Lịch chuyển được từ năm sang sáu hàng và không tràn khung.
- `node tests/browser-smoke.mjs --calendar-ratio` đạt qua JWT và API lịch tháng. PostgreSQL riêng tại `127.0.0.1:55429/meal_logging_20261202_smoke` có backup đã kiểm tra catalog. SQL chỉ đọc xác nhận 04/12 có một suất thường và một suất đặc biệt. Maven đạt 32/32, Vite build thành công và kiểm tra diff theo bản chụp đạt.

## 02/12/2026 — Thu gọn khung lịch

- **UI-25**. Given lịch có bảy cột → When mở lịch qua Edge ở chín độ rộng từ 320 đến 1600 px → Then nền vàng có lề 12 px quanh lưới, cả khung rộng tối đa 343 px và dải tháng cao 56 px. Nút tháng trước và tháng sau tải được dữ liệu. Ảnh ở 390 và 1280 px xác nhận lịch vừa khung, đọc được dấu đếm vé và nằm cạnh Suất thứ Sáu ở bố cục hai cột.
- Maven đạt 32/32. Vite build thành công. Browser smoke dùng JWT và API lịch tháng trên PostgreSQL riêng có backup `before-compact-smoke.dump` đã kiểm tra catalog. SQL chỉ đọc xác nhận 04/12 có một suất thường và một suất đặc biệt. Rà diff theo bản chụp trước sửa.

## 02/12/2026 — Ba bảng bằng nhau trên màn Đăng ký cơm

- **UI-26**. Given màn Đăng ký cơm có ba bảng → When mở trên Edge ở 1280, 1440 và 1600 px → Then Suất thứ Sáu ở trái, lịch ở giữa và Tổng kết tháng ở phải, chiều rộng và chiều cao lệch dưới 1 px. Ở 320, 390 và 430 px, các bảng xếp dọc theo thứ tự lịch, Suất thứ Sáu, Tổng kết tháng.
- Given danh sách đơn giá dài hơn phần hiển thị → When cuộn trong danh sách ở 1280 px → Then vùng đơn giá cuộn riêng, tổng tiền vẫn hiển thị trong khung Tổng kết tháng. Kiểm tra năm và sáu hàng ngày, căn cột, dấu đếm và điều hướng tháng đều đạt.
- Maven đạt 32/32, Vite build và Edge smoke qua JWT/API đạt. PostgreSQL 18.6 riêng tại `127.0.0.1:55429/meal_logging_20261202_smoke` có backup `before-layout-smoke.dump` đã kiểm tra catalog. SQL chỉ đọc khớp giao diện với 4 ngày ăn, 5 vé và 140.000đ. Rà diff theo bản chụp trước sửa.

## 02/12/2026 — Thu hẹp bố cục đăng ký theo hai bước

- **UI-27**. Given ba bảng ngang bằng nhau → When thu khung nhìn Edge từ 1600 px qua các mức trung gian → Then Suất thứ Sáu và lịch vẫn cùng hàng ở 1100, 1000, 901 và 900 px. Tổng kết tháng chuyển xuống và khớp cả mép trái lẫn mép phải của hai bảng trên. Cặp 901/900 px đạt cả ở chiều cao 800 px có thanh cuộn.
- Given vùng nội dung hẹp hơn → When thử 760, 650, 430, 390 và 320 px → Then lịch, Suất thứ Sáu và Tổng kết tháng xếp dọc theo thứ tự đó. Chiều rộng và chiều cao của ba khung lệch dưới 1 px. Đơn giá có thể cuộn riêng và tổng tiền hiển thị.
- `node tests/browser-smoke.mjs --calendar-ratio` đạt ở 13 độ rộng qua JWT và API lịch tháng. PostgreSQL riêng có backup `before-responsive-smoke.dump` đã kiểm tra catalog. SQL chỉ đọc khớp 4 ngày, 5 vé, 140.000đ. Maven đạt 32/32, Vite build thành công và diff kiểm tra theo bản chụp trước sửa.

## 02/12/2026 — Bố cục Quản trị và thanh tìm nhân viên

- **ADMIN-UI-01**. Given admin đăng nhập trên Edge qua JWT → When mở chín mục ở 375 và 1366 px → Then cả 18 lượt hiển thị dữ liệu và trang không tràn ngang. Khi chặn API lấy danh sách nhân viên, trang hiện lỗi và nút Thử lại. Bỏ chặn rồi bấm Thử lại tải lại được danh sách.
- **ADMIN-UI-02**. Given có dữ liệu thử → When dùng các thao tác trên trang → Then thêm và sửa phòng ban, tạo nhân viên, xem ảnh tuần 23/11, tải ảnh tuần 16/11, lưu giá vé thường 26.000đ từ 14/12 và lưu quy định đều thành công. Lịch sử trao đổi chuyển được giữa giao dịch hoàn tất và nhật ký. API duyệt và từ chối đều trả 200. SQL ghi yêu cầu số 2 là `APPROVED` với một vé và số 3 là `REJECTED` với không vé. Giờ chốt đã được trả về 12:00 sau bài thử.
- **ADMIN-UI-03**. Given mở Đối soát chi tiết → When xem bảng, bung biểu đồ, chọn ngày 02/12 và xem vé của một nhân viên → Then bảng nằm trên biểu đồ, bộ lọc ngày và danh sách vé hoạt động. Edge tải được tệp báo cáo XLSX. SQL và giao diện cùng ghi ngày 02/12 có 2 vé, 50.000đ và tháng 12 có 7 vé, 190.000đ.
- **ADMIN-UI-04**. Given mở Nhân viên ở 375 và 1366 px → When tìm theo tên hoặc tài khoản, chọn phòng ban và xóa bộ lọc → Then ô tìm liền với nút Tìm kiếm, kết quả khớp bộ lọc và có thông báo khi không tìm thấy. Nút Import Excel cạnh nút Thêm nhân viên, hai nút cùng màu và chiều cao. Hộp thoại vừa màn hình 375 px, tải được tệp mẫu và đọc lại được tiêu đề. Edge xem trước một dòng hợp lệ, gửi API nhập trả 201 và thấy nhân viên mới trong danh sách. SQL xác nhận tài khoản nhập và tài khoản tạo tay cùng thuộc phòng thử.
- PostgreSQL 18.6 thử riêng ở `127.0.0.1:55429/meal_logging_20261202_smoke` có backup `before-admin-workspace.dump` đã kiểm tra bằng `pg_restore --list` trước khi thử. Maven đạt 32/32 và Vite build thành công với cảnh báo kích thước chunk ExcelJS. Kiểm tra toàn bộ diff theo bản chụp trước sửa bằng `git diff --no-index --check` do workspace thiếu `.git`.

## 02/12/2026 — Hết hạn yêu cầu mua thêm vé

- **PURCHASE-EXP-01**. Given yêu cầu còn chờ → When kiểm thử với đồng hồ cố định ở 23:59:59 và 00:00 theo giờ Việt Nam → Then chỉ mốc 00:00 chuyển sang `REJECTED`. Trên PostgreSQL, job tự từ chối hai yêu cầu của ngày hiện tại và ngày đã qua trước khi gọi API danh sách. Lần chạy kế tiếp ghi 0. SQL xác nhận mỗi yêu cầu hết hạn có một dòng `REJECT_PURCHASE` của hệ thống, có giờ xử lý và không sinh vé. Yêu cầu tương lai còn chờ, và dữ liệu yêu cầu đã xử lý giữ nguyên.
- **PURCHASE-EXP-02**. Given chưa đến lượt chạy của job → When gọi API duyệt quá hạn, sau đó mở lịch sử nhân viên hoặc danh sách quản trị → Then PATCH trả 409 và các API danh sách cập nhật được trạng thái. API lịch sử nhân viên chỉ cập nhật yêu cầu của tài khoản đó. Báo giá và gửi cho hôm nay trả 400. Edge ở 375 px hiển thị yêu cầu hết hạn là Từ chối và chặn hôm nay. Edge ở 1366 px thấy yêu cầu hết hạn trong bộ lọc Từ chối. Gửi và duyệt yêu cầu ngày mai qua giao diện thành công, SQL xác nhận phát hành đúng một vé.
- PostgreSQL 18.6 thử riêng ở `127.0.0.1:55429/meal_logging_20261202_smoke`, đã kiểm tra bản `before-purchase-expiry.dump` bằng `pg_restore --list` trước khi thêm dữ liệu thử. Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk ExcelJS. Rà diff bằng `git diff --no-index --check` đối chiếu bản chụp trước sửa.

## 02/12/2026 — Nút Thực đơn và thanh đầu trang Quản trị

- **ADMIN-UI-05**. Given admin đã đăng nhập và mở ảnh thực đơn của tuần 16/11 → When kiểm tra Edge ở 1920, 375 và 320 px → Then hai nút Tuần này và Chọn ảnh cùng hàng, cùng màu nền, viền và chiều cao. Logo và nhóm avatar cách hai mép 24 px trên desktop, 14 px trên điện thoại, trang không tràn ngang. Menu avatar vẫn mở và quay về được màn Đăng ký cơm.
- Given đang xem tuần 16/11 → When bấm Chọn ảnh, chọn PNG rồi bấm Tuần này → Then bộ chọn tệp mở, ảnh xem trước xuất hiện và tuần được đưa về 30/11. API qua JWT đọc được ảnh các tuần. SQL so sánh ba tuần và mã băm nội dung ảnh trước và sau, kết quả khớp. PostgreSQL riêng có backup `before-menu-toolbar.dump` đã kiểm tra catalog.
- Maven đạt 34/34, Vite build thành công với cảnh báo kích thước chunk ExcelJS. Rà diff theo bản chụp trước sửa bằng `git diff --no-index --check`.

## 02/12/2026 — Thanh bên và điều hướng SPA

- **NAV-01**. Given đăng nhập bằng tài khoản nhân viên hoặc quản trị → When chuyển mục trên Edge và dùng Back → Then URL, nội dung và mục đang xem khớp nhau. 14 lượt bấm liên kết bao phủ các mục của hai khu vực. Đối chiếu DOM xác nhận tài liệu, header và thanh bên giữ cùng phần tử khi chuyển trong khu vực. Link trực tiếp đến Mua thêm vé và Thực đơn tải đúng màn hình. Menu avatar vào được Quản trị và quay về Đăng ký cơm. Tài khoản nhân viên không thấy mục Quản trị và được chuyển về Đăng ký cơm nếu mở link Quản trị trực tiếp.
- **NAV-02**. Given thanh bên đang mở ở 1920 hoặc 820 px → When dùng phím cách tại nút Thu gọn rồi bấm một biểu tượng hoặc khoảng trống cuối dải → Then dải rộng 72 px, có dấu ở biểu tượng hiện tại, mở lại được mà giữ nguyên URL. Focus chuyển qua lại giữa nút Thu gọn và dải. Ở 760 và 375 px, nút menu mở danh sách dọc, danh sách đóng khi chọn mục và trang không bị tràn ngang. Hai khu vực có cùng màu thanh bên và header đều cách hai mép 24 px ở 1920 px.
- Edge dùng API thật qua JWT trên PostgreSQL 18.6 thử riêng, có bản `before-shared-spa.dump` đã kiểm tra catalog. SQL trước và sau khớp với 2 vé, 50.000đ ngày 02/12 và 8 vé, 215.000đ trong tháng. Số tài khoản và số tuần thực đơn giữ nguyên. Maven đạt 34/34 và Vite build thành công với cảnh báo chunk ExcelJS. Diff đối chiếu bản chụp trước sửa.

## 02/12/2026 — Bỏ nhãn cuối thanh menu

- **NAV-03**. Given đăng nhập bằng tài khoản nhân viên hoặc quản trị → When mở thanh bên trên Edge → Then DOM của cả hai menu không còn nhãn khu vực ở cuối. Chạy lại 14 lượt chuyển mục, thu gọn, mở lại và dùng menu màn hình nhỏ ở 375, 760, 820 và 1920 px đều đạt.
- PostgreSQL riêng có backup `before-menu-footer.dump` đã kiểm tra catalog. Đối soát số vé, tiền ăn, tài khoản và thực đơn trước và sau khớp. Maven đạt 34/34, Vite build thành công và diff kiểm tra theo bản chụp trước sửa.

## 02/12/2026 — Căn tiêu đề các màn Quản trị

- **ADMIN-UI-06**. Given đăng nhập Quản trị → When mở chín màn trên Edge ở 375, 820 và 1920 px, gồm cả lúc thu gọn thanh bên → Then mép trái tiêu đề và khung nội dung tương ứng lệch 0 px trong 36 lần đo. Tổng quan khớp bộ lọc, thẻ thống kê và bảng. Thực đơn khớp khung Thực đơn đã lưu.
- Browser smoke dùng JWT và PostgreSQL thử riêng có backup `before-admin-title.dump` đã kiểm tra catalog. SQL xác nhận các tổng vé, tiền, số tài khoản và số tuần thực đơn khớp trước và sau. Maven đạt 34/34, Vite build thành công và diff kiểm tra theo bản chụp trước sửa.

## 02/12/2026 — Header và khung đăng nhập

- **LOGIN-UI-01**. Given mở trang Đăng nhập trên Edge → When đo chín độ rộng từ 320 đến 1920 px → Then tiêu đề nhận diện vừa một dòng, biểu tượng và nhãn nội bộ nằm giữa khung. Header có logo về phía trái và không có liên kết Đăng nhập. Biểu mẫu vẫn có nút Đăng nhập.
- When thử hiện và ẩn mật khẩu, đăng nhập lần lượt bằng tài khoản nhân viên và quản trị, sau đó mở Quản trị → Then API đăng nhập trả 200 cho cả hai tài khoản và dùng cùng phần tử header với kích thước và vị trí logo khớp. SQL đối soát dữ liệu trước và sau trên PostgreSQL riêng có backup `before-login-header.dump`. Maven đạt 34/34, Vite build thành công và diff kiểm tra theo bản chụp trước sửa.

## 02/12/2026 — Cảnh báo kiểu trong test hết hạn vé

- Given Mockito trả về hai `List<TicketPurchase>` theo thứ tự qua `thenReturn` → When biên dịch bản trước và sau với `javac -Xlint:unchecked -Werror` → Then bản trước tái hiện cảnh báo tạo mảng generic và bản sửa biên dịch thành công. Test vẫn kiểm tra hai lần chạy chỉ tạo một bản ghi nhật ký. Maven đạt 34/34 và Vite build thành công. Edge đăng nhập bằng hai loại tài khoản qua JWT. SQL đối soát trước và sau khớp trên PostgreSQL riêng có backup `before-mockito-warning.dump` đã kiểm tra catalog. Diff kiểm tra theo bản chụp trước sửa.

## 02/12/2026 — Căn giữa nội dung đầu khung đăng nhập

- **LOGIN-UI-02**. Given mở trang Đăng nhập trên Edge → When đo chín độ rộng từ 320 đến 1920 px → Then nhãn nội bộ được bỏ, tiêu đề nằm một dòng phía trên biểu tượng và cả hai căn giữa khung xanh. Tiêu đề và hướng dẫn đăng nhập căn giữa khung biểu mẫu, độ lệch đo được dưới 0,01 px. Thử đăng nhập nhân viên và quản trị qua API JWT thành công, SQL trước và sau khớp trên PostgreSQL riêng có backup `before-login-center.dump`. Maven đạt 34/34, Vite build thành công và diff kiểm tra theo bản chụp trước sửa.

## 02/12/2026 — Căn hàng tiêu đề và biểu tượng đăng nhập

- **LOGIN-UI-03**. Given mở trang Đăng nhập trên Edge → When đo chín độ rộng từ 320 đến 1920 px → Then tên hệ thống và biểu tượng cùng hàng, vừa khung. Khi hai khung đặt cạnh nhau, hàng đó ngang tâm tiêu đề Đăng nhập với độ lệch dưới 0,01 px. Đăng nhập nhân viên và quản trị qua JWT thành công. SQL trước/sau khớp trên PostgreSQL riêng có backup `before-login-row.dump`. Maven đạt 34/34, Vite build thành công và diff kiểm tra theo bản chụp trước sửa.

## 07/12/2026 — Hộp thoại chọn suất thứ Sáu

- **UI-30**. Given nhân viên đăng nhập và bấm ô thứ Sáu còn hạn → When mở hộp thoại trên Edge → Then tiêu đề hiển thị ngày đã bấm và mỗi nút hiển thị giá của loại suất tương ứng. Escape đóng hộp thoại và trả focus về ô thứ Sáu, tổng tiền giữ nguyên. Chọn thường, đổi sang đặc biệt, bỏ chọn và hoàn tác cập nhật bản nháp. Nút thực đơn chuyển đúng ngày sang hộp thoại ảnh tuần. Ô đã khóa giữ trạng thái khóa, ngày làm việc khác tiếp tục chọn trực tiếp.
- `--calendar-ratio` đạt ở 13 độ rộng, kiểm tra cả tháng 5 và 6 hàng. Đo trước và sau ở 15 độ rộng từ 320 đến 1920 px, kích thước lịch và tổng kết chênh dưới 0,01 px. Hai khung căn giữa khi đặt cạnh nhau hoặc xếp dọc. `--calendar-rates` đạt khi lịch trống và khi có vé đã lưu. Hộp thoại căn giữa ở 320, 375 và 430 px.
- PostgreSQL 18.6 riêng tại `127.0.0.1:55507/meal_friday_popup_smoke` có backup trước migration và backup `before-friday-workflow.dump` trước các thao tác thử, cả hai đã đọc được bằng `pg_restore --list`. API qua JWT và SQL khớp hai vé đặc biệt ngày 11 và 18/12, mỗi vé 40.000đ, tổng 80.000đ.
- Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk. Rà diff với bản chụp trước sửa do workspace thiếu metadata Git.
- Lần khởi động đầu dùng cấu hình local mặc định và đã dừng khi phát hiện. Flyway báo schema đã ở V14. Tác vụ nền có thể đã ghi nhật ký vận hành và báo ảnh hưởng 0 bản ghi nghiệp vụ. Các ca đăng nhập và lưu vé chạy trên PostgreSQL thử riêng đã xác minh.

## 07/12/2026 — Chuyển câu nhắc xuống nút Lưu đăng ký

- **UI-31**. Given nhân viên mở màn Đăng ký cơm → When bấm ô thứ Sáu còn hạn trên Edge → Then hộp thoại chỉ có thông tin và thao tác chọn suất. Kiểm tra DOM tại 1366 và 430 px xác nhận câu “Nhấn Lưu đăng ký để xác nhận.” xuất hiện một lần ngay dưới nút lưu. Bấm Xem thực đơn từ Tổng kết tháng mở hộp thoại và hiện thông báo chưa có thực đơn của tuần thử.
- `--calendar-rates` và `--calendar-ratio` đạt trên bản build Vite. PostgreSQL riêng tại `127.0.0.1:55507/meal_friday_popup_smoke` có bản `before-friday-copy.dump` đã kiểm tra bằng `pg_restore --list`. Sau khi lưu thêm suất đặc biệt ngày 25/12, API và SQL cùng ghi nhận ba vé đặc biệt, tổng 120.000đ. Maven đạt 34/34. Vite build thành công với cảnh báo kích thước chunk. Rà diff theo bản chụp trước sửa.
