import ButtonBase from '@mui/material/ButtonBase';
import { formatMoney } from '../utils/format';
function formatEffectiveDate(date) {
  if (!date) return 'Chưa xác định';
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

export default function RegistrationSummary({ selectedCount, totalTickets, totalAmount, priceSchedule = [], priceStatus = 'empty', draft, onSelectAll, allSelected, editableCount, onMenuClick, className = '' }) {
  const hasTicketCount = totalTickets !== undefined && totalTickets !== selectedCount;

  return (
    <aside className={`registration-summary ${className}`} aria-label="Thống kê đăng ký">
      <div className="registration-summary__top">
        <div className="registration-summary__intro">
          <h3 className="registration-summary__heading">Tổng kết tháng</h3>
          <p className="registration-summary__caption">Thông tin suất ăn của bạn</p>
        </div>
        <div className="registration-summary__actions">
          <ButtonBase type="button" className="button button--cyan" onClick={onSelectAll} disabled={!editableCount}>
            {allSelected ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}
          </ButtonBase>
          <ButtonBase type="button" className="button button--cyan" onClick={onMenuClick}>Xem thực đơn &gt;&gt;</ButtonBase>
        </div>
      </div>
      <dl className={`registration-summary__details${hasTicketCount ? ' has-ticket-count' : ''}`}>
        <div className="registration-summary__metric">
          <dt>Tổng ngày ăn</dt><dd>{selectedCount} ngày</dd>
        </div>
        {hasTicketCount && <div className="registration-summary__metric">
          <dt>Tổng vé hợp lệ</dt><dd>{totalTickets} vé</dd>
        </div>}
        <div className="registration-summary__price">
          <dt>Đơn giá áp dụng</dt>
          <dd className="registration-summary__price-list">
            {priceSchedule.length ? priceSchedule.map(rate => <div className="registration-summary__price-row" key={`${rate.ticketType}:${rate.effectiveFrom}`}>
              <span>{rate.label}</span><strong>{formatMoney(rate.price)} / vé</strong>
              <small>Hiệu lực từ {formatEffectiveDate(rate.effectiveFrom)}</small>
            </div>) : <span className="registration-summary__price-empty">
              {priceStatus === 'loading' ? 'Đang tải đơn giá...' : priceStatus === 'error' ? 'Không tải được đơn giá.' : 'Chưa có đơn giá trong tháng này.'}
            </span>}
          </dd>
        </div>
        <div className="registration-summary__total">
          <dt>{draft ? 'Tiền dự kiến' : 'Tổng tiền'}</dt><dd>{formatMoney(totalAmount)}</dd>
        </div>
      </dl>
    </aside>
  );
}
