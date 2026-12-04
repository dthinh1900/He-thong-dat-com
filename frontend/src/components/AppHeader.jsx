import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Avatar from '@mui/material/Avatar';
import ButtonBase from '@mui/material/ButtonBase';
import Divider from '@mui/material/Divider';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';
import { ThemeProvider } from '@mui/material/styles';
import brandLogo from '../assets/vietnam-post-logo.png';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/app';
import { useToast } from '../hooks/useToast';
import { adminTheme } from '../theme';

export default function AppHeader() {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { notify } = useToast();
  const isAdminPage = location.pathname === ROUTES.ADMIN || location.pathname.startsWith(`${ROUTES.ADMIN}/`);

  useEffect(() => {
    if (isAdminPage) return undefined;
    function outside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) setIsOpen(false);
    }
    function esc(event) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', esc);
    };
  }, [isAdminPage]);

  function logout() {
    setIsOpen(false);
    signOut();
    navigate(ROUTES.LOGIN, { replace: true });
    notify('Đã đăng xuất thành công.', 'success');
  }

  return (
    <header className={`site-header${isAdminPage ? ' site-header--admin' : ''}`}>
      <div className="site-header__inner">
        <Link to={user ? ROUTES.REGISTRATION : ROUTES.LOGIN} className="site-header__brand"
          aria-label="Hệ thống đặt cơm - Trang chủ">
          <img src={brandLogo} alt="Tổng công ty Bưu điện Việt Nam" />
        </Link>
        {user && isAdminPage ? <ThemeProvider theme={adminTheme}>
          <div className="site-header__actions">
            <Tooltip title={isOpen ? '' : 'Tài khoản'}>
              <ButtonBase ref={triggerRef} className="account-menu__trigger" aria-haspopup="menu"
                aria-label={`Menu tài khoản của ${user.fullName}`} aria-expanded={isOpen}
                aria-controls={isOpen ? 'admin-account-navigation' : undefined} onClick={() => setIsOpen(open => !open)}>
                <Avatar className="account-menu__avatar" aria-hidden="true">
                  {(user.fullName || user.username || 'U').trim().slice(0, 1).toUpperCase()}
                </Avatar>
                <span className="account-menu__name">{user.fullName}</span>
                <span className="account-menu__chevron" aria-hidden="true">▾</span>
              </ButtonBase>
            </Tooltip>
            <Menu anchorEl={triggerRef.current} open={isOpen} onClose={() => setIsOpen(false)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              slotProps={{ list: { id: 'admin-account-navigation', 'aria-label': 'Tài khoản' } }}>
              <MenuItem component={Link} to={ROUTES.PROFILE} onClick={() => setIsOpen(false)}>Thông tin cá nhân</MenuItem>
              {user.role === 'ADMIN' && <MenuItem component={Link} to={ROUTES.REGISTRATION}
                onClick={() => setIsOpen(false)}>Về màn hình đặt cơm</MenuItem>}
              <Divider />
              <MenuItem onClick={logout}>Đăng xuất</MenuItem>
            </Menu>
          </div>
        </ThemeProvider> : user && (
          <div className="site-header__actions">
            <div className="account-menu" ref={menuRef}>
              <button className="account-menu__trigger" type="button"
                aria-label={`Menu tài khoản của ${user.fullName}`} aria-expanded={isOpen}
                aria-controls={isOpen ? 'account-navigation' : undefined}
                onClick={() => setIsOpen(open => !open)}>
                <span className="account-menu__avatar" aria-hidden="true">
                  {(user.fullName || user.username || 'U').trim().slice(0, 1).toUpperCase()}
                </span>
                <span className="account-menu__name">{user.fullName}</span>
                <span className={`account-menu__chevron${isOpen ? ' account-menu__chevron--open' : ''}`} aria-hidden="true">▾</span>
              </button>
              {isOpen && <nav id="account-navigation" className="account-menu__dropdown account-menu__dropdown--wide"
                aria-label="Tài khoản">
                <Link to={ROUTES.PROFILE} onClick={() => setIsOpen(false)}>Thông tin cá nhân</Link>
                {user.role === 'ADMIN' && <Link to={ROUTES.ADMIN} onClick={() => setIsOpen(false)}>Quản trị</Link>}
                <button type="button" onClick={logout}>Đăng xuất</button>
              </nav>}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
