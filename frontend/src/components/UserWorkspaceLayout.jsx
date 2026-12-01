import { NavLink, useLocation } from 'react-router-dom';
import { ROUTES } from '../constants/app';
import CompactNavigation from './CompactNavigation';

const navItems = [
  ['registration', 'Đăng ký cơm', '▦', ROUTES.REGISTRATION],
  ['purchase', 'Mua thêm vé', '＋', ROUTES.PURCHASE],
  ['exchange', 'Chợ vé', '⇄', ROUTES.EXCHANGE],
  ['department', 'Tra cứu phòng ban', '♙', ROUTES.DEPARTMENT],
];

function activeItem(location) {
  const query = new URLSearchParams(location.search);
  if (location.pathname === ROUTES.REGISTRATION) {
    if (query.get('tab') === 'department') return 'department';
    if (query.get('menu') === '1') return 'registration';
  }
  return navItems.find(([, , , route]) => location.pathname === route)?.[0] || '';
}

export default function UserWorkspaceLayout({ children }) {
  const location = useLocation();
  const activeId = activeItem(location);
  const currentLabel = navItems.find(([id]) => id === activeId)?.[1] || 'Chức năng nhân viên';

  return (
    <div className="user-shell">
      <aside className="user-sidebar">
        <div className="user-sidebar__brand">
          <span className="user-sidebar__mark">VP</span>
          <span><b>NHÂN VIÊN</b><small>HỆ THỐNG ĐẶT CƠM</small></span>
        </div>
        <div className="user-sidebar__label">MENU CHỨC NĂNG</div>
        <CompactNavigation label="Menu nhân viên" className="user-navigation" itemsClassName="user-nav"
          currentLabel={currentLabel}>
          {close => navItems.map(([id, label, icon, route]) => (
            <NavLink key={id} to={route} aria-current={activeId === id ? 'page' : undefined}
              className={`user-nav__item${activeId === id ? ' is-active' : ''}`} onClick={close}>
              <span aria-hidden="true">{icon}</span>{label}
            </NavLink>
          ))}
        </CompactNavigation>
        <div className="user-sidebar__bottom">Khu vực nhân viên</div>
      </aside>
      <main className="user-main">
        <div className="user-content">{children}</div>
      </main>
    </div>
  );
}
