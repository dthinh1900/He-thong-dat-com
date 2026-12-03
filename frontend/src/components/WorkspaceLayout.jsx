import ButtonBase from '@mui/material/ButtonBase';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import CompactNavigation from './CompactNavigation';

export default function WorkspaceLayout({ area, items, activeId, children }) {
  const [collapsed, setCollapsed] = useState(false);
  const collapseButton = useRef(null);
  const rail = useRef(null);
  const movedFocus = useRef(false);
  const isAdmin = area === 'admin';
  const menuLabel = isAdmin ? 'Menu quản trị' : 'Menu chức năng';
  const currentLabel = items.find(item => item.id === activeId)?.label ?? menuLabel;

  function changeWidth(nextCollapsed) {
    movedFocus.current = true;
    setCollapsed(nextCollapsed);
  }

  useLayoutEffect(() => {
    if (!movedFocus.current) return;
    movedFocus.current = false;
    (collapsed ? rail : collapseButton).current?.focus();
  }, [collapsed]);

  return (
    <div className={`workspace-shell ${isAdmin ? 'workspace-shell--admin' : 'user-shell'}`} data-collapsed={collapsed}>
      <aside className="workspace-sidebar" aria-label={menuLabel}>
        <div className="workspace-sidebar__brand">
          <span className="workspace-sidebar__mark" aria-hidden="true">VP</span>
          <span><b>{isAdmin ? 'QUẢN TRỊ' : 'NHÂN VIÊN'}</b><small>HỆ THỐNG ĐẶT CƠM</small></span>
          <button type="button" className="workspace-sidebar__collapse" ref={collapseButton} aria-expanded="true"
            aria-label={`Thu gọn ${menuLabel.toLowerCase()}`} title="Thu gọn" onClick={() => changeWidth(true)}>«</button>
        </div>
        <div className="workspace-sidebar__label">{menuLabel.toUpperCase()}</div>
        <CompactNavigation label={menuLabel} className="workspace-sidebar__navigation" itemsClassName="workspace-sidebar__items"
          currentLabel={currentLabel}>
          {close => items.map(({ id, label, icon, to }) => (
            <ButtonBase component={Link} key={id} to={to} aria-current={id === activeId ? 'page' : undefined}
              className="workspace-sidebar__item" onClick={close}>
              <span aria-hidden="true">{icon}</span>{label}
            </ButtonBase>
          ))}
        </CompactNavigation>
        {collapsed && <button type="button" className="workspace-sidebar__rail" ref={rail} aria-expanded="false"
          aria-label={`Mở ${menuLabel.toLowerCase()}`} title={`Mở ${menuLabel.toLowerCase()}`} onClick={() => changeWidth(false)}>
          <span className="workspace-sidebar__mark" aria-hidden="true">VP</span>
          <span className="workspace-sidebar__rail-icons" aria-hidden="true">
            {items.map(({ id, icon }) => <span className={id === activeId ? 'is-current' : undefined} key={id}>{icon}</span>)}
          </span>
        </button>}
      </aside>
      {children}
    </div>
  );
}
