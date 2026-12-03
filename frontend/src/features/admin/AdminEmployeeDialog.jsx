import ButtonBase from '@mui/material/ButtonBase';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import { useId } from 'react';
import { AdminEmployeeHistory } from '../tickets/AdminTicketTransactions';
import { employeeStatusLabel } from './adminFormatting';

export default function AdminEmployeeDialog({ employee, draft, setDraft, departments, saving,
  onClose, onCancelEdit, onSave, onChangeActive }) {
  const heading = useId();
  const title = draft ? (employee.id ? 'Sửa thông tin nhân viên' : 'Thêm nhân viên') : 'Thông tin nhân viên';

  return (
    <Dialog open maxWidth={false} className="admin-employee-dialog" aria-labelledby={heading} onClose={onClose}
      slotProps={{ paper: { className: 'admin-employee-modal' } }}>
      <header className="admin-employee-modal__heading">
        <h2 id={heading}>{title}</h2>
        <IconButton aria-label="Đóng" onClick={onClose}>×</IconButton>
      </header>
      <div className="admin-employee-modal__body" key={draft ? 'edit' : 'details'}>
        {!draft ? <>
          <div className="admin-employee-identity">
            <div className="admin-profile-avatar" aria-hidden="true">{employee.name?.slice(0, 1) || 'N'}</div>
            <h3>{employee.name || 'Nhân viên mới'}</h3>
            <p>{employee.username || 'Chưa có tài khoản'}</p>
          </div>
          <dl className="admin-employee-detail-grid">
            <div><dt>Phòng ban</dt><dd>{departments.find((item) => item.id === employee.departmentId)?.name || '—'}</dd></div>
            <div><dt>Số điện thoại</dt><dd>{employee.phone || '—'}</dd></div>
            <div><dt>Vai trò</dt><dd>{employee.role || 'USER'}</dd></div>
            <div><dt>Trạng thái</dt><dd><span className={`admin-pill ${employee.active ? 'is-active' : 'is-locked'}`}>{employeeStatusLabel(employee.active)}</span></dd></div>
          </dl>
          <AdminEmployeeHistory employeeId={employee.id} />
        </> : (
          <div className="admin-form-grid admin-employee-edit-grid">
            {[
              ['name', 'Họ và tên'], ['username', 'Tên đăng nhập'], ['phone', 'Số điện thoại'],
            ].map(([key, label]) => <label key={key}>{label}
              <input value={draft[key] || ''} onChange={(event) => setDraft((item) => ({ ...item, [key]: event.target.value }))} />
            </label>)}
            <label>Phòng ban
              <select value={draft.departmentId ?? ''} onChange={(event) => setDraft((item) => ({ ...item, departmentId: Number(event.target.value) }))}>
                {departments.filter((department) => department.active || department.id === draft.departmentId).map((department) => <option key={department.id} value={department.id}>{department.name}{department.active ? '' : ' (đã ngừng hoạt động)'}</option>)}
              </select>
            </label>
            <label>Vai trò
              <select value={draft.role} onChange={(event) => setDraft((item) => ({ ...item, role: event.target.value }))}>
                <option value="USER">USER</option><option value="ADMIN">ADMIN</option>
              </select>
            </label>
            <label>Mật khẩu {draft.id ? '(để trống nếu không đổi)' : '(bắt buộc)'}
              <input type="password" autoComplete="new-password" value={draft.password || ''} onChange={(event) => setDraft((item) => ({ ...item, password: event.target.value }))} />
            </label>
            {!draft.id && <label className="admin-checkbox-field"><input type="checkbox" checked={Boolean(draft.active)} onChange={(event) => setDraft((item) => ({ ...item, active: event.target.checked }))} /> Tài khoản đang hoạt động</label>}
          </div>
        )}
      </div>
      <footer className="admin-employee-modal__actions">
        {draft ? <>
          <ButtonBase type="button" className="admin-button admin-button--light" onClick={onCancelEdit} disabled={saving}>Hủy</ButtonBase>
          <ButtonBase type="button" className="admin-button admin-button--primary" onClick={onSave} disabled={saving}>{saving ? 'Đang lưu...' : 'Lưu thông tin'}</ButtonBase>
        </> : <>
          <ButtonBase type="button" className="admin-button admin-button--primary" disabled={saving} onClick={() => setDraft({ ...employee, password: '' })}>Sửa thông tin</ButtonBase>
          <ButtonBase type="button" className={`admin-button ${employee.active ? 'admin-button--danger' : 'admin-button--light'}`}
            disabled={saving} onClick={onChangeActive}>{employee.active ? 'Ngừng hoạt động' : 'Kích hoạt lại'}</ButtonBase>
        </>}
      </footer>
    </Dialog>
  );
}
