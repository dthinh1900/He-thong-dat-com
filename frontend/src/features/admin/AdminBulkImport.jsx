import { AdminTable, TableHead, TableBody, TableRow, TableCell } from '../../components/AdminUi';
import ButtonBase from '@mui/material/ButtonBase';
import Button from '@mui/material/Button';
import { useState } from 'react';
import ModalDialog from '../../components/ModalDialog';
import { useToast } from '../../hooks/useToast';
import { importEmployees } from '../../services/adminService';
import { exportEmployeeTemplate, parseEmployeeFile } from '../../utils/employeeWorkbook';

export default function AdminBulkImport({ departments, employees, onImported, disabled }) {
  const { notify } = useToast();
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const errors = rows.filter(row => row.error).length;
  const canImport = rows.length > 0 && errors === 0;

  async function choose(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setRows([]);
    try { setRows(await parseEmployeeFile(file, { departments, employees })); }
    catch (error) { notify(error.message || 'Không đọc được file Excel.', 'error'); }
    finally { setBusy(false); }
  }

  async function submit() {
    if (!canImport) return;
    setBusy(true);
    try {
      const created = await importEmployees(rows.map(({ row, employee }) => ({ row, employee })));
      setRows([]);
      setOpen(false);
      notify(`Đã thêm ${created.length} nhân viên.`, 'success');
      await onImported();
    } catch (error) { notify(error.message || 'Không nhập được danh sách nhân viên.', 'error'); }
    finally { setBusy(false); }
  }

  return <>
    <ButtonBase type="button" className="admin-button admin-button--light" aria-haspopup="dialog"
      disabled={disabled || busy} onClick={() => setOpen(true)}>⇧ Import danh sách nhân viên từ Excel</ButtonBase>
    {open && <ModalDialog title="Import danh sách nhân viên từ Excel" busy={busy} onClose={() => setOpen(false)}>
    {() => <div className="admin-import-modal">
      <p className="preview-note">Điền mật khẩu ban đầu cho từng tài khoản, rồi kiểm tra danh sách trước khi nhập.</p>
      <div className="preview-actions">
        <Button type="button" variant="outlined" disabled={busy} onClick={() =>
          exportEmployeeTemplate(departments.find(d => d.active)?.name).catch(error => notify(error.message, 'error'))}>
          Tải file mẫu
        </Button>
        <label className="preview-upload">Chọn file XLSX<input type="file" accept=".xlsx" disabled={busy} onChange={choose} /></label>
      </div>
      {rows.length > 0 && <>
        <p>{rows.length} dòng · {errors} lỗi</p>
        <AdminTable className="preview-table-wrap" tableClassName="preview-table">
            <TableHead><TableRow><TableCell>Dòng</TableCell><TableCell>Họ tên</TableCell><TableCell>Tài khoản</TableCell><TableCell>Phòng ban</TableCell><TableCell>Kiểm tra</TableCell></TableRow></TableHead>
            <TableBody>{rows.map(({ row, employee, departmentName, error }) => <TableRow key={row}>
              <TableCell>{row}</TableCell><TableCell>{employee.name}</TableCell><TableCell>{employee.username}</TableCell>
              <TableCell>{departmentName}</TableCell><TableCell>{error || 'Hợp lệ'}</TableCell>
            </TableRow>)}</TableBody>
          </AdminTable>
        <Button type="button" variant="contained" disabled={!canImport || busy} onClick={submit}>
          {busy ? 'Đang nhập...' : `Nhập ${rows.length} nhân viên`}
        </Button>
      </>}
    </div>}
    </ModalDialog>}
  </>;
}
