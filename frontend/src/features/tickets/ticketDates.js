import { todayKey, dateShift, isWorkday } from '../../utils/mealDates';

export function nextWorkday() {
  let date = dateShift(todayKey(), 1);
  while (!isWorkday(date)) date = dateShift(date, 1);
  return date;
}

export function marketMealDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const time = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const minutes = Number(time.hour) * 60 + Number(time.minute);
  let date = todayKey(now);
  if (minutes >= 12 * 60) date = dateShift(date, 1);
  while (!isWorkday(date)) date = dateShift(date, 1);
  return date;
}
