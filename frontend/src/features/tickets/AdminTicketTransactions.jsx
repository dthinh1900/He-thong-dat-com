import ButtonBase from '@mui/material/ButtonBase';
import Table from '@mui/material/Table';
import React from 'react';
import { useCallback, useState } from 'react';
import RequestFeedback from '../../components/RequestFeedback';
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
  const rows = queue.data ?? [];
  const visibleRows = status === 'all' ? [...rows].sort((a, b) =>
    Number(b.status === 'PENDING') - Number(a.status === 'PENDING')) : rows.filter(item => item.status === status);

  async function review(item, decision) {
    if (busy) return;
    const approved = decision === 'APPROVED';
    if (!window.confirm(`${approved ? 'Duyệt' : 'Từ chối'} yêu cầu ${item.quantity} vé của ${item.userName}?`)) return;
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

  return <section className="admin-table-card preview-admin-section admin-ticket-workspace">
    <div className="admin-workbar admin-ticket-workspace__header">
      <div className="admin-segmented" role="group" aria-label="Trạng thái yêu cầu">
        {[['all', 'Tất cả'], ['PENDING', 'Chờ duyệt'], ['APPROVED', 'Đã duyệt'], ['REJECTED', 'Từ chối']].map(([value, label]) =>
          <button key={value} type="button" aria-pressed={status === value} onClick={() => setStatus(value)}>
            {label}{queue.data && ` (${value === 'all' ? rows.length : rows.filter(item => item.status === value).length})`}
          </button>)}
      </div>
    </div>
    <div className="preview-admin-section__body">
      <p className="preview-note">Khi duyệt, vé được tính theo đơn giá đang áp dụng cho ngày ăn.</p>
      <RequestFeedback request={queue} />
      {queue.data && visibleRows.length > 0 && <div className="preview-table-wrap" role="region" aria-label="Yêu cầu mua thêm" tabIndex={0}>
        <Table className="preview-table">
        <thead><tr><th>Nhân viên</th><th>Ngày ăn</th><th>Loại vé</th><th>SL</th><th>Thành tiền lúc gửi</th><th>Lý do</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
        <tbody>{visibleRows.map(item => <tr key={item.id}>
          <td>{item.userName}</td><td>{displayDate(item.mealDate)}</td><td>{ticketTypeLabel(item.ticketType)}</td>
          <td>{item.quantity}</td><td>{item.totalAmount == null ? '—' : displayMoney(item.totalAmount)}</td>
          <td>{item.reason}</td><td><Status value={item.status} /></td>
          <td>{item.status === 'PENDING' ? <div className="preview-actions">
            <ButtonBase type="button" className="preview-link" disabled={busy || item.mealDate <= today} onClick={() => review(item, 'APPROVED')}>Duyệt</ButtonBase>
            <ButtonBase type="button" className="preview-link" disabled={busy || item.mealDate <= today} onClick={() => review(item, 'REJECTED')}>Từ chối</ButtonBase>
          </div> : '—'}</td>
        </tr>)}</tbody>
      </Table></div>}
      {queue.data && !visibleRows.length && <p className="admin-empty">
        {rows.length ? 'Không có yêu cầu ở trạng thái này.' : 'Chưa có nhân viên gửi yêu cầu mua thêm vé.'}
      </p>}
    </div>
  </section>;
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
  return <section className="admin-table-card preview-admin-section admin-ticket-workspace">
    <div className="admin-workbar admin-ticket-workspace__header">
      <div className="admin-segmented" role="group" aria-label="Loại lịch sử">
        <button type="button" aria-pressed={activeView === 'transfers'} onClick={() => setView('transfers')}>
          Giao dịch hoàn tất{transfers.data && ` (${transfers.data.length})`}
        </button>
        <button type="button" aria-pressed={activeView === 'audit'} onClick={() => setView('audit')}>
          Nhật ký chợ vé{audit.data && ` (${audit.data.length})`}
        </button>
      </div>
    </div>
    {activeView === 'transfers' ? (
      <div className="preview-admin-section__body">
        <RequestFeedback request={transfers} />
        {transfers.data && (transfers.data.length ? <TransferTable rows={transfers.data} admin />
          : <p className="admin-empty">Chưa có giao dịch chuyển nhượng hoàn tất.</p>)}
      </div>
    ) : (
      <div className="preview-admin-section__body">
        <RequestFeedback request={audit} />
        {auditBlocks.length > 0 && <div className="preview-table-wrap" role="region" aria-label="Nhật ký chợ vé" tabIndex={0}>
          <Table className="preview-table">
          <thead><tr><th>Thời điểm</th><th>Người thực hiện</th><th>Thao tác</th><th>Nội dung</th></tr></thead>
          <tbody>{auditBlocks.map((block, blockIndex) => <React.Fragment key={`audit-block-${blockIndex}`}>
            {blockIndex > 0 && <tr className="preview-audit-spacer" aria-hidden="true"><td colSpan="4" /></tr>}
            {block.map(row => <tr key={row.id} className={expiredAudit(row) ? 'preview-audit-row--expired' : undefined}>
              <td>{row.createdAt ? `${displayDate(row.createdAt)} ${row.createdAt.slice(11, 16)}` : '—'}</td>
              <td>{row.actorName}</td><td>{expiredAudit(row) ? 'Hủy' : auditLabels[row.action] ?? row.action}</td><td>{row.description}</td>
            </tr>)}
          </React.Fragment>)}</tbody>
        </Table></div>}
        {audit.data && !auditBlocks.length && <p className="admin-empty">Chưa có thao tác trong chợ vé.</p>}
      </div>
    )}
  </section>;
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
    {history.data && <div className="preview-table-wrap"><Table className="preview-table">
      <thead><tr><th>Ngày ăn</th><th>Loại vé</th><th>Giá</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
      <tbody>{history.data.tickets.map(ticket => {
        const canCancel = ticket.cancellable ?? (ticket.status === 'AVAILABLE' && adminCancelable(ticket.mealDate));
        return <tr key={ticket.ticketId}><td>{displayDate(ticket.mealDate)}</td>
          <td>{ticketTypeLabel(ticket.ticketType)}</td><td>{displayMoney(ticket.price)}</td>
          <td><Status value={ticket.status} /></td><td><ButtonBase className="preview-link" type="button" disabled={busy || !canCancel} onClick={() => {
            if (!ticket.withdrawable) setCancellation(ticket);
            else if (window.confirm('Bỏ chọn suất ngày ' + displayDate(ticket.mealDate) + '?')) remove(ticket);
          }}>{ticket.withdrawable ? 'Bỏ chọn' : 'Hủy suất'}</ButtonBase></td>
        </tr>;
      })}</tbody>
    </Table>{!history.data.tickets.length && <p className="preview-empty">Chưa có vé trong tháng này.</p>}</div>}
    {cancellation && <AdminCancellationDialog date={displayDate(cancellation.mealDate)} busy={busy}
      onClose={() => setCancellation(null)} onConfirm={reason => remove(cancellation, reason)} />}
  </section>;
}
