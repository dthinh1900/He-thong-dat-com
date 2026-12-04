import { useToast } from '../hooks/useToast';
import { useLocation } from 'react-router-dom';
import { ROUTES } from '../constants/app';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Snackbar from '@mui/material/Snackbar';
import { ThemeProvider } from '@mui/material/styles';
import { adminTheme } from '../theme';

const ICONS = { success: '✓', error: '!', info: 'i' };
const TITLES = { success: 'Thành công', error: 'Không thể thực hiện', info: 'Thông báo' };

export default function ToastViewport() {
  const { toast, dismiss } = useToast();
  const { pathname } = useLocation();
  if (!toast) return null;

  if (pathname === ROUTES.ADMIN) return <ThemeProvider theme={adminTheme}>
    <Snackbar key={toast.id} open anchorOrigin={{ vertical: 'top', horizontal: 'right' }} sx={{ top: { xs: 70, sm: 78 } }}
      onClose={(_, reason) => { if (reason === 'escapeKeyDown') dismiss(); }}>
      <Alert variant="outlined" severity={toast.type} onClose={dismiss} closeText="Đóng thông báo"
        role={toast.type === 'error' ? 'alert' : 'status'} sx={{ bgcolor: 'background.paper' }}>
        <AlertTitle>{TITLES[toast.type] ?? TITLES.info}</AlertTitle>
        {toast.message}
      </Alert>
    </Snackbar>
  </ThemeProvider>;

  return (
    <div className="toast-region" aria-live={toast.type === 'error' ? 'assertive' : 'polite'}>
      <div key={toast.id} className={`app-toast app-toast--${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'}>
        <span className="app-toast__icon" aria-hidden="true">{ICONS[toast.type] ?? ICONS.info}</span>
        <div className="app-toast__content">
          <strong>{TITLES[toast.type] ?? TITLES.info}</strong>
          <span>{toast.message}</span>
        </div>
        <button type="button" className="app-toast__close" onClick={dismiss} aria-label="Đóng thông báo">×</button>
      </div>
    </div>
  );
}
