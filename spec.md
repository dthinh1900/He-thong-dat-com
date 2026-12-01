# Đặc tả sprint — Hệ thống đăng ký cơm trưa Vietnam Post

Nguồn theo thứ tự ưu tiên: yêu cầu sprint của người dùng, SRS 2.0 đính kèm, [quyết định](docs/decisions.md). Bảng dưới ghi trạng thái baseline. Kết quả thực thi được ghi trong [kiểm thử](docs/verification.md).

USER quản lý hồ sơ và vé của mình, xem thực đơn, yêu cầu mua thêm, chuyển nhượng và tra cứu phòng ban chỉ đọc. ADMIN quản trị trong năm nhóm hiện có: Dashboard, Nhân viên/Phòng ban, Thực đơn/Giá, Đăng ký/Giao dịch, Báo cáo. Giữ logo Vietnam Post, lịch vàng/cam và SPA. Ứng dụng dùng Spring Boot, JWT và PostgreSQL. Cài mới có thể chủ động khởi tạo tài khoản quản trị đầu tiên bằng cấu hình của người vận hành. Ngoài phạm vi: cổng thanh toán, tối ưu hạ tầng quy mô lớn và triển khai ra ngoài workspace.

## Quy tắc

- Giao diện dùng bố cục của fork `Mur1701/He-thong-dat-com-v1-fork` (`0732da3`). Desktop dùng khung 812 px và hai tab Đăng ký/Tra cứu, tổng tiền bên phải lịch, nút lưu bên dưới. Mobile dùng nút mở danh sách dọc cho điều hướng tài khoản, đăng ký và Admin. Nhân viên xem ảnh thực đơn tuần trong hộp thoại của lịch; đường dẫn cũ mở trực tiếp hộp thoại. Admin vẫn quản lý thực đơn và giá vé. Tab trình duyệt dùng tên “Đặt cơm trưa”.

- Người dùng và quản trị dùng chung phông chữ, phân cấp tiêu đề, biểu mẫu, bảng và chú thích theo cùng bộ kiểu chữ. Giữ bố cục và màu nhận diện hiện tại.

- Hai biểu đồ suất ăn theo ngày trong Tổng quan và Báo cáo hiển thị cột từ thứ Hai đến thứ Sáu. Bộ lọc chi tiết, tổng tiền và tệp Excel vẫn phản ánh dữ liệu của toàn kỳ.

- Menu tài khoản mở Thông tin cá nhân để xem và cập nhật hồ sơ, kể cả đổi mật khẩu. Given người dùng đăng nhập, When mở hồ sơ hoặc dùng liên kết đối soát đã lưu, Then hiển thị biểu mẫu cá nhân và không gửi yêu cầu đối soát.

- **BR-01/02**: Chọn hoặc bỏ chọn ngày và loại suất là bản nháp. Mỗi lần bấm ngày hợp lệ, trạng thái và màu lịch cập nhật ngay theo bản nháp; Hoàn tác trả lại trạng thái đã tải. Chỉ Lưu đăng ký mới phát hành vé hoặc ghi bỏ chọn. Trước giờ chốt, bỏ chọn đã lưu đưa ngày về trạng thái chưa đăng ký, loại khỏi tổng và giữ sự kiện trong nhật ký. Hạn bỏ chọn là mốc sớm hơn giữa giờ chốt đăng ký và giờ bỏ chọn cấu hình, mặc định 12:00 ngày liền trước theo giờ Việt Nam. Backend từ chối thay đổi đến sau hạn. Ngày hiện tại, quá khứ và cuối tuần vẫn bị khóa để đăng ký hoặc hủy vé ăn.
- **BR-03**: Giá chuẩn là 25.000đ cho suất thường và 40.000đ cho suất đặc biệt thứ Sáu. Giá áp dụng theo loại và ngày ăn. V5–V6 điều chỉnh các mức cũ 30.000đ và 50.000đ cho kỳ hiện hành và kỳ tương lai, giữ lịch sử giá và số tiền các vé đã phát hành khi chạy hai migration này. Admin có thể thêm hoặc sửa mốc giá bắt đầu từ ngày mai trở đi theo giờ Việt Nam. Người dùng có thể chọn hoặc đổi suất cho bất kỳ thứ Sáu tương lai nào trước giờ chốt đăng ký của thứ Năm liền trước, mặc định 14:45 giờ Việt Nam. Tổng chi phí tính theo vé hợp lệ của chủ sở hữu hiện tại.
- **BR-03a**: Điều chỉnh một lần các vé đăng ký tháng còn khả dụng của chính người đăng ký cho ngày hiện tại và tương lai, khi vé còn mang mức cũ và bảng giá của đúng ngày đã áp dụng mức chuẩn mới. Vé mua thêm, vé đã chuyển nhượng, vé đang bán, vé đã sử dụng/hủy và ngày đã qua giữ số tiền đã ghi. Tổng lịch bao gồm số tiền thực tế của các vé hợp lệ. Mỗi ô ngày hiện số vé đang sở hữu ở góc dưới bên phải. Thứ Sáu hiển thị `thường-đặc biệt` khi có cả hai loại; nếu chỉ có một loại thì chỉ hiện số lượng loại đó. Màu Thứ Sáu theo loại nhiều hơn; khi số lượng bằng nhau dùng màu suất đặc biệt. Trạng thái bản nháp điều chỉnh số đếm và màu ngay lập tức.
- **BR-03b**: Given hai vé đăng ký tháng còn khả dụng của chính người đăng ký cho ngày 01/12 và 02/12/2026 vẫn ghi 25.000đ/vé, và mức 30.000đ có hiệu lực từ 30/11/2026 áp dụng cho cả hai ngày → When áp dụng bản điều chỉnh và mở lại lịch tháng → Then mỗi vé ghi 30.000đ và tổng của hai vé là 60.000đ. Điều chỉnh một lần cho vé thường ăn từ 01/12/2026 trong kỳ giá này. Giữ giá đã ghi trên các vé đã chuyển nhượng, mua thêm, đang bán, đã sử dụng, đã hủy, đã bỏ chọn và vé ngoài phạm vi kỳ giá.
- **BR-03c**: Given đã có vé hợp lệ theo ngày ăn, từ đăng ký tháng, mua thêm hoặc nhận chuyển nhượng → When Admin lưu đơn giá 50.000đ với mốc bắt đầu hợp lệ → Then các vé cùng loại có ngày ăn trong kỳ giá vừa lưu đều tính 50.000đ/vé trên lịch và báo cáo. Vé phát hành sau dùng cùng giá theo ngày ăn. Vé ngoài kỳ hoặc đã hủy/bỏ chọn giữ số tiền đã ghi. Số tiền lúc gửi yêu cầu mua thêm và giá trị giao dịch chuyển nhượng đã hoàn tất được giữ trong lịch sử.
- **BR-03d**: Given hôm nay là 01/12 theo giờ Việt Nam → When Admin mở form hoặc gửi yêu cầu lưu giá → Then form mặc định 02/12, cho chọn 02/12 hoặc muộn hơn, và API từ chối 01/12 trở về trước. Giá mới có hiệu lực từ ngày được chọn đến trước mốc giá đã lên lịch kế tiếp nếu có.
- **BR-05**: Ảnh thực đơn đã tải lên được lưu cùng dữ liệu tuần trong PostgreSQL. Ứng dụng triển khai sử dụng DB có lưu trữ bền vững để mọi thiết bị đăng nhập có thể xem ảnh qua API sau khi backend khởi động lại.
- **BR-04**: Sau khi vé đã khóa, nhân viên liên hệ quản trị viên. Chỉ Admin thực hiện hủy vé còn hiệu lực từ ngày mai và có thể ghi lý do tối đa 500 ký tự. Với vé tháng cùng chủ còn sửa được, Admin có thể bỏ chọn hộ. Chỉ vé Admin hủy được đánh dấu vàng nhạt và dấu × trên lịch. Vé hủy được giữ trong lịch sử, có thời điểm, lý do nếu có, giá đã ghi và tiền tính bằng 0. Nếu cùng ngày có vé hợp lệ, màu và tổng vẫn phản ánh vé đó.
  - Chợ vé chỉ có bài BÁN (yêu cầu sprint thay SRS về bài CẦN MUA). Ngày ăn không được chọn thủ công: trước 12:00 trưa theo giờ Việt Nam chỉ có thể bán/nhận vé hôm nay; từ 12:00 trưa chỉ có thể bán/nhận vé ngày mai (nếu mai không phải ngày làm việc thì ngày ăn làm việc kế tiếp). Backend kiểm tra khung ngày. Khi khung chuyển lúc 12:00, các bài hôm nay còn mở hoặc khớp một phần tự hết hạn: trả vé chưa khớp về trạng thái AVAILABLE, đánh dấu bài EXPIRED và ghi nhật ký với thao tác Hủy, nội dung “Vé đã hết hạn”, người thực hiện “Hệ thống” và màu riêng. Bài/giao dịch đã khớp được giữ nguyên. Bài và nhật ký hết hạn được giữ cho Admin xem lại. Chủ bài có thể hủy phần chưa khớp trước hạn. Trong một transaction, kiểm tra quyền sở hữu/tồn và khóa dữ liệu, chuyển chủ, cập nhật số dư bài, tạo giao dịch và audit. Vé chuyển nhượng giữ nguyên nguồn đăng ký gốc để bảo toàn lịch sử, đồng thời xuất hiện trên lịch của chủ mới theo ngày, số vé sở hữu và tổng tiền; không tạo vé đăng ký tháng thứ hai cho cùng ngày. Quy tắc chợ không mở đăng ký hoặc hủy vé ăn ngày hiện tại.
- Mua thêm dùng cùng bảng giá theo ngày ăn và loại suất như lịch đăng ký. Hiển thị đơn giá hiện hành trước khi gửi và số tiền lúc gửi trong lịch sử. Nếu giá thay đổi giữa lúc xem và gửi, API báo 409 để người dùng xem lại. Mua thêm có số lượng/lý do, trạng thái chờ, duyệt hoặc từ chối bởi ADMIN. Khi duyệt, phát hành vé theo giá hiệu lực cho ngày ăn và ghi audit trong cùng giao dịch. Yêu cầu gửi trước lúc đổi giá giữ số tiền lúc gửi, còn vé phát hành khi duyệt dùng mức đang áp dụng cho ngày ăn. Trạng thái lỗi API gồm 401 (phiên), 403 (quyền), 400 (dữ liệu/giờ), 404 (không tồn tại), 409 (xung đột).
- Các bảng Admin dùng cùng vị trí cột giữa các phòng ban khi cùng loại dữ liệu. Nội dung dài xuống dòng trong ô. Trên màn hình hẹp, bảng rộng cuộn trong khung bảng.

## Yêu cầu tái cấu trúc

Luồng nghiệp vụ đi qua interface đầu vào và đầu ra. Domain và use case giữ quy tắc độc lập với Spring và PostgreSQL. Adapter giữ HTTP, dữ liệu, ảnh, Excel và transaction. Các route, dữ liệu phản hồi, giao diện và schema hiện tại là hợp đồng cần giữ qua lần tái cấu trúc này.

## Ma trận nghiệm thu

| UC | Baseline | Kỳ vọng và Given → When → Then | API / PostgreSQL | FE / Gate |
|---|---|---|---|---|
| U01 | Implemented | Tài khoản active → đăng nhập → JWT đúng role, thất bại 401, logout hết phiên UI | auth/login; users | Login/Header, G1 |
| U02 | Implemented | Có JWT → cập nhật tên/liên hệ/mật khẩu → tải lại còn và pass mới đăng nhập được | users/me; users | Profile, G1 |
| U02a | API giữ tương thích | Đối soát tiền ăn đã rút khỏi trang hồ sơ theo yêu cầu. API và dữ liệu vé vẫn dùng được theo hợp đồng hiện tại. | users/me/meal-history; meal_tickets | API |
| U03 | Partial | Given tháng có vé đăng ký, mua thêm hoặc chuyển nhượng → When mở lịch → Then ô ngày hiện đúng số vé, thứ Sáu hiện `thường-đặc biệt` nếu có cả hai và màu theo loại nhiều hơn (hòa ưu tiên đặc biệt); chỉnh bản nháp cập nhật số/màu ngay | meal-registrations/month; meal_tickets | Registration, G2 |
| U04 | Partial | Trước/sau 14:45, cuối tuần, giao năm → đăng ký/hủy/chọn tất cả → chỉ ngày hợp lệ đổi; giữ lịch sử | meal-registrations, meal-tickets; meal_registrations, meal_tickets, audit_logs | Calendar, G2 |
| U05 | Implemented | Admin đã upload → mở popup → xem đúng ảnh tuần, xử lý rỗng | menus; menu_images | Calendar/Menu, G3 |
| U06 | Partial | Thứ Sáu chưa đến hạn → chọn hoặc đổi suất → lưu cùng vé với giá hiệu lực. Đúng giờ chốt thứ Năm → từ chối đổi loại; vé còn khả dụng cập nhật theo BR-03c khi Admin lưu giá mới. | meal-registrations/month; meal_prices, meal_tickets | RegistrationSummary, G2 |
| U07 | Missing | Gửi đúng số lượng/lý do → pending, Admin duyệt → phát hành đúng số và tiền; từ chối không tạo vé | ticket-purchases, admin/purchases; ticket_purchases, meal_tickets, audit_logs | Purchase/Admin, G4 |
| U08 | Missing | Given giờ Việt Nam trước/từ 12:00 → When mở Chợ vé → Then chỉ bán/nhận ngày ăn đang hiệu lực, không có chọn ngày; các trường ngày và loại vé thẳng hàng, ô số lượng và nút cùng hàng/cùng đáy; qua 12:00 các bài ngày hôm nay còn dư thành EXPIRED và có audit Hủy / “Vé đã hết hạn” màu riêng, giao dịch đã khớp giữ nguyên | ticket-exchanges; ticket_exchanges, ticket_exchange_transactions, meal_tickets, audit_logs | Exchange/Admin, G4 |
| U09 | Missing | Chọn ngày/phòng → hiện danh sách và số người/vé chính xác, chỉ đọc | departments, departments/roster; departments, users, meal_tickets | Department panel, G4 |
| A01 | Implemented | USER gọi admin → 403; ADMIN vào đúng bảng điều khiển | auth/login, admin/*; users | Admin route, G1 |
| A02 | Partial | Có các vé đủ loại → Dashboard hôm nay/mai và drill-down → tổng/chi tiết nhất quán | admin/overview, admin/reports/detail; users, meal_tickets | Admin Dashboard, G5 |
| A02a | Bố cục main | Given Admin đã đăng nhập → When mở Tổng quan → Then thấy thẻ đăng ký hôm nay, ngày mai ngay dưới tiêu đề, tiếp theo là thống kê nhân viên, phòng ban và biểu đồ. Các API và dữ liệu ghi nhận số báo bếp được giữ. | admin/overview, admin/kitchen-counts | Admin Dashboard |
| A03 | Partial | Chọn nhân viên/phòng/khoảng ngày → danh sách lịch và tổng đúng snapshot | admin/employees/{id}/history, admin/reports/detail; users, departments, meal_tickets | Admin, G5 |
| A04 | Partial | Có vé ngày mai và hôm nay → Admin hủy → chỉ vé ngày mai đủ điều kiện đổi trạng thái | admin/meal-tickets/{id}/cancel, admin/registrations; meal_tickets, audit_logs | Admin history/registration, G2 |
| A05 | Implemented | Upload PNG/JPEG hợp lệ → User xem ảnh; ảnh sai/quá lớn bị chặn | admin/menus, menus; menu_images | Admin menu/User popup, G3 |
| A06 | Partial | Tạo/sửa/khóa nhân viên và phòng, import XLSX → DB lưu thật, giữ lịch sử | admin/employees, admin/departments, admin/employees/import; users, departments | Admin People, G1 |
| A07 | Missing | Đăng/nhận/hủy bài → ADMIN xem giao dịch và audit, USER không truy cập audit | admin/exchange-transactions, admin/exchange-audit; ticket_exchange_transactions, audit_logs | Admin transactions, G4 |
| A08 | Partial | Lọc khoảng ngày/tháng, phòng, nhân viên, loại/nguồn → drill-down tới vé, xuất .xlsx cho đối soát, tránh trùng khi đổi chủ | admin/reports/detail, admin/reports/range/export, admin/reports/month/export; meal_tickets, users, departments, transactions | Report Dashboard, G5 |

### DTO phản hồi HTTP

Các kiểu dữ liệu phản hồi nghiệp vụ dùng để trả JSON qua controller được đặt trong `backend/src/main/java/com/mealbooking/backend/dto/response`; cập nhật package và import khi di chuyển, giữ nguyên cấu trúc JSON API hiện tại. Given một endpoint đang trả response model → When model được chuyển vị trí → Then endpoint dùng kiểu trong `dto.response` và hợp đồng JSON không đổi.

## Làm mới giao diện bằng Ant Design

Frontend dùng Ant Design với bộ token giao diện thống nhất, bố cục rõ ràng, responsive cho nhân viên và quản trị viên. Giữ nguyên tuyến trang, nội dung nghiệp vụ, trạng thái tải/lỗi, xác thực JWT và các API hiện tại.

Given nhân viên mở lịch tháng → When chọn hoặc bỏ chọn ngày làm việc còn hạn trực tiếp trên ô ngày của lịch dạng bảng → Then bản nháp và tổng tiền cập nhật, lựa chọn chỉ được ghi khi bấm Lưu; thao tác chọn ngày trên lịch tiếp tục hoạt động trên desktop và điện thoại. Thứ Sáu vẫn cho chọn loại suất theo panel hiện có.

Given nhân viên mở lịch đăng ký tháng → When xem bảng lịch trên màn hình rộng → Then phần chú thích nằm phía trên lịch; lịch có dải ngày đang xem màu vàng cam bên trái, lưới tháng nền vàng nhạt bên phải, tên thứ và các ngày dạng tròn; ngày đã đăng ký màu vàng cam, ngày suất đặc biệt màu đỏ cam, ngày chưa đăng ký nền trắng và ngày có vé đã hủy giữ dấu × để mở chi tiết. Bấm ngày vẫn cập nhật bản nháp, nhãn số vé, tổng tiền và trạng thái dấu xác nhận ở dải ngày; chỉ Lưu đăng ký mới ghi thay đổi. Trên màn hình hẹp, dải ngày chuyển lên trên lưới, bảy cột ngày vẫn vừa khung và các nút vẫn đủ lớn để chạm.

Given người dùng đã đăng nhập và mở khu vực user → When sử dụng giao diện desktop hoặc điện thoại → Then các chức năng đăng ký cơm, mua thêm vé, chợ vé và tra cứu phòng ban nằm trong thanh bên trái; mục hiện tại được đánh dấu; thực đơn mở từ nút trên màn Đăng ký cơm. Nút Quản trị nằm cạnh avatar và chỉ hiển thị khi role là ADMIN. When mở menu avatar → Then menu chỉ có Thông tin cá nhân và Đăng xuất; vai trò và chặn truy cập Admin tiếp tục được xác thực theo API/JWT hiện tại.

Given nhân viên mở màn Đăng ký cơm và có ngày thứ Sáu còn hạn → When xem bố cục desktop → Then bảng Suất thứ Sáu luôn nằm ở cột bên phải lịch; nếu chưa chọn thứ Sáu cụ thể thì hiển thị ngày thứ Sáu còn hạn phù hợp, nếu không có ngày hợp lệ thì hiển thị hướng dẫn. Tổng kết tháng nằm dưới hàng lịch và Suất thứ Sáu. Trên điện thoại, lịch, Suất thứ Sáu và Tổng kết tháng xếp theo thứ tự dọc; nút xem thực đơn từ Tổng kết tháng và panel thứ Sáu vẫn mở đúng ảnh tuần.

Given nhân viên xem lịch đăng ký trên desktop → When lịch và panel Suất thứ Sáu hiển thị cạnh nhau → Then hai khối có cùng chiều cao. Tổng kết tháng sắp theo thứ tự ngày ăn, vé hợp lệ nếu có, đơn giá áp dụng và tổng tiền; tổng tiền nổi bật hơn, các nhóm thông tin và nút hành động không chen lấn trên desktop hoặc điện thoại.

Given nhân viên xem Tổng kết tháng → When số liệu và các thao tác hiển thị → Then tiêu đề nằm cùng hàng với các nút thao tác, các chỉ số nằm thành một dải thẻ cân đối, số tiền không bị ngắt dòng; trên điện thoại tiêu đề, chỉ số và nút tự xếp thành bố cục dễ đọc.

Given nhân viên mở màn Đăng ký cơm → When xem cuối bảng đăng ký → Then nút Lưu đăng ký nằm chính giữa. Given ADMIN đang ở route quản trị → When nhìn nút cạnh avatar → Then nút đổi thành “Về màn hình user” và dẫn đến Đăng ký cơm; ngoài route quản trị, nút tiếp tục là “Quản trị” và dẫn đến màn hình quản trị.

Given người dùng mở bất kỳ màn hình nào trong Đăng nhập, khu vực user hoặc Quản trị → When chuyển giữa biểu mẫu, thẻ thông tin, bảng dữ liệu, popup và điều hướng → Then màu navy/vàng cam, kiểu chữ, khoảng cách, đường viền và trạng thái focus/hover tạo thành một hệ giao diện thống nhất; bố cục đáp ứng desktop/điện thoại và không làm đổi route, quyền, dữ liệu hay hành vi nghiệp vụ.

Given nhân viên xem một tháng trên lịch đăng ký → When dải vàng của lịch hiển thị → Then số lớn là số tháng dạng số, nhãn bên dưới là tên tháng tiếng Anh viết hoa và năm theo mẫu `JUNE - 2027`; ngày đang chọn tiếp tục được đánh dấu trên lưới tháng.

Given nhân viên mở màn Đăng ký cơm trên laptop hoặc điện thoại → When đổi kích thước cửa sổ → Then khung đăng ký và toàn bộ bảng lịch co giãn theo chiều rộng khả dụng; trên laptop lịch và Suất thứ Sáu dùng các cột theo tỷ lệ, trên điện thoại lịch chuyển thành một cột với dải tháng ở trên, lưới ngày giữ ô vuông và không tràn khỏi khung.

Given cột lịch hẹp hơn 560 px dù viewport vẫn rộng → When bảng lịch co lại → Then dải vàng chuyển lên thành hàng ngang phía trên lưới; số tháng, tên tháng và năm nằm thẳng hàng, lưới dùng hết chiều rộng bảng để tiết kiệm diện tích.

Given bảng lịch hiển thị bảy cột thứ/ngày → When cột lịch hẹp hoặc rộng → Then các cột giữ bề rộng gần kích thước ô ngày, khoảng cách ngang gọn và dải bảy cột được căn giữa thay vì kéo giãn theo toàn bộ bảng.

Given cột lịch co giãn theo viewport → When chiều rộng bảng tăng hoặc giảm → Then đường kính ô ngày, cỡ chữ và dải bảy cột tăng/giảm theo cùng một tỷ lệ phù hợp; bảng không để khoảng trống lớn phía trên lưới và vẫn vừa khít nội dung.

Given người dùng mở các màn hình user ngoài Đăng ký cơm, như Chợ vé, Mua thêm vé hoặc Thông tin cá nhân → When xem trên màn hình rộng → Then nội dung dùng phần lớn chiều rộng còn lại sau sidebar, giữ lề trong vừa phải và không bị bó vào một thẻ hẹp ở giữa; trên điện thoại, nội dung co theo khung màn hình, giữ khoảng đệm nhỏ và không tràn ngang.

Given API lịch tháng trả đơn giá suất thường/suất đặc biệt cùng ngày hiệu lực → When người dùng xem mục Đơn giá áp dụng trong Tổng kết tháng → Then mỗi mức giá hiện thành dòng riêng với loại suất, số tiền mỗi vé và ngày bắt đầu áp dụng; khi giá đổi giữa tháng, dòng giá mới xuất hiện đúng ngày hiệu lực và danh sách sắp theo ngày. Tổng tiền vẫn dùng số tiền thực tế đã ghi trên vé.
