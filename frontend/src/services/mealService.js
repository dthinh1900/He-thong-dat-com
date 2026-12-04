import { apiRequest, readWorkspaceData } from './apiClient';
import { todayKey } from '../utils/mealDates';
/** selectedTypes maps YYYY-MM-DD to NORMAL or SPECIAL; Backend validates Friday-only special meals. */
export function getMonthRegistrations(month,year) {
 const query = new URLSearchParams({month:String(month),year:String(year)});
 return readWorkspaceData(`/api/meal-registrations/month?${query.toString()}`, { version: todayKey() });
}
export function saveMonthRegistrations(month,year,selectedDates,selectedTypes={}){
 const payload={month,year,selectedDates,selectedTypes};
 return apiRequest('/api/meal-registrations',{method:'POST',body:JSON.stringify(payload)});
}
