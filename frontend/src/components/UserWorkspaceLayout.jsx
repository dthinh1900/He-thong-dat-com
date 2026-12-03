import { Outlet, useLocation } from 'react-router-dom';
import userWorkspacePhoto from '../assets/user-lunch-room.jpg';
import { ROUTES } from '../constants/app';
import WorkspaceLayout from './WorkspaceLayout';

const navItems = [
  { id: 'registration', label: 'Đăng ký cơm', icon: '▦', to: ROUTES.REGISTRATION },
  { id: 'purchase', label: 'Mua thêm vé', icon: '＋', to: ROUTES.PURCHASE },
  { id: 'exchange', label: 'Chợ vé', icon: '⇄', to: ROUTES.EXCHANGE },
];

export default function UserWorkspaceLayout() {
  const { pathname } = useLocation();
  const activeId = navItems.find(item => item.to === pathname)?.id;

  return (
    <WorkspaceLayout items={navItems} activeId={activeId}>
      <div className="user-main" style={{ '--user-workspace-photo': `url("${userWorkspacePhoto}")` }}>
        <div className="user-content"><Outlet /></div>
      </div>
    </WorkspaceLayout>
  );
}
