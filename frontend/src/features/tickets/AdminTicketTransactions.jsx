import Button from '@mui/material/Button';
import React from 'react';
import { useCallback, useState } from 'react';
import RequestFeedback from '../../components/RequestFeedback';
import { AdminCard, AdminConfirmation, AdminToolbar, AdminTable, TableHead, TableBody, TableRow, TableCell } from '../../components/AdminUi';
import AdminCancellationDialog from '../admin/AdminCancellationDialog';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { useRequestData } from '../../hooks/useRequestData';
import { useToast } from '../../hooks/useToast';
import {
  cancelTicketAsAdmin, decidePurchase, getEmployeeTicketHistory, listAdminPurchases, listExchangeAudit, listTransfers,
} from '../../services/ticketService';
import { adminCancelable, displayDate, displayMoney, todayKey } from '../../utils/mealDates';
import { Status, ticketTypeLabel, TransferTable } from './TicketDisplay';

function PurchaseReview() {
  const today = todayKey(useCurrentTime());
  const queue = useRequestData(listAdminPurchases, today);
  const { notify } = useToast();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('all');
  const [confirmation, setConfirmation] = useState(null);
  const rows = queue.data ?? [];
  const visibleRows = status === 'all' ? [...rows].sort((a, b) =>
    Number(b.status === 'PENDING') - Number(a.status === 'PENDING')) : rows.filter(item => item.status === status);

  async function review(item, decision) {
    if (busy) return;
    const approved = decision === 'APPROVED';
    setBusy(true);
    try {
      await decidePurchase(item.id, decision);
      notify(approved ? 'Đã duyệt và phát hành vé.' : 'Đã từ chối yêu cầu.', 'success');
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      queue.reload();
      setBusy(false);
    }
  }

  return <AdminCard component="section" className="admin-table-card preview-admin-section admin-ticket-workspace">
    <AdminToolbar className="admin-workbar admin-ticket-workspace__header">
      <div className="admin-segmented" role="group" aria-label="Trạng thái yêu cầu">
        {[['all', 'Tất cả'], ['PENDING', 'Chờ duyệt'], ['APPROVED', 'Đã duyệt'], ['REJECTED', 'Từ chối']].map(([value, label]) =>
          <button key={value} type="button" aria-pressed={status === value} onClick={() => setStatus(value)}>
            {label}{queue.data && ` (${value === 'all' ? rows.length : rows.filter(item => item.status === value).length})`}
          </button>)}
      </div>
    </AdminToolbar>
    <div className="preview-admin-section__body">
      <p className="preview-note">Khi duyệt, vé được tính theo đơn giá đang áp dụng cho ngày ăn.</p>
      <RequestFeedback request={queue} />
      {queue.data && visibleRows.length > 0 && <AdminTable className="preview-table-wrap" tableClassName="preview-table" role="region" aria-label="Yêu cầu mua thêm" tabIndex={0}>
        <TableHead><TableRow><TableCell>Nhân viên</TableCell><TableCell>Ngày ăn</TableCell><TableCell>Loại vé</TableCell><TableCell>SL</TableCell><TableCell>Thành tiền lúc gửi</TableCell><TableCell>Lý do</TableCell><TableCell>Trạng thái</TableCell><TableCell>Thao tác</TableCell></TableRow></TableHead>
        <TableBody>{visibleRows.map(item => <TableRow key={item.id}>
          <TableCell>{item.userName}</TableCell><TableCell>{displayDate(item.mealDate)}</TableCell><TableCell>{ticketTypeLabel(item.ticketType)}</TableCell>
          <TableCell>{item.quantity}</TableCell><TableCell>{item.totalAmount == null ? '—' : displayMoney(item.totalAmount)}</TableCell>
          <TableCell>{item.reason}</TableCell><TableCell><Status value={item.status} /></TableCell>
          <TableCell>{item.status === 'PENDING' ? <div className="preview-actions">
            <Button type="button" variant="contained" disabled={busy || item.mealDate <= today}
              onClick={() => setConfirmation({ item, decision: 'APPROVED', label: 'Duyệt' })}>Duyệt</Button>
            <Button type="button" variant="outlined" color="error" disabled={busy || item.mealDate <= today}
              onClick={() => setConfirmation({ item, decision: 'REJECTED', label: 'Từ chối' })}>Từ chối</Button>
          </div> : '—'}</TableCell>
        </TableRow>)}</TableBody>
      </AdminTable>}
      {queue.data && !visibleRows.length && <p className="admin-empty">
        {rows.length ? 'Không có yêu cầu ở trạng thái này.' : 'Chưa có nhân viên gửi yêu cầu mua thêm vé.'}
      </p>}
    </div>
    {confirmation && <AdminConfirmation label={confirmation.label} danger={confirmation.decision === 'REJECTED'}
      message={`${confirmation.label} yêu cầu ${confirmation.item.quantity} vé của ${confirmation.item.userName}?`}
      onClose={() => setConfirmation(null)} onConfirm={() => {
        const { item, decision } = confirmation;
        setConfirmation(null);
        review(item, decision);
      }} />}
  </AdminCard>;
}

const auditLabels = {
  CREATE_EXCHANGE: 'Đăng bán',
  COMPLETE_EXCHANGE: 'Mua',
  CANCEL_EXCHANGE: 'Hủy đăng bán',
};
const expiredAudit = row => row.action === 'CANCEL_EXCHANGE' && row.description === 'Vé đã hết hạn';
function groupExchangeAudit(rows) {
  const groups = new Map();
  rows.forEach(row => {
    const key = row.ticketId == null ? `row-${row.id}` : `ticket-${row.ticketId}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  });
  const blocks = [...groups.values()].map(items => {
    items.sort((a, b) => {
      const rank = action => action === 'COMPLETE_EXCHANGE' ? 0 : action === 'CANCEL_EXCHANGE' ? 1 : 2;
      return rank(a.action) - rank(b.action) || b.id - a.id;
    });
    return items;
  });
  blocks.sort((a, b) => {
    const latest = block => Math.max(...block.map(row => new Date(row.createdAt ?? 0).getTime()));
    return latest(b) - latest(a);
  });
  return blocks;
}

function Transfers() {
  const transfers = useRequestData(listTransfers);
  const audit = useRequestData(listExchangeAudit);
  const auditBlocks = audit.data ? groupExchangeAudit(audit.data) : [];
  const [view, setView] = useState(null);
  const activeView = view ?? (transfers.data?.length === 0 && audit.data?.length ? 'audit' : 'transfers');
  return <AdminCard component="section" className="admin-table-card preview-admin-section admin-ticket-workspace">
    <AdminToolbar className="admin-workbar admin-ticket-workspace__header">
      <div className="admin-segmented" role="group" aria-label="Loại lịch sử">
        <button type="button" aria-pressed={activeView === 'transfers'} onClick={() => setView('transfers')}>
          Giao dịch hoàn tất{transfers.data && ` (${transfers.data.length})`}
        </button>
        <button type="button" aria-pressed={activeView === 'audit'} onClick={() => setView('audit')}>
          Nhật ký chợ vé{audit.data && ` (${audit.data.length})`}
        </button>
      </div>
    </AdminToolbar>
    {activeView === 'transfers' ? (
      <div className="preview-admin-section__body">
        <RequestFeedback request={transfers} />
        {transfers.data && (transfers.data.length ? <TransferTable rows={transfers.data} admin />
          : <p className="admin-empty">Chưa có giao dịch chuyển nhượng hoàn tất.</p>)}
      </div>
    ) : (
      <div className="preview-admin-section__body">
        <RequestFeedback request={audit} />
        {auditBlocks.length > 0 && <AdminTable className="preview-table-wrap" tableClassName="preview-table" role="region" aria-label="Nhật ký chợ vé" tabIndex={0}>
          <TableHead><TableRow><TableCell>Thời điểm</TableCell><TableCell>Người thực hiện</TableCell><TableCell>Thao tác</TableCell><TableCell>Nội dung</TableCell></TableRow></TableHead>
          <TableBody>{auditBlocks.map((block, blockIndex) => <React.Fragment key={`audit-block-${blockIndex}`}>
            {blockIndex > 0 && <TableRow className="preview-audit-spacer" aria-hidden="true"><TableCell colSpan="4" /></TableRow>}
            {block.map(row => <TableRow key={row.id} className={expiredAudit(row) ? 'preview-audit-row--expired' : undefined}>
              <TableCell>{row.createdAt ? `${displayDate(row.createdAt)} ${row.createdAt.slice(11, 16)}` : '—'}</TableCell>
              <TableCell>{row.actorName}</TableCell><TableCell>{expiredAudit(row) ? 'Hủy' : auditLabels[row.action] ?? row.action}</TableCell><TableCell>{row.description}</TableCell>
            </TableRow>)}
          </React.Fragment>)}</TableBody>
        </AdminTable>}
        {audit.data && !auditBlocks.length && <p className="admin-empty">Chưa có thao tác trong chợ vé.</p>}
      </div>
    )}
  </AdminCard>;
}

export default function AdminTicketTransactions({ tab }) {
  if (tab === 'purchases') return <PurchaseReview />;
  if (tab === 'transfers') return <Transfers />;
  return null;
}

export function AdminEmployeeHistory({ employeeId, onChanged }) {
  const { notify } = useToast();
  const [month, setMonth] = useState(() => todayKey().slice(0, 7));
  const [cancellation, setCancellation] = useState(null);
  const [busy, setBusy] = useState(false);
  const loadHistory = useCallback(() => {
    const [year, monthNumber] = month.split('-').map(Number);
    return getEmployeeTicketHistory(employeeId, monthNumber, year);
  }, [employeeId, month]);
  const history = useRequestData(employeeId && month ? loadHistory : null);

  async function remove(ticket, reason) {
    setBusy(true);
    try {
      await cancelTicketAsAdmin(ticket.ticketId, reason, Boolean(ticket.withdrawable));
      setCancellation(null);
      notify(ticket.withdrawable ? 'Đã bỏ chọn suất ăn.' : 'Đã hủy vé ăn.', 'success');
      onChanged?.();
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      setBusy(false);
      history.reload();
    }
  }

  if (!employeeId) return null;
  return <section className="preview-employee-history">
    <h3>Lịch ăn cá nhân và chi phí</h3>
    <div className="preview-filters">
      <label>Tháng<input type="month" value={month} onChange={event => setMonth(event.target.value)} /></label>
      {history.data && <strong>{history.data.totalTickets} vé · {displayMoney(history.data.totalAmount)}</strong>}
    </div>
    <RequestFeedback request={history} />
    {history.data && <AdminTable className="preview-table-wrap" tableClassName="preview-table"
      footer={!history.data.tickets.length && <p className="preview-empty">Chưa có vé trong tháng này.</p>}>
      <TableHead><TableRow><TableCell>Ngày ăn</TableCell><TableCell>Loại vé</TableCell><TableCell>Giá</TableCell><TableCell>Trạng thái</TableCell><TableCell>Thao tác</TableCell></TableRow></TableHead>
      <TableBody>{history.data.tickets.map(ticket => {
        const canCancel = ticket.cancellable ?? (ticket.status === 'AVAILABLE' && adminCancelable(ticket.mealDate));
        return <TableRow key={ticket.ticketId}><TableCell>{displayDate(ticket.mealDate)}</TableCell>
          <TableCell>{ticketTypeLabel(ticket.ticketType)}</TableCell><TableCell>{displayMoney(ticket.price)}</TableCell>
          <TableCell><Status value={ticket.status} /></TableCell><TableCell><Button type="button" disabled={busy || !canCancel} onClick={() => {
            setCancellation(ticket);
          }}>{ticket.withdrawable ? 'Bỏ chọn' : 'Hủy suất'}</Button></TableCell>
        </TableRow>;
      })}</TableBody>
    </AdminTable>}
    {cancellation?.withdrawable && <AdminConfirmation label="Bỏ chọn" danger
      message={`Bỏ chọn suất ngày ${displayDate(cancellation.mealDate)}?`}
      onClose={() => setCancellation(null)} onConfirm={() => { const ticket = cancellation; setCancellation(null); remove(ticket); }} />}
    {cancellation && !cancellation.withdrawable && <AdminCancellationDialog date={displayDate(cancellation.mealDate)} busy={busy}
      onClose={() => setCancellation(null)} onConfirm={reason => remove(cancellation, reason)} />}
  </section>;
}
