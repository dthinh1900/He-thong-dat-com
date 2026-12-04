import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ModalDialog from '../../components/ModalDialog';

export default function AdminDepartmentDialog({ draft, setDraft, saving, onClose, onSave }) {
  return (
    <ModalDialog title={draft.id ? 'Sửa phòng ban' : 'Thêm phòng ban'} busy={saving} dismissOnBackdrop onClose={onClose}>
      {() => <Stack component="form" spacing={2} className="admin-department-form" onSubmit={event => { event.preventDefault(); onSave(); }}>
        <TextField label="Tên phòng ban" size="small" required value={draft.name}
          onChange={event => setDraft(item => ({ ...item, name: event.target.value }))} />
        <TextField label="Mô tả" size="small" value={draft.description || ''}
          onChange={event => setDraft(item => ({ ...item, description: event.target.value }))} />
        <FormControlLabel label="Phòng ban đang hoạt động" control={<Checkbox size="small" checked={Boolean(draft.active)}
          onChange={(_, active) => setDraft(item => ({ ...item, active }))} />} />
        <div className="app-dialog__actions">
          <Button type="button" variant="outlined" onClick={onClose} disabled={saving}>Hủy</Button>
          <Button type="submit" variant="contained" disabled={saving}>{saving ? 'Đang lưu...' : 'Lưu'}</Button>
        </div>
      </Stack>}
    </ModalDialog>
  );
}
