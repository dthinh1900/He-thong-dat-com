import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { dateShift, todayKey } from '../src/utils/mealDates.js';

// Launch a headless Chromium/Edge with a dedicated profile/devtools port first.
const mode = 'api';
const frontend = process.env.MEAL_SMOKE_ORIGIN ?? 'http://localhost:5173';
const apiOrigin = process.env.MEAL_SMOKE_API_ORIGIN ?? frontend;
const debuggerOrigin = process.env.MEAL_SMOKE_DEBUGGER ?? 'http://127.0.0.1:9223';
const output = process.env.MEAL_SMOKE_OUTPUT ?? '../.local/browser-smoke';
const layoutOnly = process.argv.includes('--layout-only');
const pricesAndFriday = process.argv.includes('--prices-friday');
const calendarRates = process.argv.includes('--calendar-rates');
const calendarRatio = process.argv.includes('--calendar-ratio');
const desktopWidths = [1440, 1366, 1280];
const mobileWidths = [320, 375, 430];
const calendarWidths = [320, 390, 430, 650, 760, 900, 901, 1000, 1100, 1250, 1280, 1440, 1600];
const fridayCell = '.month-calendar__date[aria-haspopup="dialog"]:enabled';
const fridayOptions = '.friday-meal__options button';
const employee = process.env.MEAL_SMOKE_EMPLOYEE;
const admin = process.env.MEAL_SMOKE_ADMIN;
const password = process.env.MEAL_SMOKE_PASSWORD;
const adminPassword = process.env.MEAL_SMOKE_ADMIN_PASSWORD ?? password;
assert.ok(employee && admin && password, 'Supply test usernames and passwords for an isolated database.');

const newTarget = await fetch(`${debuggerOrigin}/json/new?about:blank`, { method: 'PUT' });
assert.ok(newTarget.ok, 'Could not create an isolated browser tab.');
const target = await newTarget.json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
const pending = new Map();
const requests = new Map();
const responses = [];
const assetErrors = [];
const exceptions = [];
let sequence = 0;
socket.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (message.id) {
    const call = pending.get(message.id);
    if (!call) return;
    pending.delete(message.id);
    if (message.error) call.reject(Error(message.error.message));
    else call.resolve(message.result);
  } else if (message.method === 'Network.requestWillBeSent') {
    requests.set(message.params.requestId, message.params.request.method);
  } else if (message.method === 'Network.responseReceived') {
    const { requestId, response } = message.params;
    const { pathname, origin } = new URL(response.url);
    if (pathname.startsWith('/api/')) responses.push({ pathname, origin, method: requests.get(requestId), status: response.status });
    else if (response.status >= 400) assetErrors.push({ pathname, status: response.status });
  } else if (message.method === 'Runtime.exceptionThrown') {
    const detail = message.params.exceptionDetails;
    exceptions.push(detail.exception?.description ?? detail.text);
  } else if (message.method === 'Page.javascriptDialogOpening') {
    send('Page.handleJavaScriptDialog', { accept: true }).catch(() => {});
  }
});
await new Promise((resolve, reject) => {
  socket.addEventListener('open', resolve, { once: true });
  socket.addEventListener('error', reject, { once: true });
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
  return result.result.value;
}
async function until(expression, description) {
  for (let attempt = 0; attempt < 160; attempt++) {
    if (await evaluate(expression)) return;
    await delay(125);
  }
  const location = await evaluate('location.pathname');
  throw Error(`Timeout: ${description}. Route: ${location}. API statuses: ${JSON.stringify(responses.slice(-8))}. Asset errors: ${JSON.stringify(assetErrors.slice(-8))}`);
}
async function visit(route, title) {
  await send('Page.navigate', { url: frontend + route });
  await until(`location.pathname === ${JSON.stringify(route.split('?')[0])} && document.body?.innerText.includes(${JSON.stringify(title)})`, `${route} shows ${title}`);
}
async function fill(selector, value) {
  await evaluate(`(() => {
    const field = document.querySelector(${JSON.stringify(selector)});
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value').set;
    setter.call(field, ${JSON.stringify(String(value))});
    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);
}
async function clickText(selector, text) {
  const clicked = await evaluate(`(() => {
    const button = [...document.querySelectorAll(${JSON.stringify(selector)})].find(item => item.textContent.trim().includes(${JSON.stringify(text)}));
    if (!button || button.disabled) return false;
    button.click();
    return true;
  })()`);
  assert.ok(clicked, `Could not click ${text}`);
}
async function signIn(username) {
  await visit('/dang-nhap', 'Đăng nhập');
  await until("!!document.querySelector('#username') && !!document.querySelector('#password')", 'sign-in form is mounted');
  await fill('#username', username);
  await fill('#password', username === admin ? adminPassword : password);
  await clickText('button[type=submit]', 'Đăng nhập');
  await until("location.pathname === '/dang-ky' && !!document.querySelector('.month-calendar')", 'sign-in opens registration');
}
async function signOut() {
  await evaluate("document.querySelector('.account-menu__trigger').click()");
  await clickText('.account-menu__dropdown button', 'Đăng xuất');
  await until("location.pathname === '/dang-nhap'", 'sign-out opens login');
}
async function viewport(width, height) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await until(`innerWidth === ${width}`, `viewport updated to ${width}px`);
}
async function capture(name) {
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  await writeFile(path.join(output, `${mode}-${name}.png`), Buffer.from(data, 'base64'));
}

async function openFriday(selector = fridayCell) {
  await until(`!!document.querySelector(${JSON.stringify(selector)})`, 'editable Friday is shown');
  await evaluate(`(() => {
    const day = document.querySelector(${JSON.stringify(selector)});
    day.focus();
    day.click();
  })()`);
  await until("!!document.querySelector('.friday-meal')", 'Friday meal dialog is open');
}

async function openCompactNavigation(selector) {
  await evaluate(`document.querySelector('${selector} .compact-navigation__trigger').click()`);
  assert.ok(await evaluate(`(() => {
    const list = document.querySelector('${selector} .compact-navigation__items');
    const buttons = list.querySelectorAll('button');
    return list.dataset.expanded === 'true' && getComputedStyle(list).overflowY === 'auto'
      && buttons[0].offsetTop < buttons[1].offsetTop && list.scrollWidth <= list.clientWidth + 1;
  })()`), `${selector} opens as a vertically scrollable list`);
}

async function verifyCalendarRatio() {
  const loaded = "!document.querySelector('.registration-panel__loading, .registration-panel [role=alert]')";
  await until(loaded, 'registration calendar is ready');
  const measure = () => evaluate(`(() => {
    const board = document.querySelector('.month-calendar');
    const frame = board.getBoundingClientRect();
    const yellow = board.querySelector('.month-calendar__body').getBoundingClientRect();
    const hero = board.querySelector('.month-calendar__hero').getBoundingClientRect();
    const weekdays = board.querySelector('.month-calendar__weekdays');
    const gridElement = board.querySelector('.month-calendar__days');
    const days = gridElement.getBoundingClientRect();
    const first = board.querySelector('.month-calendar__date');
    const circle = first.getBoundingClientRect();
    const legend = document.querySelector('.registration-legend__dot').getBoundingClientRect();
    const summaryCard = document.querySelector('.registration-summary--bottom');
    const summary = summaryCard.getBoundingClientRect();
    const layout = board.closest('.registration-panel__body').getBoundingClientRect();
    const total = summaryCard.querySelector('.registration-summary__total').getBoundingClientRect();
    const close = (a, b) => Math.abs(a - b) < 1;
    const sameSize = (a, b) => close(a.width, b.width) && close(a.height, b.height);
    const grid = getComputedStyle(gridElement);
    const badge = board.querySelector('.month-calendar__ticket-count');
    const centerX = node => {
      const rect = node.getBoundingClientRect();
      return rect.left + rect.width / 2;
    };
    const headers = Array.from(weekdays.children, centerX);
    const columnSteps = headers.slice(1).map((x, index) => x - headers[index]);
    const cells = Array.from(gridElement.children);
    const nextRow = cells[cells.indexOf(first) + headers.length].getBoundingClientRect();
    const axisErrors = cells.flatMap((cell, index) => cell.matches('button')
      ? [Math.abs(centerX(cell) - headers[index % headers.length])] : []);
    return {
      width: yellow.width, height: yellow.height, diameter: circle.width, cellHeight: circle.height, legend: legend.width,
      frameWidth: frame.width, heroHeight: hero.height,
      sideBySide: summary.left >= frame.right && close(frame.top, summary.top),
      cardsStacked: frame.bottom <= summary.top && close(frame.left + frame.width / 2, summary.left + summary.width / 2),
      sameSize: sameSize(frame, summary),
      centered: close(Math.min(frame.left, summary.left) + Math.max(frame.right, summary.right), layout.left + layout.right),
      panelsFit: summaryCard.scrollWidth <= summaryCard.clientWidth + 1,
      panelOverflow: getComputedStyle(summaryCard).overflowY,
      totalVisible: total.top >= summary.top && total.bottom <= summary.bottom,
      top: weekdays.getBoundingClientRect().top - yellow.top, bottom: yellow.bottom - days.bottom,
      left: days.left - yellow.left, right: yellow.right - days.right,
      columnGap: parseFloat(grid.columnGap), rowGap: parseFloat(grid.rowGap),
      columnStep: columnSteps[0], rowStep: nextRow.top - circle.top,
      columnVariance: Math.max(...columnSteps) - Math.min(...columnSteps),
      maxAxisError: Math.max(...axisErrors),
      monthAbove: hero.bottom <= yellow.top + 1,
      columns: grid.gridTemplateColumns.split(' ').length, rows: grid.gridTemplateRows.split(' ').length,
      dateFont: parseFloat(getComputedStyle(first).fontSize),
      weekdayFont: parseFloat(getComputedStyle(weekdays.firstElementChild).fontSize),
      badgeFont: badge && parseFloat(getComputedStyle(badge).fontSize),
      fits: board.scrollWidth <= board.clientWidth + 1,
    };
  })()`);
  for (const width of [...calendarWidths].reverse()) {
    await viewport(width, 1100);
    const size = await measure();
    assert.ok(size.fits && size.monthAbove && size.columns === 7, `calendar layout at ${width}px`);
    assert.ok(size.frameWidth <= 344 && size.heroHeight <= 56, `compact calendar frame and header at ${width}px`);
    assert.ok(Math.abs(size.diameter - size.cellHeight) < 0.2, `round days at ${width}px`);
    assert.ok(Math.abs(size.diameter - size.legend) <= 2, `dates and legend dots are similar at ${width}px`);
    assert.ok([size.top, size.right, size.bottom, size.left].every(padding => Math.abs(padding - 12) < 1),
      `the frame fits the grid with equal padding at ${width}px`);
    assert.ok(size.maxAxisError < 0.2 && size.columnVariance < 0.2, `weekdays align with evenly spaced columns at ${width}px`);
    assert.ok(size.columnGap >= 6 && size.columnGap <= 12 && size.rowGap === size.columnGap, `compact gaps at ${width}px`);
    assert.ok(Math.abs(size.columnStep - size.rowStep) < 0.2, `equal horizontal and vertical spacing at ${width}px`);
    assert.ok(size.dateFont >= 12 && size.dateFont <= 15, `readable date numbers at ${width}px`);
    assert.ok(size.weekdayFont >= 10 && size.weekdayFont <= 14, `readable weekdays at ${width}px`);
    if (size.badgeFont) assert.ok(size.badgeFont >= 10, `readable ticket count at ${width}px`);
    assert.ok(size.centered, `calendar and summary are centered at ${width}px`);
    if (width >= 1250) assert.ok(size.sideBySide && size.sameSize, `matching panels sit side by side at ${width}px`);
    else assert.ok(size.cardsStacked, `panels stack at ${width}px`);
    assert.ok(size.panelsFit && size.panelOverflow === 'auto', `panel overflow is handled at ${width}px`);
    assert.ok(size.totalVisible, `monthly total stays visible at ${width}px`);
    if ([390, 900, 1100, 1280, 1600].includes(width)) await capture(`calendar-ratio-${width}`);
  }

  for (const width of [901, 900]) {
    await viewport(width, 800);
    const size = await measure();
    assert.ok(size.cardsStacked && size.centered,
      `the stacked layout stays centered across the sidebar breakpoint at ${width}px`);
  }

  await viewport(1280, 1100);
  assert.ok(await evaluate(`(() => {
    const card = document.querySelector('.registration-summary--bottom');
    const prices = card.querySelector('.registration-summary__price-list');
    const total = card.querySelector('.registration-summary__total');
    const extraRates = document.createElement('span');
    extraRates.style.minHeight = '400px';
    prices.append(extraRates);
    try {
      prices.scrollTop = prices.scrollHeight;
      return prices.scrollTop > 0 && total.getBoundingClientRect().bottom <= card.getBoundingClientRect().bottom;
    } finally {
      extraRates.remove();
      prices.scrollTop = 0;
    }
  })()`), 'a long price list scrolls independently and keeps the total visible');
  const months = new Map();
  for (let attempt = 0; attempt < 12; attempt++) {
    const size = await measure();
    months.set(size.rows, size);
    if (months.has(5) && months.has(6)) break;
    const label = await evaluate("document.querySelector('.month-calendar').getAttribute('aria-label')");
    await evaluate("document.querySelector('.month-calendar__navigation button:last-child').click()");
    await until(`document.querySelector('.month-calendar').getAttribute('aria-label') !== ${JSON.stringify(label)} && ${loaded}`,
      'next month has loaded');
  }
  assert.ok(months.has(5) && months.has(6), 'the calendar was measured with five and six rows');
  const five = months.get(5);
  const six = months.get(6);
  assert.ok(Math.abs(six.height - five.height - six.diameter - six.rowGap) < 1, 'the yellow background fits one additional row');
  const visibleMonth = await evaluate("document.querySelector('.month-calendar').getAttribute('aria-label')");
  await evaluate("document.querySelector('.month-calendar__navigation button:first-child').click()");
  await until(`document.querySelector('.month-calendar').getAttribute('aria-label') !== ${JSON.stringify(visibleMonth)} && ${loaded}`,
    'previous month has loaded');
  assert.ok(responses.some(entry => entry.pathname === '/api/meal-registrations/month' && entry.status === 200));
  assert.ok(!responses.some(entry => entry.pathname === '/api/meal-registrations' && entry.method === 'POST'));
}

async function verifyRegistrationLayout() {
  await until("!document.querySelector('.registration-panel__loading')", 'registration loaded');
  for (const width of desktopWidths) {
    await viewport(width, 900);
    const layout = await evaluate(`(() => {
      const bounds = selector => document.querySelector(selector).getBoundingClientRect();
      return {
        tabs: getComputedStyle(document.querySelector('.registration-mobile-tabs')).display,
        roster: bounds('.registration-department-area').width,
        panel: bounds('.registration-panel').width,
        centered: Math.abs(bounds('.registration-panel').left + 406 - document.documentElement.clientWidth / 2) < 2,
        summaryOnRight: bounds('.month-calendar').right <= bounds('.registration-summary').left,
        fits: document.documentElement.scrollWidth <= innerWidth + 1,
      };
    })()`);
    assert.equal(layout.tabs, 'grid', `fork desktop tabs at ${width}px`);
    assert.ok(layout.roster === 0 && layout.panel === 812 && layout.centered && layout.summaryOnRight && layout.fits,
      `centered fork layout at ${width}px: ${JSON.stringify(layout)}`);
    await capture(`desktop-${width}`);
  }
  await clickText('.registration-mobile-tabs button', 'Tra cứu phòng');
  await until("!!document.querySelector('.registration-lookup-card__table-wrap')?.offsetWidth", 'desktop roster tab loads');
  await clickText('.registration-mobile-tabs button', 'Đăng ký cơm');
  for (const width of mobileWidths) {
    await viewport(width, 844);
    assert.equal(await evaluate("getComputedStyle(document.querySelector('.registration-mobile-tabs')).display"), 'none');
    await openCompactNavigation('.registration-navigation');
    await capture(`mobile-menu-${width}`);
    await clickText('.registration-mobile-tabs button', 'Tra cứu phòng');
    await until("document.querySelector('.registration-department-area').classList.contains('is-visible')", 'roster opens from mobile menu');
    assert.ok(await evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), `page fits at ${width}px`);
    await openCompactNavigation('.registration-navigation');
    await clickText('.registration-mobile-tabs button', 'Đăng ký cơm');
  }
  await evaluate("document.querySelector('.account-menu__trigger').click()");
  assert.ok(await evaluate("!!document.querySelector('.account-menu__icon').offsetWidth && getComputedStyle(document.querySelector('.account-menu__dropdown')).overflowY === 'auto'"));
  assert.equal(await evaluate("[...document.querySelectorAll('.account-menu__dropdown a')].filter(link => link.pathname === '/thuc-don').length"), 0);
  await evaluate("document.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape'}))");
  await viewport(1366, 900);
}

async function verifyMenuPopup() {
  await clickText('.registration-summary__actions button', 'Xem thực đơn');
  await until("!!document.querySelector('.preview-modal img') || document.querySelector('.preview-modal')?.innerText.includes('Chưa có')", 'menu resolves to image or empty state');
  await clickText('.preview-modal footer button', 'Đóng');
  await send('Page.navigate', { url: frontend + '/thuc-don' });
  await until("location.pathname === '/dang-ky' && !!document.querySelector('.preview-modal')", 'old menu URL opens the registration popup');
  await clickText('.preview-modal footer button', 'Đóng');
  await until("!document.querySelector('.preview-modal') && !location.search.includes('menu=')", 'popup closes in place');
}

async function verifyCalendarRates() {
  const total = '.registration-summary__total dd';
  const canSave = "document.querySelector('.registration-panel__footer button:enabled')";
  async function expectTotal(value) {
    await until(`document.querySelector('${total}')?.textContent === '${value} VNĐ'`, `calendar total is ${value} VND`);
  }
  async function expectSaveNote() {
    assert.ok(await evaluate(`(() => {
      const note = document.querySelector('.registration-panel__save-note');
      const button = document.querySelector('.registration-panel__footer .button--save');
      const text = 'Nhấn Lưu đăng ký để xác nhận.';
      return note?.textContent === text && button?.nextElementSibling === note
        && note.getBoundingClientRect().top >= button.getBoundingClientRect().bottom
        && document.querySelector('.registration-panel').textContent.split(text).length === 2;
    })()`), 'the confirmation note appears once below the save button');
  }
  await until("!document.querySelector('.registration-panel__loading')", 'calendar loads');
  await expectSaveNote();
  const initialTotal = await evaluate(`document.querySelector('${total}').textContent`);
  assert.match(initialTotal, /VNĐ$/);
  const baseline = Number(initialTotal.replace(/\D/g, ''));
  const freeFriday = `${fridayCell}[aria-pressed="false"]`;
  assert.equal(await evaluate(`!!${canSave}`), false);
  const lockedDay = '.month-calendar__date:disabled';
  await evaluate(`document.querySelector('${lockedDay}').click()`);
  assert.equal(await evaluate("!!document.querySelector('.friday-meal')"), false);
  const weekday = '.month-calendar__date:enabled:not([aria-haspopup])[aria-pressed="false"]';
  await evaluate(`document.querySelector('${weekday}').click()`);
  assert.equal(await evaluate("!!document.querySelector('.friday-meal')"), false);
  assert.equal(await evaluate(`!!${canSave}`), true);
  await clickText('.registration-panel__unsaved button', 'Hoàn tác');

  await openFriday(freeFriday);
  assert.equal(await evaluate(`(() => {
    const dialog = document.querySelector('.friday-meal');
    return dialog.textContent.includes('Xem ảnh thực đơn tuần')
      || dialog.textContent.includes('Nhấn Lưu đăng ký để xác nhận.');
  })()`), false);
  const dateParts = await evaluate("document.querySelector('.friday-meal').closest('[role=dialog]').querySelector('h2').textContent.split(' · ').at(-1)");
  const [day, month, year] = dateParts.split('/');
  const selectedFriday = `${fridayCell}[aria-label^="Ngày ${Number(day)}/${Number(month)}/${year}:"][aria-pressed="true"]`;
  assert.equal(await evaluate("document.activeElement.closest('[role=dialog]') !== null"), true);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await until("!document.querySelector('.friday-meal')", 'Escape closes Friday dialog');
  await until(`document.activeElement.matches(${JSON.stringify(freeFriday)})`, 'focus returns to the Friday cell');
  assert.equal(await evaluate(`document.querySelector('${total}').textContent`), initialTotal);
  assert.equal(await evaluate(`!!${canSave}`), false);
  await openFriday(freeFriday);
  const amounts = await evaluate(`Array.from(document.querySelectorAll('${fridayOptions} strong'), price => Number(price.textContent.replace(/\\D/g, '')))`);
  const [normal, special] = amounts;
  assert.ok(normal > 0 && special > 0);
  await clickText(fridayOptions, 'Suất thường');
  await expectTotal((baseline + normal).toLocaleString('vi-VN'));
  assert.equal(await evaluate("!!document.querySelector('.friday-meal')"), false);
  await clickText('.registration-summary__actions button', 'Xem thực đơn');
  await until("!!document.querySelector('.preview-modal img') || /Tuần này chưa có ảnh|Chưa có thực đơn tuần này/i.test(document.querySelector('.preview-modal')?.innerText)",
    'the monthly summary still opens the weekly menu');
  await clickText('.preview-modal footer button', 'Đóng');
  await until("!document.querySelector('.preview-modal')", 'weekly menu closes');
  await openFriday(selectedFriday);
  await viewport(1440, 900);
  await capture('friday-meal-desktop');
  for (const width of mobileWidths) {
    await viewport(width, 844);
    assert.ok(await evaluate(`(() => {
      const dialog = document.querySelector('.friday-meal').closest('[role=dialog]').getBoundingClientRect();
      return dialog.left >= 0 && dialog.right <= innerWidth && Math.abs(dialog.left + dialog.right - innerWidth) < 1;
    })()`), `Friday dialog is centered at ${width}px`);
  }
  await capture('friday-meal-mobile');
  await clickText(fridayOptions, 'Suất đặc biệt');
  await expectTotal((baseline + special).toLocaleString('vi-VN'));
  await expectSaveNote();
  assert.ok(!responses.some(r => r.pathname === '/api/meal-registrations' && r.method === 'POST'));
  await clickText('.registration-panel__footer button', 'Lưu đăng ký');
  await until("!document.querySelector('.registration-panel__unsaved')", 'calendar changes are saved');
  await visit('/dang-ky', 'Tổng kết tháng');
  await expectTotal((baseline + special).toLocaleString('vi-VN'));
  const savedSpecial = `${selectedFriday}.month-calendar__date--special`;
  await openFriday(savedSpecial);
  assert.equal(await evaluate(`document.querySelector('${fridayOptions}[aria-pressed="true"]').textContent.includes('Suất đặc biệt')`), true);
  await clickText('.friday-meal__actions button', 'Bỏ chọn ngày');
  await expectTotal(baseline.toLocaleString('vi-VN'));
  await clickText('.registration-panel__unsaved button', 'Hoàn tác');
  await expectTotal((baseline + special).toLocaleString('vi-VN'));
  assert.ok(responses.some(r => r.pathname === '/api/meal-registrations' && r.method === 'POST' && r.status === 200));
}

async function verifyDepartmentColumns(selector) {
  const headers = await evaluate(`Array.from(document.querySelectorAll(${JSON.stringify(selector)}), table =>
    Array.from(table.querySelectorAll('th'), heading => Math.round(heading.getBoundingClientRect().left)))`);
  assert.ok(headers.length > 1, 'more than one department is visible');
  assert.ok(headers.every(row => row.join(',') === headers[0].join(',')), `${selector}: columns align across departments`);
}

async function verifyAdminPeople() {
  await clickText('.admin-nav button', 'Nhân viên & phòng ban');
  await until("!!document.querySelector('.admin-table--employees tbody tr')", 'people table has employees');
  await verifyDepartmentColumns('.admin-table--employees');
  await capture('admin-people');
  await clickText('.admin-table button', 'Chi tiết');
  await until("!!document.querySelector('.admin-employee-modal')", 'employee detail opens');
  await evaluate("document.querySelector('.admin-employee-modal button[aria-label=Đóng]').click()");
}

async function verifyPeopleLayout() {
  await signOut();
  await signIn(admin);
  await visit('/admin', 'Tổng quan');
  await verifyAdminPeople();
  await viewport(375, 844);
  assert.ok(await evaluate(`(() => {
    const wrap = document.querySelector('.admin-table--employees').parentElement;
    return wrap.scrollWidth > wrap.clientWidth && getComputedStyle(wrap).overflowX === 'auto'
      && document.documentElement.scrollWidth <= innerWidth;
  })()`), 'on mobile only the table region scrolls horizontally');
  await openCompactNavigation('.admin-navigation');
  await capture('admin-mobile-nav');
  await clickText('.admin-nav button', 'Đăng ký & giao dịch');
  await until("!!document.querySelector('.admin-ticket-navigation')", 'admin ticket navigation opens');
  await evaluate("document.querySelector('.admin-registration-filters input[type=checkbox]').click()");
  await until("document.querySelectorAll('.admin-table--roster').length > 1", 'department registration tables load');
  await verifyDepartmentColumns('.admin-table--roster');
  await openCompactNavigation('.admin-ticket-navigation');
  await capture('admin-mobile-ticket-nav');
  await clickText('.preview-subnav button', 'Lịch sử trao đổi');
  await until("document.body.innerText.includes('Nhật ký chợ vé')", 'ticket submenu opens transfer history');
  for (const endpoint of ['/api/auth/login', '/api/meal-registrations/month', '/api/departments/roster', '/api/admin/employees']) {
    assert.ok(responses.some(entry => entry.pathname === endpoint && entry.status === 200), `${endpoint} loaded via API`);
  }
  assert.ok(responses.every(response => response.origin === apiOrigin), 'API requests use the configured origin');
}

async function verifyPricesAndFriday() {
  await signOut();
  await signIn(admin);
  await visit('/admin', 'Tổng quan');
  await clickText('.admin-nav button', 'Thực đơn & giá vé');
  const table = '.admin-price-table';
  const normal = `${table} tbody tr:first-child`;
  const special = `${table} tbody tr:nth-child(2)`;
  await until(`document.querySelector('${normal} td:nth-child(2) strong')?.innerText.includes('25.000')
    && document.querySelector('${special} td:nth-child(2) strong')?.innerText.includes('40.000')`, 'standard prices are effective');
  const earliestDate = dateShift(todayKey(), 1);
  for (const [label, row, price] of [['vé thường', normal, 26000], ['vé thường', normal, 25000], ['vé đặc biệt', special, 40000]]) {
    const dateInput = `document.querySelector('${row} input[type=date]')`;
    await until(`${dateInput}?.min === ${JSON.stringify(earliestDate)} && !${dateInput}.readOnly
      && ${dateInput}.value === ${JSON.stringify(earliestDate)}
      && !document.querySelector('${row} button').disabled`, 'tomorrow is the earliest start date');
    await fill(`input[aria-label="Giá mới ${label}"]`, price);
    await clickText(`${row} button`, 'Lưu giá');
    await until(`document.querySelector('${row} td:nth-child(2) small:last-child')?.innerText.includes(${JSON.stringify(price.toLocaleString('vi-VN'))})
      && !document.querySelector('${row} button').disabled`, 'the future price is saved and reloaded');
  }
  assert.match(await evaluate(`document.querySelector('${normal} td:nth-child(2) strong').innerText`), /25\.000/);
  if (process.env.MEAL_SMOKE_MENU_FILE) {
    await send('DOM.enable');
    const { root } = await send('DOM.getDocument');
    const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: '.admin-menu-card input[type=file]' });
    await send('DOM.setFileInputFiles', { nodeId, files: [process.env.MEAL_SMOKE_MENU_FILE] });
    await until("!!document.querySelector('.admin-menu-actions button:last-child:enabled')", 'admin can save the selected image');
    await clickText('.admin-menu-actions button', 'Lưu ảnh');
    await until("!!document.querySelector('.admin-menu-preview') && document.querySelector('.admin-menu-actions button:last-child').disabled", 'admin saves the image');
  }
  await signOut();
  await signIn(employee);
  await until("!document.querySelector('.registration-panel__loading')", 'registration data loaded');
  const movedToNextMonth = !await evaluate(`!!document.querySelector(${JSON.stringify(fridayCell)})`);
  if (movedToNextMonth) {
    await evaluate("document.querySelector('.month-calendar__navigation button:last-child').click()");
  }
  await openFriday();
  assert.match(await evaluate("document.querySelector('.friday-meal').innerText"), /40\.000/);
  async function saveSelection() {
    if (await evaluate("!!document.querySelector('.registration-panel__unsaved')")) {
      await clickText('.registration-panel__footer button', 'Lưu đăng ký');
      await until("!document.querySelector('.registration-panel__unsaved')", 'registration save completes');
    }
  }
  await clickText(fridayOptions, 'Suất thường');
  await saveSelection();
  await openFriday();
  await clickText(fridayOptions, 'Suất đặc biệt');
  await saveSelection();
  await visit('/dang-ky', 'Hệ thống đăng ký cơm trưa');
  await until("!document.querySelector('.registration-panel__loading')", 'saved calendar reloads');
  if (movedToNextMonth) {
    await evaluate("document.querySelector('.month-calendar__navigation button:last-child').click()");
  }
  await openFriday();
  assert.equal(await evaluate(`document.querySelector('${fridayOptions}[aria-pressed="true"]').textContent.includes('Suất đặc biệt')`), true);
  await capture('friday-special');
  await evaluate("document.querySelector('.friday-meal').closest('[role=dialog]').querySelector('button[aria-label=Đóng]').click()");
  if (process.env.MEAL_SMOKE_MENU_FILE) {
    await clickText('.registration-summary__actions button', 'Xem thực đơn');
    await until("document.querySelector('.preview-modal img')?.naturalWidth === 1", 'employee loads uploaded PNG');
    await clickText('.preview-modal footer button', 'Đóng');
    assert.ok(responses.some(r => r.pathname === '/api/admin/menus' && r.method === 'PUT' && r.status === 200));
  }
  assert.ok(responses.filter(r => r.pathname === '/api/admin/meal-prices' && r.method === 'POST' && r.status === 201).length >= 3);
  assert.ok(responses.some(r => r.pathname === '/api/meal-registrations' && r.method === 'POST' && r.status === 200));
}

async function verifyRegistrationWrite() {
  const findFree = `[...document.querySelectorAll('.month-calendar__date')].findIndex(
    button => !button.disabled && !button.hasAttribute('aria-haspopup') && button.getAttribute('aria-pressed') === 'false')`;
  let index = await evaluate(findFree);
  if (index === -1) {
    await evaluate("document.querySelector('.month-calendar__navigation button:last-child').click()");
    await until(`(${findFree}) >= 0`, 'next month has a day available to register');
    index = await evaluate(findFree);
  }
  const dayButton = `document.querySelectorAll('.month-calendar__date')[${index}]`;
  for (const selected of [true, false]) {
    await evaluate(`${dayButton}.click()`);
    await clickText('.registration-panel__footer button', 'Lưu đăng ký');
    await until(`!document.querySelector('.registration-panel__unsaved') && ${dayButton}?.getAttribute('aria-pressed') === '${selected}'`,
      selected ? 'registration was saved' : 'registration was cancelled');
  }
}

async function verifyWorkflows() {
  const selectAll = await evaluate("document.querySelector('.registration-summary__actions button')?.textContent.trim()");
  if (selectAll === 'Chọn tất cả') {
    const canSelect = await evaluate("!document.querySelector('.registration-summary__actions button').disabled");
    if (canSelect) {
      await clickText('.registration-summary__actions button', 'Chọn tất cả');
      await until("!!document.querySelector('.registration-panel__unsaved')", 'select-all shows draft changes');
      await clickText('.registration-summary__actions button', 'Bỏ chọn tất cả');
    }
  }
  await visit('/dang-ky', 'Hệ thống đăng ký cơm trưa');
  await until("!document.querySelector('.registration-panel__loading')", 'saved calendar loads');
  await verifyRegistrationWrite();
  await visit('/thong-tin-ca-nhan', 'Thông tin cá nhân');
  await until("!!document.querySelector('#full-name')?.value", 'profile data loaded');
  await clickText('.profile-form button[type=submit]', 'Lưu');
  await until("document.querySelector('.app-toast--success')?.textContent.includes('Đã cập nhật thông tin cá nhân')", 'profile save succeeds');
  await visit('/mua-them-ve', 'Mua thêm vé');
  await until("document.querySelector('.preview-purchase-quote')?.innerText.includes('25.000') && !document.querySelector('.preview-form button').disabled", 'configured price loads');
  await fill('.preview-form input[type=number]', 2);
  await until("document.querySelector('.preview-purchase-quote')?.innerText.includes('50.000')", 'quote reflects quantity');
  await fill('.preview-form input[type=number]', 1);
  await capture('purchase-price');
  const reason = `Browser smoke ${Date.now()}`;
  await fill('.preview-form textarea', reason);
  await clickText('.preview-form button', 'Gửi yêu cầu');
  await until(`document.querySelector('.preview-table')?.innerText.includes(${JSON.stringify(reason)})`, 'purchase is in employee history');
  assert.ok(await evaluate(`Array.from(document.querySelectorAll('.preview-table tbody tr')).some(row =>
    row.innerText.includes(${JSON.stringify(reason)}) && row.innerText.includes('25.000'))`), 'saved total equals preview');
  await visit('/trao-doi-ve', 'Chuyển nhượng vé');
  await until("!document.body.innerText.includes('Đang tải chợ vé') && !!document.querySelector('.preview-market-sell')", 'market data loaded');
  await signOut();
  await signIn(admin);
  await visit('/admin', 'Tổng quan');
  await verifyAdminPeople();
  await clickText('.admin-nav button', 'Thực đơn & giá vé');
  await until("!!document.querySelector('.admin-price-table tbody tr')", 'admin menu and price fields load');
  await clickText('button', 'Đăng ký & giao dịch');
  await until("Array.from(document.querySelectorAll('button')).some(b => b.textContent.includes('Duyệt mua thêm'))", 'admin ticket tabs visible');
  await clickText('button', 'Quy định');
  await until("!!document.querySelector('.admin-settings-card input[type=time]')?.value", 'registration settings load');
  await clickText('button', 'Duyệt mua thêm');
  await until(`[...document.querySelectorAll('tr')].some(row => row.innerText.includes(${JSON.stringify(reason)}))`, 'admin sees the same request');
  const approved = await evaluate(`(() => {
    const row = [...document.querySelectorAll('tr')].find(row => row.innerText.includes(${JSON.stringify(reason)}));
    const button = [...row.querySelectorAll('button')].find(item => item.textContent === 'Duyệt');
    if (!button || button.disabled) return false;
    setTimeout(() => button.click(), 0);
    return true;
  })()`);
  assert.ok(approved, 'Approve button is enabled');
  await until(`[...document.querySelectorAll('tr')].some(row => row.innerText.includes(${JSON.stringify(reason)}) && row.innerText.includes('Đã duyệt'))`, 'admin approval updates the table');
  await clickText('button', 'Lịch sử trao đổi');
  await until("document.body.innerText.includes('Nhật ký chợ vé') && !document.body.innerText.includes('Đang tải dữ liệu...')", 'admin transfer log loads');
  await clickText('button', 'Báo cáo & thống kê');
  await until("!!document.querySelector('.rv4-link')", 'report has employees and tickets');
  const hasMeals = await evaluate(`(() => {
    const bar = [...document.querySelectorAll('.preview-chart-bar-button')]
      .find(button => Number(button.querySelector('.preview-chart-value').textContent) > 0);
    if (!bar) return false;
    bar.click();
    return true;
  })()`);
  assert.ok(hasMeals, 'Report shows a day with tickets');
  await until("document.querySelector('.rv4-detail-heading').textContent.includes('Riêng ngày')", 'chart filters employee detail');
  await clickText('.rv4-link', 'Xem vé');
  await until("!!document.querySelector('.rv4-drawer tbody tr')", 'employee drawer shows individual tickets');
  await capture('report-detail');
  await evaluate("document.querySelector('.rv4-drawer button[aria-label]').click()");
  await send('Browser.setDownloadBehavior', { behavior: 'deny' });
  await clickText('.rv4-toolbar-actions button', 'Xuất tổng hợp cả kỳ');
  await until("!!document.querySelector('.app-toast--error') || document.querySelector('.app-toast--success')?.textContent.includes('Đã xuất báo cáo tổng hợp cả kỳ')", 'report export completes');
  assert.equal(await evaluate("document.querySelector('.app-toast--error')?.textContent"), undefined);
  await signOut();
  await signIn(employee);
  assert.equal(await evaluate('document.title'), 'Đặt cơm trưa');
  await visit('/mua-them-ve', 'Mua thêm vé');
  await until(`[...document.querySelectorAll('tr')].some(row => row.innerText.includes(${JSON.stringify(reason)}) && row.innerText.includes('Đã duyệt'))`, 'employee sees approval after reload');
  assert.deepEqual(exceptions, []);
  assert.ok(responses.some(r => r.pathname === '/api/ticket-purchases/quote' && r.method === 'GET' && r.status === 200));
  assert.ok(responses.some(r => r.pathname === '/api/ticket-purchases' && r.method === 'POST' && r.status === 201));
  assert.ok(responses.some(r => r.pathname === '/api/departments/roster' && r.status === 200));
  assert.ok(responses.some(r => /^\/api\/admin\/purchases\/\d+$/.test(r.pathname) && r.method === 'PATCH' && r.status === 200));
  assert.ok(responses.some(r => r.pathname === '/api/admin/reports/detail' && r.status === 200));
  assert.ok(responses.some(r => r.pathname === '/api/meal-registrations' && r.method === 'POST' && r.status === 200));
  assert.ok(responses.some(r => r.pathname === '/api/users/me' && r.method === 'PATCH' && r.status === 200));
  assert.ok(responses.some(r => r.pathname === '/api/admin/meal-prices' && r.status === 200));
  assert.ok(responses.some(r => r.pathname === '/api/admin/reports/range/export' && r.status === 200));
  assert.ok(responses.every(r => r.origin === apiOrigin), 'API requests use the configured origin');
  await send('Network.setBlockedURLs', { urls: [apiOrigin + '/api/departments/roster*'] });
  await visit('/dang-ky', 'Hệ thống đăng ký cơm trưa');
  await clickText('.registration-mobile-tabs button', 'Tra cứu phòng');
  await until("!!document.querySelector('.registration-lookup-card [role=alert]')", 'network failure shows an error');
  assert.equal(await evaluate("!!document.querySelector('.registration-lookup-card__table-wrap')"), false);
  return reason;
}

try {
  await mkdir(output, { recursive: true });
  await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable'].map(method => send(method)));
  await send('Storage.clearDataForOrigin', { origin: frontend, storageTypes: 'local_storage' });
  await viewport(1366, 900);
  await signIn(employee);
  assert.equal(await evaluate('document.title'), 'Đặt cơm trưa');
  if (calendarRatio) {
    await verifyCalendarRatio();
  } else if (calendarRates) {
    await verifyCalendarRates();
  } else {
    await verifyRegistrationLayout();
    await verifyMenuPopup();
    if (pricesAndFriday) await verifyPricesAndFriday();
    else if (layoutOnly) await verifyPeopleLayout();
  }
  const purchaseMarker = layoutOnly || pricesAndFriday || calendarRates || calendarRatio ? undefined : await verifyWorkflows();
  assert.deepEqual(exceptions, []);
  console.log(JSON.stringify({ mode, result: 'PASS', widths: calendarRatio ? calendarWidths : [...desktopWidths, ...mobileWidths], layoutOnly, pricesAndFriday, calendarRates, calendarRatio, purchaseMarker,
    routes: [...new Set(responses.map(entry => entry.pathname))] }));
} finally {
  await fetch(`${debuggerOrigin}/json/close/${target.id}`).catch(() => {});
  if (socket.readyState === WebSocket.OPEN) socket.close();
  await delay(100);
}
