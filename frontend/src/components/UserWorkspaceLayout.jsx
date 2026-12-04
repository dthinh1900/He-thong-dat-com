import SvgIcon from '@mui/material/SvgIcon';
import { Outlet, useLocation } from 'react-router-dom';
import userWorkspacePhoto from '../assets/user-lunch-room.jpg';
import { ROUTES } from '../constants/app';
import { useWorkspacePrefetch } from '../hooks/useWorkspacePrefetch';
import WorkspaceLayout from './WorkspaceLayout';
import WorkspacePageHeader from './WorkspacePageHeader';

const sections = [
  { id: 'registration', label: 'Đăng ký cơm', to: ROUTES.REGISTRATION,
    path: 'M7 3v4m10-4v4M4 10h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1m4 10 2 2 4-4' },
  { id: 'purchase', label: 'Mua thêm vé', to: ROUTES.PURCHASE,
    description: 'Dành cho nhu cầu phát sinh, tiếp khách hoặc quên đăng ký trước giờ khóa sổ.',
    path: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V6m6 6h6m-3-3v6' },
  { id: 'exchange', label: 'Chợ vé', title: 'Chuyển nhượng vé', to: ROUTES.EXCHANGE,
    description: 'Người có vé đăng bán, đồng nghiệp chọn số lượng và xác nhận nhận vé.',
    path: 'M4 8h15m-4-4 4 4-4 4m5 4H5m4-4-4 4 4 4' },
  { id: 'profile', label: 'Thông tin cá nhân', to: ROUTES.PROFILE,
    path: 'M16 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0zM4 20v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2z' },
].map(({ path, ...section }) => ({
  ...section,
  icon: <SvgIcon fontSize="inherit" sx={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }}><path d={path} /></SvgIcon>,
}));
const navItems = sections.filter(section => section.id !== 'profile');

export default function UserWorkspaceLayout() {
  useWorkspacePrefetch('employee');
  const { pathname } = useLocation();
  const { id, label, title = label, description, icon } =
    sections.find(section => section.to === pathname.replace(/\/+$/, '')) ?? sections[0];

  return (
    <WorkspaceLayout items={navItems} activeId={id}>
      <section className="user-main" data-section={id} aria-labelledby="user-heading"
        style={{ '--user-workspace-photo': `url("${userWorkspacePhoto}")` }}>
        <WorkspacePageHeader headingId="user-heading" title={title} description={description} icon={icon} />
        <div key={id} className="user-content"><Outlet /></div>
      </section>
    </WorkspaceLayout>
  );
}
