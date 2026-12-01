import { useEffect, useState } from 'react';
import { MONTH_LABELS } from '../constants/app';
import { getCalendarCells, parseMonthKey } from '../utils/date';
import { isFriday, todayKey } from '../utils/mealDates';

const WEEKDAY_LABELS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

export default function MonthCalendar({ monthKey, selectedSet, selectedTypes, dayMap, now, saving,
  onToggleDate, onViewCancelled, onPrevMonth, onNextMonth }) {
  const { year, monthIndex } = parseMonthKey(monthKey);
  const displayedMonth = monthIndex + 1;
  const today = todayKey(now);
  const [focusedDate, setFocusedDate] = useState(today);

  useEffect(() => {
    if (focusedDate.slice(0, 7) !== monthKey) {
      const firstDate = getCalendarCells(monthKey).find(Boolean)?.dateKey || `${monthKey}-01`;
      setFocusedDate(monthKey === today.slice(0, 7) ? today : firstDate);
    }
  }, [focusedDate, monthKey, today]);

  const displayedDate = focusedDate.slice(0, 7) === monthKey
    ? focusedDate : (monthKey === today.slice(0, 7) ? today : `${monthKey}-01`);
  const focusedInfo = dayMap[displayedDate];
  const hasOtherTickets = (focusedInfo?.ticketCount ?? 0) > (focusedInfo?.selected ? 1 : 0);
  const focusedIsSelected = selectedSet.has(displayedDate) || hasOtherTickets;

  function handleDateClick(date, cancelled) {
    setFocusedDate(date);
    if (cancelled) onViewCancelled(date);
    else onToggleDate(date);
  }

  return (
    <section className="month-calendar" aria-label={'Lịch đăng ký tháng ' + (monthIndex + 1) + '/' + year}>
      <div className="month-calendar__hero">
        <span className="month-calendar__checked" aria-label={focusedIsSelected ? 'Ngày đang xem đã chọn' : 'Ngày đang xem chưa chọn'}>
          {focusedIsSelected ? '✓' : ''}
        </span>
        <div className="month-calendar__hero-content" aria-live="polite">
          <div className="month-calendar__navigation">
            <button type="button" onClick={onPrevMonth} aria-label="Tháng trước">‹</button>
            <span className={`month-calendar__big-day${displayedMonth > 9 ? ' month-calendar__big-day--double' : ''}`}>{displayedMonth}</span>
            <button type="button" onClick={onNextMonth} aria-label="Tháng sau">›</button>
          </div>
          <span className="month-calendar__month-label">{MONTH_LABELS[monthIndex]} - {year}</span>
        </div>
      </div>
      <div className="month-calendar__body">
        <div className="month-calendar__weekdays" aria-hidden="true">
          {WEEKDAY_LABELS.map(day => <span key={day}>{day}</span>)}
        </div>
        <div className="month-calendar__days">
          {getCalendarCells(monthKey).map((cell, index) => {
            if (!cell) return <span key={'blank-' + index} aria-hidden="true" />;
            const date = cell.dateKey;
            const info = dayMap[date];
            const saved = Boolean(info?.selected);
            const selected = selectedSet.has(date);
            const ticketCount = info?.ticketCount ?? 0;
            let normalCount = info?.normalTicketCount ?? Math.max(0, ticketCount - (info?.specialTicketCount ?? 0));
            let specialCount = info?.specialTicketCount ?? 0;
            const savedType = info?.ticketType || 'NORMAL';
            const draftType = selectedTypes[date] || savedType || 'NORMAL';
            if (saved && !selected) {
              if (savedType === 'SPECIAL') specialCount = Math.max(0, specialCount - 1);
              else normalCount = Math.max(0, normalCount - 1);
            } else if (!saved && selected) {
              if (draftType === 'SPECIAL') specialCount += 1;
              else normalCount += 1;
            } else if (saved && selected && draftType !== savedType) {
              if (savedType === 'SPECIAL') specialCount = Math.max(0, specialCount - 1);
              else normalCount = Math.max(0, normalCount - 1);
              if (draftType === 'SPECIAL') specialCount += 1;
              else normalCount += 1;
            }
            const draftTicketCount = normalCount + specialCount;
            const cancelled = Boolean(info?.cancelledTickets?.length);
            const hasDraftOwnedTickets = draftTicketCount > 0;
            const active = hasDraftOwnedTickets;
            const friday = isFriday(date);
            const special = friday && specialCount > 0 && specialCount >= normalCount;
            const countLabel = friday && normalCount > 0 && specialCount > 0
              ? `${normalCount}-${specialCount}` : String(draftTicketCount);
            const changed = saved !== selected || (selected && selectedTypes[date] !== info?.ticketType);
            const lockReason = info?.editable ? null : (info?.lockReason || 'Đang tải trạng thái ngày.');
            const locked = !cancelled && Boolean(lockReason);
            const status = selected ? (special ? 'đã chọn suất đặc biệt' : 'đã chọn')
              : saved ? (special ? 'đã đăng ký suất đặc biệt' : 'đã đăng ký')
                : hasDraftOwnedTickets ? `đang sở hữu ${draftTicketCount} vé${friday ? `, ${normalCount} thường và ${specialCount} đặc biệt` : ''}` : 'chưa đăng ký';
            const draft = changed ? (selected ? '. Chọn suất (chưa lưu)' : '. Bỏ chọn (chưa lưu)') : '';
            const classes = ['month-calendar__date',
              active ? 'month-calendar__date--selected' : cancelled && 'month-calendar__date--cancelled',
              locked && 'month-calendar__date--locked', special && 'month-calendar__date--special',
              changed && 'month-calendar__date--draft', date === today && 'month-calendar__date--today'].filter(Boolean).join(' ');

            return <button type="button" key={date} className={classes}
              aria-current={date === today ? "date" : undefined} aria-pressed={cancelled ? undefined : selected} aria-haspopup={cancelled ? 'dialog' : undefined}
              disabled={saving || locked}
              aria-label={'Ngày ' + cell.day + '/' + (monthIndex + 1) + '/' + year + ': ' + status
                + (cancelled ? '. Có vé Admin đã hủy' : '') + draft
                + (lockReason ? '. ' + lockReason : '')}
              title={cancelled ? 'Xem vé đã hủy' : lockReason || 'Chọn / bỏ chọn ngày ăn'}
              onClick={() => handleDateClick(date, cancelled)}>
              {cell.day}
              {hasDraftOwnedTickets && <span className="month-calendar__ticket-count" aria-hidden="true">{countLabel}</span>}
              {cancelled && <span className="month-calendar__cancellation-mark" aria-hidden="true">×</span>}
            </button>;
          })}
        </div>
      </div>
    </section>
  );
}
