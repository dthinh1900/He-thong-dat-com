import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { useTheme } from '@mui/material/styles';

export default function RequestFeedback({ request, loadingText = 'Đang tải dữ liệu...' }) {
  const { admin } = useTheme();
  if (request.loading) return <p className="preview-note" role="status">
    {admin && <CircularProgress size={14} color="secondary" aria-hidden="true" sx={{ mr: 1, verticalAlign: 'text-bottom' }} />}
    {loadingText}
  </p>;
  if (!request.error) return null;
  return <Alert severity="error" className="form-message form-message--error">
    <div>{request.error}</div>
    <Button color="inherit" variant="outlined" size="small" onClick={request.reload} sx={{ mt: 1 }}>Thử lại</Button>
  </Alert>;
}
