import { apiRequest, readWorkspaceData } from './apiClient';
import { marketMealDate, todayKey } from '../utils/mealDates';

const PURCHASES = '/api/ticket-purchases';
const EXCHANGES = '/api/ticket-exchanges';
const ADMIN = '/api/admin';
const json = (method, data) => ({ method, body: JSON.stringify(data) });

export const listPurchases = () => readWorkspaceData(PURCHASES, { version: todayKey() });
export const getPurchaseQuote = (mealDate, ticketType) =>
  readWorkspaceData(`${PURCHASES}/quote?${new URLSearchParams({ mealDate, ticketType })}`, { cache: 'no-store', version: todayKey() });
export const requestPurchase = (input) => apiRequest(PURCHASES, json('POST', input));
export const getExchangeBoard = () => readWorkspaceData(EXCHANGES, { version: marketMealDate() });
export const createSellOffer = (input) => apiRequest(EXCHANGES, json('POST', { ...input, exchangeType: 'SELL' }));
export const matchOffer = (id, quantity) => apiRequest(`${EXCHANGES}/${encodeURIComponent(id)}/match`, json('POST', { quantity }));
export const cancelOffer = (id) => apiRequest(`${EXCHANGES}/${encodeURIComponent(id)}`, { method: 'DELETE' });
export const getDepartmentRoster = date => apiRequest(`/api/departments/roster?${new URLSearchParams({ date })}`);

export const listAdminPurchases = () => readWorkspaceData(`${ADMIN}/purchases`, { version: todayKey() });
export const decidePurchase = (id, decision) => apiRequest(`${ADMIN}/purchases/${encodeURIComponent(id)}`, json('PATCH', { decision }));
export const listTransfers = () => readWorkspaceData(`${ADMIN}/exchange-transactions`);
export const listExchangeAudit = () => readWorkspaceData(`${ADMIN}/exchange-audit`, { version: marketMealDate() });
export function getEmployeeTicketHistory(id, month, year) {
  return apiRequest(`${ADMIN}/employees/${id}/history?${new URLSearchParams({ month, year })}`);
}
export const cancelTicketAsAdmin = (id, reason, withdrawal) => apiRequest(`${ADMIN}/meal-tickets/${encodeURIComponent(id)}/cancel`, { method: 'PATCH', body: JSON.stringify({ reason, withdrawal }) });
