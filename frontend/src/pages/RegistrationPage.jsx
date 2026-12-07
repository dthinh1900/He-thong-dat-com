import ButtonBase from '@mui/material/ButtonBase';
import Paper from '@mui/material/Paper';
import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MonthCalendar from '../components/MonthCalendar';
import RegistrationLegend from '../components/RegistrationLegend';
import RegistrationSummary from '../components/RegistrationSummary';
import { useCurrentTime } from '../hooks/useCurrentTime';
import { useRegistration } from '../hooks/useRegistration';
import { useToast } from '../hooks/useToast';
import { formatVietnameseDate, shiftMonth } from '../utils/date';
import { isFriday, todayKey } from '../utils/mealDates';
import { MenuPopup } from '../features/registration/WeekMenuPopup';
import DepartmentLookupPanel from '../features/registration/DepartmentLookupPanel';
import FridayMealDialog from '../features/registration/FridayMealDialog';

export default function RegistrationPage() {
  const now = useCurrentTime();
  const { notify } = useToast();
  const [monthKey, setMonthKey] = useState(() => todayKey().slice(0, 7));
  const [activeFridayDate, setActiveFridayDate] = useState('');
  const fridayButton = useRef(null);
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
  function setMenuOpen(open) {
    const next = new URLSearchParams(params);
    if (open) next.set('menu', '1');
    else next.delete('menu');
    next.delete('menuDate');
    setParams(next, { replace: true });
  }
  function chooseDay(date, button) {
    const day = dayMap[date];
    if (!day) return;
    if (isFriday(date)) {
      if (day.editable || day.typeEditable) {
        fridayButton.current = button;
        setActiveFridayDate(date);
      }
      return;
    }
    if (!day.editable) return;
    const result = toggleDate(date);
    if (!result.ok) inform(result);
  }
  function closeFriday() {
    const button = fridayButton.current;
    setActiveFridayDate('');
    requestAnimationFrame(() => button?.focus());
  }
  function chooseFriday(type) {
    const result = chooseType(activeFridayDate, type);
    if (result.ok) closeFriday();
    else inform(result);
  }
  async function saveRegistration() {
    const result = await save();
    inform(result);
  }

  return <div className="registration-page registration-page--workspace">
    <div className="registration-workspace">
      <div className="registration-main-area is-visible">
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
            <RegistrationSummary className="registration-summary--bottom" selectedCount={selectedDays.length} totalTickets={totalTickets} totalAmount={totalAmount} priceSchedule={priceSchedule} priceStatus={loading ? 'loading' : loadError ? 'error' : 'empty'} onSelectAll={toggleAllWorkdays} allSelected={allWorkdaysSelected} editableCount={saving ? 0 : editableCount} draft={hasChanges} onMenuClick={() => setMenuOpen(true)} />
          </div>
          <div className="registration-panel__footer">
            {hasChanges && (
              <div className="registration-panel__unsaved">
                <span role="status">Có thay đổi chưa lưu</span>
                <ButtonBase className="preview-link" type="button" onClick={discardChanges} disabled={saving}>Hoàn tác</ButtonBase>
              </div>
            )}
            <ButtonBase className="button button--save" type="button" aria-describedby="registration-save-note"
              disabled={loading || saving || Boolean(loadError) || !hasChanges} onClick={saveRegistration}>
              {saving ? 'Đang lưu...' : 'Lưu đăng ký'}
            </ButtonBase>
            <p id="registration-save-note" className="registration-panel__save-note">Nhấn <strong>Lưu đăng ký</strong> để xác nhận.</p>
          </div>
        </Paper>
      </div>
    </div>
    {rosterOpen && <DepartmentLookupPanel onClose={() => setRosterOpen(false)} />}
    {activeFridayDate && dayMap[activeFridayDate] && (
      <FridayMealDialog day={dayMap[activeFridayDate]} cutoffTime={cutoffTime}
        selectedType={selectedSet.has(activeFridayDate) ? selectedTypes[activeFridayDate] : undefined}
        onChoose={chooseFriday} onClose={closeFriday} />
    )}
    {menuOpen && <MenuPopup key={menuDate || 'current'} weekDate={menuDate} onClose={() => setMenuOpen(false)} />}
  </div>;
}
