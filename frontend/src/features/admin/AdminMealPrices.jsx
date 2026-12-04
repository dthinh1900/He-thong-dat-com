import { AdminCard, AdminTable, TableHead, TableBody, TableRow, TableCell } from '../../components/AdminUi';
import Button from '@mui/material/Button';
import { useState } from 'react';
import RequestFeedback from '../../components/RequestFeedback';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { useRequestData } from '../../hooks/useRequestData';
import { useToast } from '../../hooks/useToast';
import { createMealPrice, getMealPrices } from '../../services/adminService';
import { dateShift, todayKey } from '../../utils/mealDates';
import { dateLabel, money } from './adminFormatting';

const labels = { NORMAL: 'Vé thường', SPECIAL: 'Vé đặc biệt' };

export default function AdminMealPrices() {
  const { notify } = useToast();
  const today = todayKey(useCurrentTime());
  const earliestDate = dateShift(today, 1);
  const data = useRequestData(getMealPrices);
  const [drafts, setDrafts] = useState({});
  const [savingType, setSavingType] = useState('');
  const schedule = data.data?.slice().sort((a, b) => b.effectiveFrom.localeCompare(a.effectiveFrom)) ?? [];

  function updateDraft(type, field, value) {
    setDrafts(current => ({ ...current, [type]: { ...current[type], [field]: value } }));
  }

  async function saveMealPrice(event, type, price, effectiveFrom) {
    event.preventDefault();
    const value = Number(price);
    if (!Number.isFinite(value) || value <= 0) {
      notify('Giá vé phải lớn hơn 0.', 'error');
      return;
    }
    if (!effectiveFrom || effectiveFrom < dateShift(todayKey(), 1)) {
      notify('Ngày áp dụng giá phải từ ngày mai trở đi.', 'error');
      return;
    }
    setSavingType(type);
    try {
      await createMealPrice({ ticketType: type, price: value, effectiveFrom });
      notify('Đã lưu giá ' + labels[type].toLowerCase() + '.', 'success');
      data.reload();
    } catch (error) {
      notify(error.message || 'Không lưu được giá vé.', 'error');
    } finally {
      setSavingType('');
    }
  }

  return <div className="admin-rates">
    <RequestFeedback request={data} loadingText="Đang tải bảng giá..." />
    {data.data && <>
      <p className="admin-context-note">Chọn ngày áp dụng từ {dateLabel(earliestDate)} trở đi. Giá mới áp dụng cho cả vé đã đăng ký hoặc mua trong kỳ.</p>
      <div className="admin-rate-grid">
        {Object.entries(labels).map(([type, label]) => {
          const typeRates = schedule.filter(row => row.ticketType === type);
          const rateOn = date => typeRates.find(row => row.effectiveFrom <= date && (!row.effectiveTo || row.effectiveTo >= date));
          const activePrice = rateOn(today);
          const effectiveFrom = drafts[type]?.effectiveFrom ?? earliestDate;
          const price = drafts[type]?.price ?? rateOn(effectiveFrom)?.price ?? '';
          return <AdminCard component="form" key={type} className="admin-rate" onSubmit={event => saveMealPrice(event, type, price, effectiveFrom)}>
            <header>
              <h2>{label}</h2>
              <strong>{activePrice ? money(activePrice.price) : 'Chưa cấu hình'}</strong>
              <span>{activePrice ? 'Hiệu lực từ ' + dateLabel(activePrice.effectiveFrom) : 'Giá hiện tại'}</span>
            </header>
            <div className="admin-form-grid">
              <label>Giá mới (VNĐ)<input required aria-label={'Giá mới ' + label.toLowerCase()} className="admin-price-input"
                type="number" min="0.01" max="9999999999.99" step="0.01" value={price}
                onChange={event => updateDraft(type, 'price', event.target.value)} /></label>
              <label>Áp dụng từ ngày<input required aria-label={'Ngày áp dụng ' + label.toLowerCase()}
                className="admin-price-input admin-price-date" type="date" min={earliestDate} value={effectiveFrom}
                onChange={event => updateDraft(type, 'effectiveFrom', event.target.value)} /></label>
            </div>
            <Button type="submit" variant="contained" disabled={Boolean(savingType)}>
              {savingType === type ? 'Đang lưu...' : 'Lưu giá'}
            </Button>
          </AdminCard>;
        })}
      </div>
      {schedule.length > 0 && <AdminCard component="section" className="admin-table-card">
        <h3>Lịch giá đã lưu</h3>
        <AdminTable className="admin-table-wrap" tableClassName="admin-table admin-rate-history" role="region" aria-label="Lịch giá đã lưu" tabIndex={0}>
            <TableHead><TableRow><TableCell>Loại vé</TableCell><TableCell>Đơn giá</TableCell><TableCell>Hiệu lực từ</TableCell><TableCell>Hiệu lực đến</TableCell></TableRow></TableHead>
            <TableBody>{schedule.map(rate => <TableRow key={rate.id}>
              <TableCell>{labels[rate.ticketType] || rate.ticketType}</TableCell><TableCell>{money(rate.price)}</TableCell>
              <TableCell>{dateLabel(rate.effectiveFrom)}</TableCell><TableCell>{rate.effectiveTo ? dateLabel(rate.effectiveTo) : '—'}</TableCell>
            </TableRow>)}</TableBody>
          </AdminTable>
      </AdminCard>}
    </>}
  </div>;
}
