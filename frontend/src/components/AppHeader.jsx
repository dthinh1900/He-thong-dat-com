import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import brandLogo from '../assets/vietnam-post-logo.png';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/app';
import { useToast } from '../hooks/useToast';

export default function AppHeader() {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { notify } = useToast();
  const isAdminPage = location.pathname === ROUTES.ADMIN || location.pathname.startsWith(`${ROUTES.ADMIN}/`);

  useEffect(() => {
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
  }, []);

  function logout() {
    setIsOpen(false);
    signOut();
    navigate(ROUTES.LOGIN, { replace: true });
    notify('Đã đăng xuất thành công.', 'success');
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to={user ? ROUTES.REGISTRATION : ROUTES.LOGIN} className="site-header__brand"
          aria-label="Hệ thống đặt cơm - Trang chủ">
          <img src={brandLogo} alt="Tổng công ty Bưu điện Việt Nam" />
        </Link>
        {user ? (
          <div className="site-header__actions">
            {user.role === 'ADMIN' && <Link
              className="site-header__admin"
              to={isAdminPage ? ROUTES.REGISTRATION : ROUTES.ADMIN}
              aria-label={isAdminPage ? 'Về màn hình user' : 'Quản trị'}>
              {isAdminPage ? 'Về màn hình user' : 'Quản trị'}
            </Link>}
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
                <button type="button" onClick={logout}>Đăng xuất</button>
              </nav>}
            </div>
          </div>
        ) : <Link className="site-header__signin" to={ROUTES.LOGIN}>Đăng nhập</Link>}
      </div>
    </header>
  );
}
