import { useEffect } from 'react';
import { getStoredSession } from '../services/apiClient';
import {
  getAdminMenuHistory, getDepartments, getEmployees, getMealPrices, getMealRoster,
  getMenuImage, getRegistrations, getRegistrationSettings, getReportDetail,
} from '../services/adminService';
import { getMonthRegistrations } from '../services/mealService';
import {
  getExchangeBoard, getPurchaseQuote, listAdminPurchases, listExchangeAudit, listPurchases, listTransfers,
} from '../services/ticketService';
import { periodBounds, previousBounds } from '../features/reports/reportSelectors';
import { nextWorkday } from '../features/tickets/ticketDates';
import { todayKey, weekStartKey } from '../utils/mealDates';

function employeeReads(today) {
  const [year, month] = today.split('-').map(Number);
  return [
    () => getMonthRegistrations(month, year),
    listPurchases,
    () => getPurchaseQuote(nextWorkday(), 'NORMAL'),
    getExchangeBoard,
  ];
}

function adminReads(today, active) {
  const month = today.slice(0, 7);
  const { from, to } = periodBounds({ mode: 'month', month });
  const previous = previousBounds(from, to);
  const week = weekStartKey(today);
  return [
    getDepartments,
    getEmployees,
    () => getMealRoster(today, today),
    () => getRegistrations(today),
    listAdminPurchases,
    listTransfers,
    listExchangeAudit,
    getRegistrationSettings,
    getMealPrices,
    async () => {
      const history = await getAdminMenuHistory();
      const menu = history.find(item => item.weekStartDate === week);
      if (active() && menu?.imageUrl) await getMenuImage(menu.imageUrl);
    },
    () => getReportDetail(from, to),
    () => getReportDetail(previous.from, previous.to),
  ];
}

export function useWorkspacePrefetch(area) {
  useEffect(() => {
    const token = getStoredSession()?.token;
    if (!token) return undefined;
    let disposed = false;
    const active = () => !disposed && getStoredSession()?.token === token;
    // Give the visible page a head start and limit concurrent background requests.
    const timer = window.setTimeout(() => {
      const today = todayKey();
      const reads = area === 'admin' ? adminReads(today, active) : employeeReads(today);
      async function work() {
        while (active() && reads.length) {
          const load = reads.shift();
          try {
            await load();
          } catch {
            // The page retries through its normal loader and reports any error.
          }
        }
      }
      void work();
      void work();
      void work();
    }, 250);
    return () => {
      disposed = true;
      window.clearTimeout(timer);
    };
  }, [area]);
}
