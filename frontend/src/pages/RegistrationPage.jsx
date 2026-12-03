import ButtonBase from '@mui/material/ButtonBase';
import Paper from '@mui/material/Paper';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MonthCalendar from '../components/MonthCalendar';
import RegistrationLegend from '../components/RegistrationLegend';
import RegistrationSummary from '../components/RegistrationSummary';
import { useCurrentTime } from '../hooks/useCurrentTime';
import { useRegistration } from '../hooks/useRegistration';
import { useToast } from '../hooks/useToast';
import { formatVietnameseDate, shiftMonth } from '../utils/date';
import { todayKey } from '../utils/mealDates';
import { MenuPopup } from '../features/registration/WeekMenuPopup';
import DepartmentLookupPanel from '../features/registration/DepartmentLookupPanel';
import FridaySpecialPanel from '../features/registration/FridaySpecialPanel';

export default function RegistrationPage() {
  const now = useCurrentTime();
  const { notify } = useToast();
  const [monthKey, setMonthKey] = useState(() => todayKey().slice(0, 7));
  const [activeFridayDate, setActiveFridayDate] = useState('');
  const [params, setParams] = useSearchParams();
  const menuOpen = params.get('menu') === '1';
  const menuDate = params.get('menuDate');
  const rosterOpen = params.get('tab') === 'department';
  const { selectedDays, selectedSet, selectedTypes, dayMap, toggleDate, chooseType,
    toggleAllWorkdays, allWorkdaysSelected, editableCount, totalAmount, totalTickets,
    priceSchedule, cutoffTime, cancelDeadline, hasChanges, loading, saving, loadError, save, discardChanges } = useRegistration(monthKey, now);

  function inform(result) { notify(result.message, result.type || (result.ok ? 'success' : 'error')); }
  function setRosterOpen(open) {
    const next = new URLSearchParams(params);
    if (open) next.set('tab', 'department');
    else next.delete('tab');
    setParams(next, { replace: true });
  }
  function setMenuOpen(open, date) {
    const next = new URLSearchParams(params);
    if (open) next.set('menu', '1');
    else next.delete('menu');
    if (open && date) next.set('menuDate', date);
    else next.delete('menuDate');
    setParams(next, { replace: true });
  }
  function chooseDay(date) {
    if (!dayMap[date]?.editable) return;
    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
    const result = toggleDate(date);

    // Clicking a Friday opens its type panel even when the click is
    // removing an already-saved ticket. Choosing a type in the panel
    // can add the ticket back; leaving it untouched keeps it cancelled.
    setActiveFridayDate(result.ok && weekday === 5 ? date : '');
    if (!result.ok) inform(result);
  }
  function selectAllDays() { setActiveFridayDate(''); toggleAllWorkdays(); }
  function chooseFriday(date, type) {
    const result = chooseType(date, type);
    if (!result.ok) inform(result);
  }
  async function saveRegistration() {
    const result = await save();
    inform(result);
  }

  return <div className="registration-page registration-page--workspace">
    <div className="registration-workspace">
      <div className="registration-main-area is-visible">
        <div className="registration-page__heading"><h1 className="registration-page__title">Đăng ký cơm</h1></div>
        <Paper component="section" elevation={0} className="registration-panel" aria-labelledby="registration-date">
          <div className="registration-panel__intro">
            <div className="registration-panel__date-row">
              <h2 id="registration-date">Ngày {formatVietnameseDate(now)}</h2>
              <ButtonBase type="button" className="preview-outlined" aria-haspopup="dialog"
                onClick={() => setRosterOpen(true)}>Tra cứu phòng</ButtonBase>
            </div>
            {cutoffTime && <p>
              Đăng ký trước {cutoffTime.slice(0, 5)}{cancelDeadline && <> và bỏ chọn trước {cancelDeadline.slice(0, 5)}</>} ngày liền trước ngày ăn (giờ Việt Nam).
              {' '}Không phục vụ thứ Bảy, Chủ nhật.
            </p>}
          </div>
          <RegistrationLegend />
          {loadError && <p className="form-message form-message--error" role="alert">{loadError}</p>}
          {loading && <p className="registration-panel__loading">Đang tải lịch đăng ký...</p>}
          <div className="registration-panel__body">
            <div className="registration-calendar-column">
              <MonthCalendar monthKey={monthKey} selectedSet={selectedSet} selectedTypes={selectedTypes} dayMap={dayMap} now={now} saving={saving} onToggleDate={chooseDay} onPrevMonth={() => setMonthKey(key => shiftMonth(key, -1))} onNextMonth={() => setMonthKey(key => shiftMonth(key, 1))} />
            </div>
            <div className="registration-side-column">
              <FridaySpecialPanel activeDate={activeFridayDate} onSelectDate={setActiveFridayDate} now={now} cutoffTime={cutoffTime} saving={saving} selectedSet={selectedSet} selectedTypes={selectedTypes} dayMap={dayMap} onChoose={chooseFriday} onViewMenu={date => setMenuOpen(true, date)} />
            </div>
            <RegistrationSummary className="registration-summary--bottom" selectedCount={selectedDays.length} totalTickets={totalTickets} totalAmount={totalAmount} priceSchedule={priceSchedule} priceStatus={loading ? 'loading' : loadError ? 'error' : 'empty'} onSelectAll={selectAllDays} allSelected={allWorkdaysSelected} editableCount={saving ? 0 : editableCount} draft={hasChanges} onMenuClick={() => setMenuOpen(true)} />
          </div>
          <div className="registration-panel__footer">{hasChanges && <div className="registration-panel__unsaved"><span role="status">Có thay đổi chưa lưu</span><ButtonBase className="preview-link" type="button" onClick={discardChanges} disabled={saving}>Hoàn tác</ButtonBase></div>}<ButtonBase className="button button--save" type="button" disabled={loading || saving || Boolean(loadError) || !hasChanges} onClick={saveRegistration}>{saving ? 'Đang lưu...' : 'Lưu đăng ký'}</ButtonBase></div>
        </Paper>
      </div>
    </div>
    {rosterOpen && <DepartmentLookupPanel onClose={() => setRosterOpen(false)} />}
    {menuOpen && <MenuPopup key={menuDate || 'current'} weekDate={menuDate} onClose={() => setMenuOpen(false)} />}
  </div>;
}
