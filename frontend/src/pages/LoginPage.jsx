import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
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
    <div className="login-shell">
      <div className="login-page">
        <div className="login-page__identity">
          <div className="login-page__intro">
            <div className="login-page__brand">
              <h1>Hệ Thống Đặt Cơm</h1>
              <MealIcon />
            </div>
            <p>Đăng ký bữa trưa thuận&nbsp;tiện, quản lý vé ăn dễ dàng.</p>
          </div>
          <ul className="login-page__benefits">
            <li><span aria-hidden="true">✓</span>Đăng ký theo tháng</li>
            <li><span aria-hidden="true">✓</span>Xem thực đơn hàng tuần</li>
            <li><span aria-hidden="true">✓</span>Mua thêm vé ăn</li>
          </ul>
        </div>
        <section className="login-card" aria-labelledby="login-title">
          <div className="login-card__intro"><h2 id="login-title">Đăng nhập</h2><p>Sử dụng tài khoản nội bộ của bạn để tiếp tục.</p></div>
          <form className="login-card__form" onSubmit={handleSubmit}>
            <div className="login-card__field">
              <label htmlFor="username">Tên đăng nhập</label>
              <OutlinedInput id="username" name="username" autoComplete="username" autoFocus
                value={username} onChange={(event) => setUsername(event.target.value)} required fullWidth />
            </div>
            <div className="login-card__field">
              <label htmlFor="password">Mật khẩu</label>
              <OutlinedInput id="password" name="password" type={showPassword ? 'text' : 'password'}
                autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required fullWidth
                endAdornment={<InputAdornment position="end">
                  <Button type="button" size="small" aria-pressed={showPassword}
                    aria-label="Hiện mật khẩu" onClick={() => setShowPassword(value => !value)}>
                    {showPassword ? 'Ẩn' : 'Hiện'}
                  </Button>
                </InputAdornment>} />
            </div>
            <label className="login-card__remember">
              <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
              <span>Ghi nhớ đăng nhập</span>
            </label>
            <Button type="submit" variant="contained" fullWidth disabled={submitting}>{submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}</Button>
          </form>
        </section>
      </div>
    </div>
  );
}
