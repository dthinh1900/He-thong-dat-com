import { useCallback, useEffect, useState } from 'react';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { useToast } from '../../hooks/useToast';
import { createMealPrice, getMealPrices } from '../../services/adminService';
import { dateShift, todayKey } from '../../utils/mealDates';
import { dateLabel, money } from './adminFormatting';

export default function AdminMealPrices({ active, loading }) {
  const { notify } = useToast();
  const now = useCurrentTime();
  const today = todayKey(now);
  const earliestDate = dateShift(today, 1);
  const [mealPrices, setMealPrices] = useState([]);
  const [priceDrafts, setPriceDrafts] = useState({});
  const [savingPriceType, setSavingPriceType] = useState('');

  const loadMealPrices = useCallback(async () => {
    try {
      setMealPrices(await getMealPrices());
    } catch (error) {
      notify(error.message || 'Không tải được bảng giá vé.', 'error');
    }
  }, [notify]);

  useEffect(() => {
    if (active) loadMealPrices();
  }, [active, loadMealPrices]);

  async function saveMealPrice(type, price, effectiveFrom) {
    const value = Number(price);
    if (!Number.isFinite(value) || value <= 0) {
      notify('Giá vé phải lớn hơn 0.', 'error');
      return;
    }
    if (!effectiveFrom || effectiveFrom < dateShift(todayKey(), 1)) {
      notify('Ngày áp dụng giá phải từ ngày mai trở đi.', 'error');
      return;
    }
    setSavingPriceType(type);
    try {
      await createMealPrice({ ticketType: type, price: value, effectiveFrom });
      notify(`Đã lưu giá ${type === 'NORMAL' ? 'vé thường' : 'vé đặc biệt'}.`, 'success');
      await loadMealPrices();
    } catch (error) {
      notify(error.message || 'Không lưu được giá vé.', 'error');
    } finally {
      setSavingPriceType('');
    }
  }

  if (!active) return null;

  return (
    <>
    <section className="admin-price-card">
      <div className="admin-price-card__heading">
        <div><h3>Quản lý giá vé ăn</h3><p>Chọn ngày áp dụng từ {dateLabel(earliestDate)} trở đi. Giá mới áp dụng cả cho vé đã đăng ký hoặc đã mua trong kỳ.</p></div>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table admin-price-table">
          <thead><tr><th>Loại vé</th><th>Giá hiện tại</th><th>Giá mới (VNĐ)</th><th>Áp dụng từ ngày</th><th>Thao tác</th></tr></thead>
          <tbody>{[
            { type: 'NORMAL', label: 'Vé thường' },
            { type: 'SPECIAL', label: 'Vé đặc biệt' },
          ].map(({ type, label }) => {
            const schedule = mealPrices.filter(row => row.ticketType === type)
              .sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom));
            const activePrice = schedule.find(row => row.effectiveFrom <= today && (!row.effectiveTo || row.effectiveTo >= today));
            const future = schedule.filter(row => row.effectiveFrom > today).at(-1);
            const draft = priceDrafts[type];
            const effectiveFrom = draft?.effectiveFrom ?? earliestDate;
            const selectedRate = schedule.find(row => row.effectiveFrom <= effectiveFrom
              && (!row.effectiveTo || row.effectiveTo >= effectiveFrom));
            const price = draft?.price ?? selectedRate?.price ?? '';
            return <tr key={type}>
              <td><b>{label}</b></td>
              <td><strong>{activePrice ? money(activePrice.price) : 'Chưa cấu hình'}</strong>
                {activePrice && <small className="admin-cell-subtext">Hiệu lực từ {dateLabel(activePrice.effectiveFrom)}</small>}
                {future && <small className="admin-cell-subtext">{money(future.price)} từ {dateLabel(future.effectiveFrom)}</small>}</td>
              <td><input aria-label={`Giá mới ${label.toLowerCase()}`} className="admin-price-input" type="number" min="0.01" max="9999999999.99" step="0.01" value={price} onChange={(event) => setPriceDrafts((current) => ({ ...current, [type]: { ...current[type], price: event.target.value } }))} /></td>
              <td><input aria-label={`Ngày áp dụng ${label.toLowerCase()}`} className="admin-price-input admin-price-date" type="date" min={earliestDate} value={effectiveFrom} onChange={(event) => setPriceDrafts((current) => ({ ...current, [type]: { ...current[type], effectiveFrom: event.target.value } }))} /></td>
              <td><button type="button" className="admin-button admin-button--primary" disabled={savingPriceType !== '' || loading} onClick={() => saveMealPrice(type, price, effectiveFrom)}>{savingPriceType === type ? 'Đang lưu...' : 'Lưu giá'}</button></td>
            </tr>;
          })}</tbody>
        </table>
      </div>
      <p className="admin-price-card__footnote">Mốc giá đã lên lịch sau ngày được chọn tiếp tục áp dụng theo ngày hiệu lực.</p>
    </section>
    </>
  );
}
