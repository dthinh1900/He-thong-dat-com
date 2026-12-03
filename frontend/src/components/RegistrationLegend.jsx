export default function RegistrationLegend() {
  return <div className="registration-legend" aria-label="Chú thích trạng thái đăng ký">
    <div className="registration-legend__row">
      <div className="registration-legend__item"><span className="registration-legend__dot registration-legend__dot--registered" aria-hidden="true" /><span>Ngày đã đăng ký ăn</span></div>
      <div className="registration-legend__item"><span className="registration-legend__dot registration-legend__dot--special" aria-hidden="true" /><span>Suất đặc biệt</span></div>
      <div className="registration-legend__item"><span className="registration-legend__dot registration-legend__dot--locked" aria-hidden="true" /><span>Ngày không thể chỉnh sửa</span></div>
    </div>
    <div className="registration-legend__item"><span className="registration-legend__dot" aria-hidden="true" /><span>Ngày chưa đăng ký ăn</span></div>
    <p className="registration-legend__hint">Nhấn Lưu đăng ký để xác nhận. Sau hạn bỏ chọn, liên hệ quản trị viên để hủy vé.</p>
  </div>;
}
