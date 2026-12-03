import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import { useId } from 'react';

export default function ModalDialog({ title, onClose, busy = false, children }) {
  const heading = useId();

  return (
    <Dialog open maxWidth={false} aria-labelledby={heading} disableEscapeKeyDown={busy}
      onClose={(_, reason) => { if (reason === 'escapeKeyDown') onClose(); }}
      slotProps={{ paper: { className: 'app-dialog' }, backdrop: { className: 'app-dialog-backdrop' } }}>
      <header className="app-dialog__header">
        <h2 id={heading}>{title}</h2>
        <IconButton aria-label="Đóng" onClick={onClose} disabled={busy}>×</IconButton>
      </header>
      <div className="app-dialog__body">{children(onClose)}</div>
    </Dialog>
  );
}
