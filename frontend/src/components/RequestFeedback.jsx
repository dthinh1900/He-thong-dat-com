import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';

export default function RequestFeedback({ request, loadingText = 'Đang tải dữ liệu...' }) {
  if (request.loading) return <p className="preview-note" role="status">{loadingText}</p>;
  if (!request.error) return null;
  return <Alert severity="error" className="form-message form-message--error">
    <div>{request.error}</div>
    <Button color="inherit" variant="outlined" size="small" onClick={request.reload} sx={{ mt: 1 }}>Thử lại</Button>
  </Alert>;
}
