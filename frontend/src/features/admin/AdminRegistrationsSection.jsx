import ButtonBase from '@mui/material/ButtonBase';
import Button from '@mui/material/Button';
import { useCallback, useMemo, useState } from 'react';
import RequestFeedback from '../../components/RequestFeedback';
import { AdminCard, AdminConfirmation, AdminStat, AdminStatus, AdminToolbar, AdminTable, TableHead, TableBody, TableRow, TableCell } from '../../components/AdminUi';
import AdminCancellationDialog from './AdminCancellationDialog';
import { useRequestData } from '../../hooks/useRequestData';
import { useToast } from '../../hooks/useToast';
import { getDepartments, getMealRoster, getRegistrationSettings, getRegistrations, setRegistration, updateRegistrationSettings }
  from '../../services/adminService';
import { shiftMonth } from '../../utils/date';
import { dateShift, displayDate, displayMoney, isFriday, todayKey } from '../../utils/mealDates';
import { dateLabel } from './adminFormatting';
import { writeRegistrationWorkbook } from './registrationWorkbook';

export default function AdminRegistrationsSection({ onOpenReport }) {
  const { notify } = useToast();
  const [mode, setMode] = useState('day');
  const [date, setDate] = useState(todayKey);
  const [month, setMonth] = useState(() => todayKey().slice(0, 7));
  const [department, setDepartment] = useState('');
  const [onlyRegistered, setOnlyRegistered] = useState(false);
  const [cancellation, setCancellation] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [busy, setBusy] = useState(false);
  const byDay = mode === 'day';
  const from = byDay ? date : month && month + '-01';
  const to = byDay ? date : month && dateShift(shiftMonth(month, 1) + '-01', -1);
  const showTypes = Boolean(from && (!byDay || isFriday(date)));

  const departments = useRequestData(getDepartments);
  const loader = useCallback(() => getMealRoster(from, to, department), [from, to, department]);
  const roster = useRequestData(from && to ? loader : null);
  const loadActions = useCallback(() => getRegistrations(date, department), [date, department]);
  const actions = useRequestData(byDay && date ? loadActions : null);
  const actionsById = useMemo(() => new Map((actions.data ?? []).map(row => [row.id, row])), [actions.data]);
  const visibleRows = (roster.data?.rows ?? []).filter(row => !onlyRegistered || row.quantity > 0);

  async function updateRegistration(row, registrationDate, next, reason, withdrawal) {
    setBusy(true);
    try {
      await setRegistration(row.id, registrationDate, next, reason, withdrawal);
      setCancellation(null);
      actions.reload();
      roster.reload();
      notify(next ? 'Đã đăng ký ăn.' : withdrawal ? 'Đã bỏ chọn suất ăn.' : 'Đã hủy vé cơm.', 'success');
    } catch (error) {
      notify(error.message || 'Không cập nhật được đăng ký ăn.', 'error');
    } finally {
      setBusy(false);
    }
  }

  function toggleRegistration(row) {
    if (row.registered && !row.withdrawable) {
      setCancellation({ row, date });
      return;
    }
    setConfirmation({ row, date, action: row.registered ? 'Bỏ chọn' : 'Đăng ký' });
  }

  async function exportRoster() {
    setBusy(true);
    try {
      const count = await writeRegistrationWorkbook({ roster: roster.data, showTypes });
      notify('Đã xuất ' + count + ' nhân viên ra Excel.', 'success');
    } catch (error) {
      notify(error.message || 'Không xuất được danh sách.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return <section className="meal-overview">
    <AdminToolbar className="meal-overview__toolbar admin-toolbar--panel" aria-label="Bộ lọc tổng quan">
      <div className="meal-overview__modes" aria-label="Kỳ thống kê">
        <button type="button" disabled={busy} aria-pressed={byDay} onClick={() => setMode('day')}>Theo ngày</button>
        <button type="button" disabled={busy} aria-pressed={!byDay} onClick={() => setMode('month')}>Theo tháng</button>
      </div>
      <label className="admin-inline-field">{byDay ? 'Ngày ăn' : 'Tháng'}
        {byDay ? <input type="date" value={date} disabled={busy} onChange={event => setDate(event.target.value)} />
          : <input type="month" value={month} disabled={busy} onChange={event => setMonth(event.target.value)} />}
      </label>
      <label className="admin-inline-field">Phòng ban
        <select value={department} onChange={event => setDepartment(event.target.value)} disabled={busy || departments.loading}>
          <option value="">Toàn trung tâm</option>
          {departments.data?.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </label>
      <div className="admin-toolbar__actions">
        <ButtonBase type="button" className="admin-button admin-button--primary" disabled={busy || !roster.data?.registeredEmployees}
          onClick={exportRoster}>Xuất Excel</ButtonBase>
      </div>
    </AdminToolbar>
    {departments.error && <RequestFeedback request={departments} />}
    <RequestFeedback request={roster} loadingText="Đang tải danh sách đặt cơm..." />
    {byDay && actions.error && <RequestFeedback request={actions} />}
    {roster.data && <>
      <div className="meal-overview__totals">
        <AdminStat label={byDay ? 'Đã đặt cơm' : 'Có vé trong tháng'} value={`${roster.data.registeredEmployees}/${roster.data.rows.length}`} />
        <AdminStat label="Tổng số suất" value={roster.data.totalTickets} />
        <AdminStat label="Tổng tiền" value={displayMoney(roster.data.totalAmount)} accent />
      </div>
      <div className="meal-overview__table-heading">
        <h2>{byDay ? 'Danh sách ngày ' + displayDate(date) : 'Danh sách tháng ' + month.slice(5) + '/' + month.slice(0, 4)}</h2>
        <label className="preview-check"><input type="checkbox" checked={onlyRegistered}
          onChange={event => setOnlyRegistered(event.target.checked)} /> Chỉ người đã đặt</label>
      </div>
      {visibleRows.length > 0 && <p className="meal-overview__scroll-hint">Vuốt ngang bảng để xem thêm cột.</p>}
      {visibleRows.length ? <AdminCard className="admin-table-card">
        <AdminTable className="admin-table-wrap" tableClassName="admin-table meal-overview__table" role="region" aria-label="Danh sách nhân viên đặt cơm" tabIndex={0}>
            <TableHead><TableRow><TableCell>Nhân viên</TableCell><TableCell>Phòng ban</TableCell><TableCell>Trạng thái</TableCell><TableCell>Số suất</TableCell>
              {showTypes && <TableCell>Loại suất</TableCell>}<TableCell>Tiền ăn</TableCell>{byDay && <TableCell>Vé tháng</TableCell>}</TableRow></TableHead>
            <TableBody>{visibleRows.map(row => {
              const entry = actionsById.get(row.userId);
              const booked = row.quantity > 0;
              return <TableRow key={row.userId}>
                <TableCell><b>{row.name}</b></TableCell><TableCell>{row.departmentName}</TableCell>
                <TableCell><AdminStatus label={booked ? 'Đã đặt' : 'Chưa đặt'} color={booked ? 'success' : 'default'} /></TableCell>
                <TableCell>{row.quantity}</TableCell>
                {showTypes && <TableCell>{booked ? [row.normalCount > 0 && row.normalCount + ' thường',
                  row.specialCount > 0 && row.specialCount + ' đặc biệt'].filter(Boolean).join(' · ') : '—'}</TableCell>}
                <TableCell>{displayMoney(row.totalAmount)}</TableCell>
                {byDay && <TableCell>{entry?.editable ? <Button type="button" disabled={busy}
                  onClick={() => toggleRegistration(entry)}>{entry.registered ? (entry.withdrawable ? 'Bỏ chọn' : 'Hủy vé') : 'Đăng ký'}</Button>
                  : <span title={entry?.lockReason || undefined}>—</span>}</TableCell>}
              </TableRow>;
            })}</TableBody>
          </AdminTable>
      </AdminCard> : <p className="admin-empty">Không có nhân viên trong bộ lọc này.</p>}
      {!byDay && <ButtonBase type="button" className="admin-text-button meal-overview__report-link"
        onClick={() => onOpenReport(month)}>Đối soát chi tiết</ButtonBase>}
    </>}
    {confirmation && <AdminConfirmation label={confirmation.action} danger={confirmation.row.registered}
      message={`${confirmation.action} suất ngày ${dateLabel(confirmation.date)} cho ${confirmation.row.name}?`}
      onClose={() => setConfirmation(null)} onConfirm={() => {
        const { row, date: mealDate } = confirmation;
        setConfirmation(null);
        updateRegistration(row, mealDate, !row.registered, null, row.withdrawable);
      }} />}
    {cancellation && <AdminCancellationDialog date={dateLabel(cancellation.date)} employeeName={cancellation.row.name}
      busy={busy} onClose={() => setCancellation(null)}
      onConfirm={reason => updateRegistration(cancellation.row, cancellation.date, false, reason, false)} />}
  </section>;
}

export function AdminRegistrationSettings() {
  const { notify } = useToast();
  const request = useRequestData(getRegistrationSettings);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const values = draft ?? (request.data && {
    cutoff: request.data.cutoff.slice(0, 5),
    cancelDeadline: request.data.cancelDeadline.slice(0, 5),
  });

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    try {
      await updateRegistrationSettings(values);
      setDraft(null);
      request.reload();
      notify('Đã lưu thời hạn đăng ký và hủy vé.', 'success');
    } catch (error) {
      notify(error.message || 'Không lưu được cấu hình thời hạn.', 'error');
    } finally {
      setSaving(false);
    }
  }

  return <>
    <RequestFeedback request={request} loadingText="Đang tải quy định..." />
    {values && <AdminCard component="form" className="admin-settings-card" onSubmit={save}>
      <h3>Thời hạn đăng ký và bỏ chọn</h3>
      <div className="admin-form-grid">
        <label>Thời điểm chốt đăng ký<input required type="time" value={values.cutoff}
          onChange={event => setDraft({ ...values, cutoff: event.target.value })} /></label>
        <label>Hạn bỏ chọn suất đã đăng ký<input required type="time" value={values.cancelDeadline}
          onChange={event => setDraft({ ...values, cancelDeadline: event.target.value })} /></label>
      </div>
      <p>Áp dụng theo giờ Việt Nam. Hạn bỏ chọn không vượt quá giờ chốt đăng ký.</p>
      <Button type="submit" variant="contained" sx={{ ml: 2 }} disabled={saving || !draft}>
        {saving ? 'Đang lưu...' : 'Lưu cấu hình'}
      </Button>
    </AdminCard>}
  </>;
}
