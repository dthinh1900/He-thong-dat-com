# Công việc và test gate

Trạng thái: TODO → IN_PROGRESS → RED → GREEN → VERIFIED, hoặc BLOCKED. Gate thực nghiệm ghi tại [docs/verification.md](docs/verification.md). Chi tiết UC xem [spec](spec.md).

| ID | Phụ thuộc | Phạm vi | Given / When / Then | Lệnh/kết quả kỳ vọng | Trạng thái |
|---|---|---|---|---|---|
| P0 | — | Kiểm kê route, repo, docs và cấu hình | Cây có thay đổi → xem diff và references → giữ các luồng có requirement | git status/diff, rg, Maven/npm baseline | VERIFIED |
| P1 | P0 | Backup, DB local, Flyway, seed | DB loopback đúng schema → seed lặp lại → giữ account/giá cũ | PostgreSQL read-only, pg_dump/pg_restore, seed runner | VERIFIED |
| G1 | P1 | U01/U02/A01/A06 | Active user → login/profile; user gọi admin → 403; admin CRUD/import → đọc lại người dùng thật | Maven, HTTP 401/403/409, API, browser | VERIFIED |
| G2 | P1 | U03/U04/U06/A04 | Biên 14:45 và giao năm → quyền, giá và trạng thái đúng; Admin từ ngày mai | Maven fixed-clock, API, chọn tất cả trên browser | VERIFIED |
| G3 | P1 | U05/A05 | Admin upload ảnh tuần → User đọc đúng ảnh; ảnh sai bị từ chối | API multipart, byte comparison, browser popup | VERIFIED |
| G4 | G2 | U07–U09/A07 | Pending → duyệt/từ chối; bài nhiều vé → mua từng phần/hai buyer đồng thời/hủy còn dư; roster đúng tổng | JUnit, HTTP concurrent, SQL, browser cả hai mode | VERIFIED |
| G5 | G4 | A02/A03/A08 | Vé nhiều loại/nguồn → drill-down, export → khớp DB theo chủ hiện tại | Maven, browser detail, kiểm tra XLSX và SQL | VERIFIED |
| P4 | G1–G5 | Regression, cleanup và handoff | Mock/API → cùng UI; desktop/mobile; build → API origin trực tiếp | Maven package, Vite build/preview, browser 320/375/430 và desktop, git diff --check | VERIFIED local |

Docker build, onboarding trên máy sạch và smoke trên hosting nằm ngoài gate đã chạy local. Bằng chứng và giới hạn xem [biên bản](docs/verification.md).

| ID | Given / When / Then | Trạng thái |
|---|---|---|
| UI-01 | Có lịch và dữ liệu tra cứu → mở ở 1280/1366/1440 px → khung giữa với hai tab như fork, mỗi lần hiển thị một khu vực. Ở 320/375/430 px → bấm nút điều hướng → chọn mục trong danh sách dọc. | VERIFIED API và Mock |
| UI-02 | Có tài khoản Admin → mở quản trị ở 375 px → chọn trang và mục giao dịch bằng menu dọc. Có tài khoản nhân viên → mở lịch hoặc đường dẫn `/thuc-don` → cùng xem và đóng popup trong lịch. | VERIFIED API và Mock |
| SQL-01 | Tháng có giá đổi giữa kỳ → đọc lịch → một truy vấn giá, biên hiệu lực đúng và không đổi snapshot. So sánh SELECT trực tiếp và stored function bằng EXPLAIN local. | VERIFIED |
| QA-02 | Dữ liệu fixture có backup → dùng trình duyệt và bộ API smoke → đọc lại trạng thái vé, giá và người sở hữu qua PostgreSQL. | VERIFIED local |
| DOC-01 | Người dùng mới → đọc README → tìm được hướng dẫn sử dụng, cài local và triển khai. | VERIFIED |
| GIT-01 | Có repo `Mur1701/he-thong-dat-com` và người dùng yêu cầu `ver2` → kiểm tra nội dung phát hành → push nhánh `ver2`. | Đích đã xác minh |
| PRICE-01 | DB có giá 30.000đ/50.000đ → chạy V5–V6 → giá hiện hành và tương lai 25.000đ/40.000đ cùng dữ liệu lịch sử. Admin lưu giá từ hôm nay hoặc một mốc xen giữa → đọc đúng các kỳ giá và giữ số tiền đã phát hành. | VERIFIED local |
| FRIDAY-01 | Thứ Sáu còn hạn → chọn hoặc đổi suất trước 14:45 thứ Năm → lưu và mở lại đúng loại/giá. Từ 14:45 hoặc chọn ngày khác thứ Sáu → API từ chối. | VERIFIED local |
| MENU-01 | Admin có JWT → tải ảnh → backend khởi động lại → tài khoản nhân viên đọc đúng ảnh tuần từ PostgreSQL. | VERIFIED local |
| PRICE-02 | Có giá hiệu lực và đơn cũ → mở Mua thêm → báo giá trùng lịch, lịch sử giữ số tiền lúc gửi. Giá đổi sau khi xem → gửi giá cũ → 409 và có thể tải lại. | VERIFIED local |
| UI-03 | Các phòng có độ dài mã và tên khác nhau → mở bảng nhân viên và đăng ký → cột thẳng hàng, nội dung dài xuống dòng, bảng cuộn trong khung trên điện thoại. | VERIFIED API và Mock |
| PRICE-03 | Vé đăng ký khả dụng còn giá cũ, giá hiệu lực là 25.000đ/40.000đ → áp dụng V7, mở lịch → một suất thường 25.000đ, hai thường 50.000đ, thường và đặc biệt 65.000đ. Lưu và tải lại giữ tổng, vé mua thêm và lịch sử giữ số tiền đã ghi. | VERIFIED local |
| UI-04 | Có thứ Sáu còn được chọn → mở lịch desktop → ghi chú ghim bên phải. Trên điện thoại, ghi chú vừa màn hình và nằm trước nút lưu. | VERIFIED API và Mock |
| RELEASE-01 | Backend/DB thật có sẵn → mở FE và đăng nhập → dùng API JWT. Backend mất kết nối → hiển thị lỗi. DB trống và có cấu hình cấp Admin → chỉ tạo quản trị viên đã khai báo. | VERIFIED local |
| V3-01 | Có vé của nhiều người và nhiều trạng thái → người dùng chọn tháng trong Hồ sơ → chỉ xem vé do mình sở hữu, tổng lấy giá lưu trên vé hợp lệ. | VERIFIED local |
| V3-02 | Có vé hợp lệ, yêu cầu chờ và báo bếp đã ghi → Admin mở Tổng quan → thấy việc cần làm và chênh lệch từng loại suất. Người dùng gọi API báo bếp → 403. | VERIFIED local |
| V3-03 | Người dùng và Admin mở menu tài khoản → các mục công việc thường dùng nằm trước Hồ sơ và Đăng xuất. | VERIFIED local |
| STRUCT-02 | Cùng dữ liệu PostgreSQL → mở các mục quản trị trên bản trước và sau khi chia nhỏ → DOM các màn đã đối chiếu và CSS khớp. Controller gọi interface → đọc đúng dữ liệu, ghi báo bếp, đăng ký và mua thêm thành công. | VERIFIED local |
| STRUCT-03 | Cùng dữ liệu → mở đăng ký, hồ sơ, mua thêm, chợ vé và báo cáo trước/sau khi tách → giữ route, bố cục và kết quả API. Domain và use case → thử với adapter thật và giả → hướng phụ thuộc đi vào lớp application. | VERIFIED local |
| STRUCT-04 | Đăng ký, mua thêm, chuyển nhượng, nhân sự, thực đơn, giá và báo cáo gọi qua interface → chạy cùng dữ liệu → giữ API, giao diện, transaction và Flyway. Core biên dịch độc lập với Spring và JPA. | VERIFIED local |
| UI-05 | Người dùng đã đăng nhập → mở Thông tin cá nhân hoặc Đối soát trên desktop và điện thoại → chỉ thấy mục đã chọn, mở Đối soát qua liên kết cũ, giữ bản nháp và bộ lọc tháng khi chuyển mục. | VERIFIED local |
| UI-06 | Có vé tự hủy, Admin hủy và vé còn hiệu lực cùng ngày → mở lịch, dấu × hoặc nút Vé đã hủy → thấy nguồn, thời điểm, lý do nếu có và giá cũ, tổng chỉ tính vé hợp lệ. Đăng ký lại được khi còn hạn. Đối chiếu kiểu chữ trên các màn chính desktop và mobile. | VERIFIED local |
| UI-07 | Admin đổi và lưu hai giờ chốt → mở lại lịch → hiện hai mốc từ PostgreSQL và ngày mai dùng đúng hạn theo thao tác. Mở hai biểu đồ → chỉ thấy cột thứ Hai đến thứ Sáu, tổng và bộ lọc còn đúng. Menu tài khoản → một lối vào Thông tin cá nhân, mở Đối soát bằng tab hoặc liên kết cũ. | VERIFIED local |
| UI-08 | Chọn hoặc bỏ chọn → tải lại trước khi lưu → DB và màu đã đăng ký giữ như cũ. Lưu bỏ chọn trước hạn → ngày trở về chưa đăng ký, không có dấu ×. Tại hạn → lưu bỏ chọn bị chặn. Khi Admin hủy vé đã khóa → xuất hiện dấu ×, lý do và thời điểm. | VERIFIED local |
| UI-09 | Nhân viên mở lịch đăng ký trên desktop và điện thoại → chú thích rõ trạng thái, lịch chia dải ngày và lưới tháng với ô tròn; chọn ngày → dải ngày và dấu xác nhận theo bản nháp, lưu vẫn theo luồng hiện tại. | BLOCKED: browser host unavailable |
| UI-10 | Người dùng đăng nhập → chức năng user hiện trong thanh bên trái; avatar mở đúng hai mục; chỉ ADMIN thấy nút Quản trị cạnh avatar. | BLOCKED: browser host unavailable |
| UI-11 | Sidebar không lặp menu thực đơn; màn đăng ký desktop đặt Suất thứ Sáu bên phải lịch và Tổng kết tháng bên dưới; điện thoại xếp lần lượt lịch, Suất thứ Sáu, Tổng kết tháng. | BLOCKED: browser host unavailable |
| UI-12 | Desktop căn bằng chiều cao lịch và panel thứ Sáu; Tổng kết tháng nhóm ngày ăn, vé, đơn giá và tiền theo thứ tự rõ; responsive giữ thứ bậc. | BLOCKED: browser host unavailable |
| UI-13 | Tổng kết tháng có hàng tiêu đề/nút thao tác cân đối, thẻ số liệu cùng nhịp, tổng tiền không ngắt dòng; điện thoại xếp lại dễ đọc. | BLOCKED: browser host unavailable |
| UI-14 | Nút Lưu đăng ký căn giữa cả khi có trạng thái bản nháp; nút cạnh avatar chỉ ADMIN nhìn thấy, đổi thành Về màn hình user tại route quản trị và dẫn đến Đăng ký cơm. | BLOCKED: browser host unavailable |
| UI-15 | Đồng bộ thiết kế chung trên đăng nhập, user, tickets, hồ sơ, Admin và báo cáo; form/table/card/nav responsive; giữ nguyên API và luồng. | BLOCKED: browser host unavailable |
| UI-16 | Lịch đăng ký hiển thị số tháng lớn; nhãn dưới dùng tháng tiếng Anh viết hoa và năm, giữ đánh dấu ngày chọn trên lưới. | BLOCKED: browser host unavailable |
| UI-17 | Khung lịch và màn đăng ký co giãn trên laptop/điện thoại; calendar board thay đổi kích thước tổng thể, lưới ô ngày vuông và không tràn. | BLOCKED: browser host unavailable |
| UI-18 | Khi cột lịch hẹp, dải vàng chuyển thành hàng ngang phía trên lưới và toàn bộ lưới tận dụng bề rộng bảng. | BLOCKED: browser host unavailable |
| UI-19 | Bảy cột thứ/ngày có khoảng cách ngang gọn, giữ cùng trục và căn giữa trong phần nền lịch. | BLOCKED: browser host unavailable |
| UI-20 | Ô ngày, cỡ chữ và dải ngày tỷ lệ theo chiều rộng bảng; bảng vừa nội dung, không còn khoảng trống trên lưới. | BLOCKED: browser host unavailable |
| UI-21 | Các màn hình user ngoài Đăng ký cơm dùng rộng vùng nội dung sau sidebar trên desktop, có lề responsive và không tràn trên điện thoại. | BLOCKED: browser host unavailable |
| UI-22 | Tổng kết tháng liệt kê từng đơn giá theo loại suất và ngày hiệu lực; đổi giá giữa tháng tạo dòng mới, không đổi cách tính tổng tiền theo vé. | BLOCKED: browser host unavailable |
| PRICE-04 | Hai vé thường còn khả dụng ngày 01/12 và 02/12 đang ghi 25.000đ, giá hiệu lực từ 30/11 là 30.000đ → chạy V13 và tải lịch → SQL, API và giao diện cho thấy tổng 60.000đ, giữ giá các vé ngoài phạm vi và vé có lịch sử cần bảo toàn. | VERIFIED local |
| PRICE-05 | Có vé đăng ký tháng trước lúc Admin đổi giá → lưu thêm hoặc sửa mốc giá → cập nhật đúng loại và kỳ, vé đăng ký sau dùng cùng mức, lịch và báo cáo khớp SQL. | VERIFIED local |
| PRICE-06 | Có vé đăng ký, vé mua thêm đã duyệt, yêu cầu chờ duyệt và vé nhận chuyển nhượng → lưu giá 50.000đ từ 01/12 → các vé hợp lệ trong kỳ và vé phát hành sau tính 50.000đ, lịch và báo cáo khớp SQL. | VERIFIED local |
| PRICE-07 | Admin mở form ngày 01/12 → lưu giá ngày 02/12 → API chỉ nhận ngày 02/12, giữ giá vé hôm nay và mốc sau, cập nhật tổng các vé trong kỳ từ ngày mai. | VERIFIED local |
| PRICE-08 | Hôm nay là 01/12 → mở form hoặc gửi yêu cầu lưu giá → chặn 01/12 và 02/12, nhận 03/12 và các ngày muộn hơn, cập nhật tổng vé theo đúng kỳ giá đã lưu. | VERIFIED local |
| PRICE-09 | Hôm nay là 01/12 → mở form hoặc gửi yêu cầu lưu giá → chặn 01/12 trở về trước, nhận 02/12 và các mốc muộn hơn, cập nhật tổng vé theo đúng kỳ giá đã lưu. | VERIFIED local |
| UI-23 | Xem lịch ở các độ rộng và đổi từ tháng 5 sang 6 hàng → ô ngày tròn gần bằng vòng chú thích, dấu đếm đọc được, nền cao theo lưới và đủ bảy cột khi bố cục đổi. | VERIFIED local |
| LOG-01–04 | Đối chiếu console và file theo ngày, HTTP qua JWT, kết quả scheduler và lỗi ghi PostgreSQL. | VERIFIED local |
| MEAL-UI / MEAL-ADMIN | Tra cứu nội bộ phòng, lịch bản nháp, tổng quan Admin ngày/tháng, Excel, tài khoản và thực đơn nhiều tuần. | VERIFIED local với định dạng Excel hiện tại |
| UI-24 | Lưới thứ và ngày nằm giữa nền lịch, căn chung bảy cột với khoảng cách hàng/cột đều, vừa khung trên điện thoại. | VERIFIED local |
| UI-25 | Nền vàng và dải tháng ôm theo chiều rộng lưới, dải tháng thấp hơn, hai nút đổi tháng vẫn dùng được và lịch vừa khung điện thoại. | VERIFIED local |
| UI-26 | Desktop đủ chỗ xếp Suất thứ Sáu, lịch, Tổng kết tháng từ trái sang phải và cùng kích thước. Điện thoại xếp dọc. Nội dung dài ở hai bảng bên cuộn riêng. | VERIFIED local |
| UI-27 | Thu hẹp vùng nội dung → Tổng kết tháng xuống trước và phủ cả hai cột. Hẹp hơn → lịch, Suất thứ Sáu, Tổng kết tháng xếp dọc và bằng kích thước. | VERIFIED local |
| UI-28 | Dùng ảnh nền riêng cho khu vực nhân viên. Kiểm tra các màn, ảnh dự phòng và phân biệt với ảnh đăng nhập. | VERIFIED local |
| UI-29 | Giảm lớp phủ ngoài khung, làm nền khung trắng bán trong suốt và làm mờ ảnh phía sau. Kiểm tra lịch và biểu mẫu trên máy tính và điện thoại. | VERIFIED local |
| UI-30 | Bấm ô thứ Sáu còn hạn → chọn, đổi hoặc bỏ chọn suất qua hộp thoại → cập nhật bản nháp và lưu qua API. Đóng hộp thoại giữ bản nháp; hai khung lịch và tổng kết giữ kích thước và căn giữa. | VERIFIED local |
| UI-31 | Mở hộp thoại thứ Sáu → thấy thông tin và thao tác chọn suất. Câu nhắc xác nhận nằm dưới nút lưu, thực đơn mở từ Tổng kết tháng. | VERIFIED local |
| USER-UI-01 | Đồng bộ thanh bên, tiêu đề và thẻ của bốn màn nhân viên với Quản trị. Giữ ảnh nền món ăn và đối chiếu bố cục lịch trên desktop và điện thoại. | VERIFIED local |
| WARM-UI-01 | Kiểm tra nền kem và bề mặt trắng ở chín màn Quản trị. Đối chiếu thanh đầu trang, thanh bên, tìm kiếm và bộ lọc với bản trước khi sửa. | VERIFIED local |
| WARM-UI-02 | Kiểm tra ảnh nền, độ đặc của thẻ và lịch ở bốn màn nhân viên. Đối chiếu bố cục Đăng nhập ở desktop và điện thoại. | VERIFIED local |
| ADMIN-BG-01 | Kiểm tra nền xanh lam của Quản trị trên máy tính và điện thoại, độ rõ của bảng và bộ lọc, và phạm vi áp dụng theo khu vực. | VERIFIED local |
| ADMIN-OVERVIEW-TITLE-01 | Kiểm tra điểm nhấn tiêu đề Tổng quan đặt cơm, độ thẳng hàng với bộ lọc và phạm vi áp dụng. | VERIFIED local |
| ADMIN-TITLE-02 | Kiểm tra dải nền xanh navy phủ hết tiêu đề, chữ trắng và độ thẳng hàng ở chín mục Quản trị. | VERIFIED local |
| ADMIN-NAV-02 | Kiểm tra thanh cuộn ẩn trong menu Quản trị, thao tác cuộn và điều hướng bằng bàn phím. | VERIFIED local |
| ADMIN-NAV-03 | Kiểm tra nút tròn thu gọn Sidebar, hai hướng chevron, tooltip, bàn phím và bố cục đối chiếu. | VERIFIED local |
| ADMIN-NAV-04 | Đo nút vắt mép Sidebar, thử bấm phần nhô ra và đối chiếu bố cục khi thu gọn, mở rộng và cuộn. | Thay bằng NAV-BRAND-01 |
| NAV-BRAND-01 | Kiểm tra nút cạnh logo VP ở cả hai trạng thái thanh bên, thao tác bàn phím, cuộn và menu điện thoại. | VERIFIED local |
| ADMIN-HEADER-01 | Kiểm tra Page Header dùng chung, họa tiết SVG và biểu tượng riêng của chín mục Quản trị trên máy tính và điện thoại. | VERIFIED local |
| ADMIN-OVERVIEW-MODE-01 | Kiểm tra viền cụm lọc, màu nền vàng cam của nút đang chọn và chuyển đổi Theo ngày, Theo tháng giữ đúng dữ liệu. | VERIFIED local |
| ADMIN-POLISH-01 | Căn giữa biểu mẫu thời hạn và kiểm tra kích thước cùng giá trị giờ ở bảy độ rộng. | VERIFIED local |
| ADMIN-POLISH-02 | Kiểm tra hai thẻ Tổng số suất và Tổng tiền, dữ liệu theo ngày/tháng và xuất Excel. | VERIFIED local |
| NAV-MOTION-01 | Đo chuyển động đồng bộ của thanh bên và nội dung. Kiểm tra đóng/mở menu trên điện thoại, Escape và tùy chọn giảm chuyển động. | VERIFIED local |
| VIEW-MOTION-01 | Kiểm tra nội dung hiện rõ và trượt lên khi chuyển màn Quản trị và Nhân viên, Back, bộ lọc, hộp thoại và giảm chuyển động. | VERIFIED local |
| VIEW-DATA-01 | Kiểm tra dữ liệu tải nền, chuyển màn khi đã tải, đổi bộ lọc, hết hạn, thử lại và tách phiên giữa hai khu vực. | VERIFIED local |
| ADMIN-COLOR-01 | Kiểm tra màu vàng cam, chữ navy và mục đang mở ở thanh menu và tiêu đề của chín mục Quản trị. | VERIFIED local |
| ADMIN-SPA-01 | Kiểm tra layout dùng chung, URL trực tiếp, Back/Forward, menu thu gọn, giữ bộ lọc và bản nháp, cùng quyền ADMIN. | VERIFIED local |
| ADMIN-SPA-02 | Kiểm tra thiết kế cam vàng, bố cục chín màn, phân trang, xác nhận thao tác, Excel và các luồng ghi trên bản sao PostgreSQL. | VERIFIED local |
| ADMIN-TOOLBAR-01 | Kiểm tra vị trí Xuất Excel, Import và Thêm nhân viên trong hai thanh lọc ở nhiều độ rộng. | VERIFIED local |
| ADMIN-EMPLOYEE-FILTER-01 | Đo cách co giãn của thanh lọc Nhân viên, kiểm tra hàng thao tác riêng, màu nút Tìm kiếm và bộ lọc kết hợp. | VERIFIED local |
| ADMIN-EMPLOYEE-FILTER-02 | Đo khoảng cách hai bên và kiểm tra bốn góc bo của nút Tìm kiếm. | VERIFIED local |
| ADMIN-MUI-01 | Kiểm tra các thành phần MUI dùng chung trên chín trang, menu tài khoản, sidebar, Excel và các thao tác ghi. | VERIFIED local |
| ADMIN-MUI-02 | So sánh mã JSX, số đo Edge và ảnh chụp các thanh lọc trước và sau chuyển sang MUI. | VERIFIED local |
| ADMIN-UI-01–04 | Kiểm tra chín mục Quản trị trên desktop và điện thoại, các thao tác chính, bảng đối soát, thanh tìm nhân viên và hộp thoại Import Excel. | VERIFIED local |
| PURCHASE-EXP-01–02 | Tự từ chối yêu cầu còn chờ từ đầu ngày ăn, chặn gửi/duyệt trong ngày và đối chiếu trạng thái, nhật ký, số vé. | VERIFIED local |
| ADMIN-UI-05 | Đồng bộ hai nút tại Thực đơn và căn hai đầu thanh đầu trang Quản trị. | VERIFIED local |
| NAV-01–02 | Dùng chung thanh bên và thanh đầu trang cho hai khu vực SPA, giữ URL và trạng thái điều hướng, mở lại bằng cả dải thu gọn. | VERIFIED local |
| NAV-03 | Bỏ nhãn khu vực ở cuối hai thanh menu. | VERIFIED local |
| ADMIN-UI-06 | Căn tiêu đề từng màn Quản trị theo mép trái khung nội dung. | VERIFIED local |
| ADMIN-UI-07 | Dòng đếm nhân viên và hàng tiêu đề cột nằm liền trong cùng khung, với một đường phân cách. Bảng vẫn cuộn ngang trên điện thoại. | VERIFIED local |
| ADMIN-EMPLOYEE-STATUS-01–02 | Ngừng hoạt động và kích hoạt lại qua một nút. Lọc trạng thái kết hợp với phòng ban và từ khóa; kiểm tra đăng nhập và đối soát lịch sử vé. | VERIFIED local |
| ADMIN-EMPLOYEE-LAYOUT-01 | Căn giữa tiêu đề và nhận diện, lưới thông tin hai cột, hai nút bằng kích thước, cuộn lịch sử riêng. | VERIFIED local |
| LOGIN-UI-01 | Dùng header chung trên trang Đăng nhập và chỉnh phần nhận diện trong khung đăng nhập. | VERIFIED local |
| LOGIN-UI-02 | Bỏ nhãn nội bộ, đưa tiêu đề lên trên biểu tượng và căn giữa phần giới thiệu đăng nhập. | VERIFIED local |
| LOGIN-UI-03 | Xếp tên hệ thống và biểu tượng cùng hàng, ngang với tiêu đề Đăng nhập khi hai khung nằm cạnh nhau. | VERIFIED local |
| LOGIN-UI-04 | Căn giữa khung đăng nhập, hai phần rộng bằng nhau trên máy tính, xếp dọc trên điện thoại. Kiểm tra mật khẩu, lỗi đăng nhập và ghi nhớ phiên. | VERIFIED local |
| LOGIN-UI-05 | Dùng ảnh nền cơm trưa trên máy tính, cắt ảnh theo khung nhận diện trên điện thoại và kiểm tra nền dự phòng khi ảnh tải lỗi. | VERIFIED local |
| LOGIN-UI-06 | Dòng giới thiệu tính năng thứ ba ở trang Đăng nhập ghi “Mua thêm vé ăn”. | VERIFIED local |
| PROFILE-UI-01 | Màn Thông tin cá nhân chỉ hiện sáu ô cần dùng. Lưu họ tên, số điện thoại và đổi mật khẩu qua API; đọc lại email, mã nhân viên, vai trò và trạng thái tài khoản để đối chiếu. | VERIFIED local |
| UI-MUI-01 | Đăng nhập, nhân viên và quản trị dùng theme Material UI theo nhận diện hiện tại → kiểm tra bố cục trước/sau, điều hướng, bàn phím, lỗi/thử lại và dữ liệu qua API/JWT. | VERIFIED local cho delta. Ca tỷ lệ lịch cũ ở 760 px thất bại giống nhau trên cả hai bản. |
