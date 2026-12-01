import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MealIcon from '../components/MealIcon';
import { ROUTES } from '../constants/app';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';

export default function LoginPage() {
  const { signIn } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await signIn({ username, password, remember });
      notify('Đăng nhập thành công.', 'success');
      const nextPath = location.state?.from;
      navigate(nextPath && nextPath !== ROUTES.LOGIN ? nextPath : ROUTES.REGISTRATION, { replace: true });
    } catch (exception) {
      notify(exception.message || 'Đăng nhập thất bại.', 'error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-page__identity">
        <span className="login-page__tag">VIETNAM POST · NỘI BỘ</span>
        <MealIcon />
        <h1>Hệ Thống Đặt Cơm</h1>
        <p>Đăng ký bữa trưa thuận tiện, quản lý vé ăn dễ dàng.</p>
        <div className="login-page__benefits"><span>✓ Đăng ký theo tháng</span><span>✓ Xem thực đơn hàng tuần</span><span>✓ Theo dõi chi phí suất ăn</span></div>
      </div>
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-card__intro"><h2 id="login-title">Đăng nhập</h2><p>Sử dụng tài khoản nội bộ của bạn để tiếp tục.</p></div>
        <form className="login-card__form" onSubmit={handleSubmit}>
          <div className="login-card__field">
            <label htmlFor="username">Tên đăng nhập</label>
            <input id="username" name="username" type="text" autoComplete="username" autoFocus value={username} onChange={(event) => setUsername(event.target.value)} required />
          </div>
          <div className="login-card__field">
            <label htmlFor="password">Mật khẩu</label>
            <div className="login-card__password"><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button type="button" onClick={() => setShowPassword(value => !value)} aria-pressed={showPassword}>{showPassword ? "Ẩn" : "Hiện"}</button></div>
          </div>
          <label className="login-card__remember">
            <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
            <span>Ghi nhớ đăng nhập</span>
          </label>
          <div className="login-card__submit">
            <button type="submit" className="button button--blue" disabled={submitting}>{submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
