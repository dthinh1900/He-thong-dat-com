import { useNavigate, useSearchParams } from 'react-router-dom';
import WorkspaceLayout from '../components/WorkspaceLayout';
import { ROUTES } from '../constants/app';
import AdminPeopleSection from '../features/admin/AdminPeopleSection';
import AdminMenuSection from '../features/admin/AdminMenuSection';
import AdminMealPrices from '../features/admin/AdminMealPrices';
import AdminRegistrationsSection, { AdminRegistrationSettings } from '../features/admin/AdminRegistrationsSection';
import AdminTicketTransactions from '../features/tickets/AdminTicketTransactions';
import ReportDashboard from '../features/reports/ReportDashboard';
import '../styles/admin.css';
import '../styles/meal-overview.css';

function adminLocation(section, month) {
  const params = new URLSearchParams();
  if (section !== 'overview') params.set('section', section);
  if (month) params.set('month', month);
  return { pathname: ROUTES.ADMIN, search: params.toString() };
}

const navItems = [
  ['overview', 'Tổng quan đặt cơm', '▦'],
  ['employees', 'Nhân viên', '♙'],
  ['departments', 'Phòng ban', '▤'],
  ['menu', 'Thực đơn', '▧'],
  ['prices', 'Giá vé', '₫'],
  ['purchases', 'Duyệt mua thêm', '＋'],
  ['transfers', 'Lịch sử trao đổi', '⇄'],
  ['rules', 'Quy định', '⚙'],
  ['reports', 'Đối soát chi tiết', '☷'],
].map(([id, label, icon]) => ({ id, label, icon, to: adminLocation(id) }));

export default function AdminPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { id: activeSection, label: title } = navItems.find(item => item.id === params.get('section')) ?? navItems[0];
  const people = activeSection === 'employees' || activeSection === 'departments';

  return (
    <WorkspaceLayout area="admin" items={navItems} activeId={activeSection}>
      <section className="admin-main" data-section={activeSection}>
        <header className="admin-topbar"><h1>{title}</h1></header>
        <div className="admin-content">
          {activeSection === 'overview' && <AdminRegistrationsSection onOpenReport={month => navigate(adminLocation('reports', month))} />}
          {people && <AdminPeopleSection key={activeSection} section={activeSection} />}
          {activeSection === 'menu' && <AdminMenuSection />}
          {activeSection === 'prices' && <AdminMealPrices />}
          {['purchases', 'transfers'].includes(activeSection) && <AdminTicketTransactions tab={activeSection} />}
          {activeSection === 'rules' && <AdminRegistrationSettings />}
          {activeSection === 'reports' && <ReportDashboard initialMonth={params.get('month')} />}
        </div>
      </section>
    </WorkspaceLayout>
  );
}
