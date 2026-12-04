import ListItemButton from '@mui/material/ListItemButton';
import IconButton from '@mui/material/IconButton';
import SvgIcon from '@mui/material/SvgIcon';
import Tooltip from '@mui/material/Tooltip';
import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import CompactNavigation from './CompactNavigation';

export default function WorkspaceLayout({ area, items, activeId, children }) {
  const [collapsed, setCollapsed] = useState(false);
  const isAdmin = area === 'admin';
  const userSidebarId = useId();
  const sidebarId = isAdmin ? 'admin-sidebar' : userSidebarId;
  const menuLabel = isAdmin ? 'Menu quản trị' : 'Menu chức năng';
  const currentLabel = items.find(item => item.id === activeId)?.label ?? menuLabel;
  const toggleLabel = collapsed ? 'Mở rộng menu' : 'Thu gọn menu';

  return (
    <div className={`workspace-shell ${isAdmin ? 'workspace-shell--admin' : 'user-shell'}`} data-collapsed={collapsed}>
      <div className="workspace-sidebar__toggle-anchor">
        <Tooltip title={toggleLabel} placement="right">
          <IconButton type="button" className="workspace-sidebar__collapse"
            aria-label={toggleLabel} aria-controls={sidebarId} aria-expanded={!collapsed}
            onClick={() => setCollapsed(value => !value)}>
            <SvgIcon aria-hidden="true" fontSize="small">
              <path d={collapsed ? 'M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z' : 'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z'} />
            </SvgIcon>
          </IconButton>
        </Tooltip>
      </div>
      <aside id={sidebarId} className="workspace-sidebar" aria-label={menuLabel}>
        <div className="workspace-sidebar__brand">
          <span className="workspace-sidebar__mark" aria-hidden="true">VP</span>
          <span className="workspace-sidebar__brand-text"><b>{isAdmin ? 'QUẢN TRỊ' : 'NHÂN VIÊN'}</b><small>HỆ THỐNG ĐẶT CƠM</small></span>
          <span className="workspace-sidebar__collapse-space" aria-hidden="true" />
        </div>
        <div className="workspace-sidebar__label">{menuLabel.toUpperCase()}</div>
        <CompactNavigation label={menuLabel} className="workspace-sidebar__navigation" itemsClassName="workspace-sidebar__items"
          currentLabel={currentLabel}>
          {close => items.map(({ id, label, icon, to }) => (
            <Tooltip key={id} title={collapsed ? label : ''} placement="right" describeChild>
              <ListItemButton component={Link} to={to} aria-current={id === activeId ? 'page' : undefined}
                selected={id === activeId} className="workspace-sidebar__item" onClick={close}>
                <span className="workspace-sidebar__item-icon" aria-hidden="true">{icon}</span>
                <span className="workspace-sidebar__item-label">{label}</span>
              </ListItemButton>
            </Tooltip>
          ))}
        </CompactNavigation>
      </aside>
      {children}
    </div>
  );
}
