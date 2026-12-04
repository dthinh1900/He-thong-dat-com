import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';
import { useId } from 'react';

export default function ModalDialog({ title, onClose, busy = false, dismissOnBackdrop = false, children }) {
  const heading = useId();
  const { admin } = useTheme();

  return (
    <Dialog open maxWidth={false} aria-labelledby={heading} disableEscapeKeyDown={busy}
      onClose={(_, reason) => { if (!busy && (reason === 'escapeKeyDown' || dismissOnBackdrop)) onClose(); }}
      slotProps={{ paper: { className: `app-dialog${admin ? ' admin-dialog' : ''}` }, backdrop: { className: 'app-dialog-backdrop' } }}>
      <header className="app-dialog__header">
        <h2 id={heading}>{title}</h2>
        <IconButton aria-label="Đóng" onClick={onClose} disabled={busy}>×</IconButton>
      </header>
      <div className="app-dialog__body">{children(onClose)}</div>
    </Dialog>
  );
}
