import { AdminTable, TableHead, TableBody, TableRow, TableCell } from '../../components/AdminUi';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import { displayDate, displayMoney } from '../../utils/mealDates';
import { summarizeTickets } from './reportSelectors';
import { sourceName } from './reportWorkbook';

export default function ReportEmployeeDrawer({ selectedEmployee, employeeId, employeeTickets, transactions, departmentNames, employeeName, onClose }) {
  return (
    <Drawer open anchor="right" onClose={onClose} slotProps={{ paper: {
      className: 'rv4-drawer admin-dialog', role: 'dialog', 'aria-modal': true, 'aria-label': `Chi tiết vé ${selectedEmployee.name}`,
    } }}>
        <header><div><small>CHI TIẾT THEO NHÂN VIÊN</small><h2>{selectedEmployee.name}</h2><p>{selectedEmployee.code} · {departmentNames.get(String(selectedEmployee.departmentId)) || '—'}</p></div><IconButton aria-label="Đóng chi tiết" onClick={onClose}>×</IconButton></header>
        <div className="rv4-drawer-body"><div className="rv4-mini-kpis"><div><small>Vé đang sở hữu</small><strong>{employeeTickets.length}</strong></div><div><small>Tổng tiền</small><strong>{displayMoney(summarizeTickets(employeeTickets).amount)}</strong></div></div>
          <h3>Danh sách vé theo ngày</h3>
          <AdminTable className="rv4-table-viewport" tableClassName="rv4-table"><TableHead><TableRow><TableCell>Ngày</TableCell><TableCell>Mã vé</TableCell><TableCell>Loại</TableCell><TableCell>Nguồn</TableCell><TableCell>Giá</TableCell></TableRow></TableHead><TableBody>{employeeTickets.map(t => <TableRow key={t.id}><TableCell>{displayDate(t.date)}</TableCell><TableCell>{t.code ?? t.id}</TableCell><TableCell>{t.type === 'SPECIAL' ? 'Đặc biệt' : 'Thường'}</TableCell><TableCell>{sourceName(t)}</TableCell><TableCell>{displayMoney(t.amount)}</TableCell></TableRow>)}{!employeeTickets.length && <TableRow><TableCell colSpan={5}>Không có vé phù hợp.</TableCell></TableRow>}</TableBody></AdminTable>
          <h3>Lịch sử nhận / nhượng vé trong kỳ</h3>
          <AdminTable className="rv4-table-viewport" tableClassName="rv4-table"><TableHead><TableRow><TableCell>Ngày ăn</TableCell><TableCell>Vai trò</TableCell><TableCell>Đối tác</TableCell><TableCell>SL</TableCell><TableCell>Giá trị</TableCell></TableRow></TableHead><TableBody>{transactions.map(x => {const incoming = String(x.toId) === employeeId;return <TableRow key={x.id}><TableCell>{displayDate(x.date)}</TableCell><TableCell>{incoming ? 'Nhận vé' : 'Nhượng vé'}</TableCell><TableCell>{employeeName(incoming ? x.fromId : x.toId)}</TableCell><TableCell>{x.quantity || 1}</TableCell><TableCell>{displayMoney(x.amount)}</TableCell></TableRow>;})}{!transactions.length && <TableRow><TableCell colSpan={5}>Chưa có giao dịch hoàn tất.</TableCell></TableRow>}</TableBody></AdminTable>
          <p className="rv4-help">Tiền trên báo cáo là giá trị vé hợp lệ hiện đang sở hữu. Lịch sử giao dịch không được cộng thêm một lần nữa.</p>
        </div>
    </Drawer>
  );
}
