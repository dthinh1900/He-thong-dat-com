import { Activity, useState } from 'react';
import SvgIcon from '@mui/material/SvgIcon';
import { useNavigate, useOutletContext, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../constants/app';
import AdminPeopleSection from '../features/admin/AdminPeopleSection';
import AdminMenuSection from '../features/admin/AdminMenuSection';
import AdminMealPrices from '../features/admin/AdminMealPrices';
import AdminRegistrationsSection, { AdminRegistrationSettings } from '../features/admin/AdminRegistrationsSection';
import AdminTicketTransactions from '../features/tickets/AdminTicketTransactions';
import ReportDashboard from '../features/reports/ReportDashboard';

function adminLocation(section, month) {
  const params = new URLSearchParams();
  if (section !== 'overview') params.set('section', section);
  if (month) params.set('month', month);
  return { pathname: ROUTES.ADMIN, search: params.toString() };
}

const sections = [
  ['overview', 'Tổng quan đặt cơm', 'Theo dõi lượt đặt cơm và tổng tiền theo ngày hoặc tháng.', 'M3 3h8v8H3z M13 3h8v8h-8z M3 13h8v8H3z M13 13h8v8h-8z'],
  ['employees', 'Nhân viên', 'Tìm kiếm nhân viên và quản lý tài khoản đặt cơm.', 'M16 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0z M4 20v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2z'],
  ['departments', 'Phòng ban', 'Quản lý danh sách phòng ban và trạng thái hoạt động.', 'M3 21h18 M5 21V7h14v14 M9 7V3h6v4 M9 11h1m4 0h1m-6 4h1m4 0h1m-4 6v-3h2v3'],
  ['menu', 'Thực đơn', 'Xem và cập nhật ảnh thực đơn theo tuần.', 'M4 4h16v16H4z M4 9h16 M8 14h8m-8 3h5'],
  ['prices', 'Giá vé', 'Quản lý giá suất thường, suất đặc biệt và ngày áp dụng.', 'M3 8V3h5l13 13-5 5L3 8z M7 7h.01'],
  ['purchases', 'Duyệt mua thêm', 'Xử lý yêu cầu mua thêm vé của nhân viên.', 'M5 3h14v18H5z M8 12l3 3 5-6'],
  ['transfers', 'Lịch sử trao đổi', 'Tra cứu giao dịch hoàn tất và nhật ký chợ vé.', 'M4 8h16m-4-4 4 4-4 4 M20 16H4m4-4-4 4 4 4'],
  ['rules', 'Quy định', null, 'M4 6h16 M4 12h16 M4 18h16 M9 3v6 M15 9v6 M10 15v6'],
  ['reports', 'Đối soát chi tiết', 'Đối chiếu số vé và chi phí theo kỳ, phòng ban hoặc nhân viên.', 'M4 4v16h16 M8 16v-4m5 4V8m5 8v-6'],
];

export const adminSections = sections.map(([id, label, description, path]) => ({
  id, label, description, to: adminLocation(id),
  icon: <SvgIcon fontSize="inherit"><path d={path} fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" /></SvgIcon>,
}));

export default function AdminSections() {
  const { activeId } = useOutletContext();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [visited, setVisited] = useState(() => ({ [activeId]: params.get('month') }));
  const month = activeId === 'reports' ? params.get('month') : null;
  if (!Object.hasOwn(visited, activeId) || (activeId === 'reports' && visited.reports !== month)) {
    setVisited({ ...visited, [activeId]: month });
  }

  const pages = {
    overview: <AdminRegistrationsSection onOpenReport={period => navigate(adminLocation('reports', period))} />,
    employees: <AdminPeopleSection section="employees" />,
    departments: <AdminPeopleSection section="departments" />,
    menu: <AdminMenuSection />,
    prices: <AdminMealPrices />,
    purchases: <AdminTicketTransactions tab="purchases" />,
    transfers: <AdminTicketTransactions tab="transfers" />,
    rules: <AdminRegistrationSettings />,
    reports: <ReportDashboard key={visited.reports} initialMonth={visited.reports} />,
  };

  return adminSections.filter(({ id }) => Object.hasOwn(visited, id)).map(({ id }) => (
    <Activity key={id} mode={id === activeId ? 'visible' : 'hidden'}>
      <div className="admin-view" data-admin-view={id} inert={id !== activeId}>{pages[id]}</div>
    </Activity>
  ));
}
