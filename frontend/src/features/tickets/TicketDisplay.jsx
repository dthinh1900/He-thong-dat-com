import Table from '@mui/material/Table';
import { useTheme } from '@mui/material/styles';
import { AdminStatus, AdminTable, TableBody, TableCell, TableHead, TableRow } from '../../components/AdminUi';
import { useAuth } from '../../hooks/useAuth';
import { displayDate, displayMoney } from '../../utils/mealDates';
import '../../styles/feature-panels.css';

export function TicketPanel({ title, className, children }) {
  return <section className={className ? `preview-panel ${className}` : 'preview-panel'} aria-label={title}>
    <h2 className="user-tile__heading">{title}</h2>
    <div className="preview-panel__body">{children}</div>
  </section>;
}

export const ticketTypeLabel = type => type === 'SPECIAL' ? 'Suất đặc biệt' : 'Suất thường';

const statusLabels = {
  PENDING: 'Chờ duyệt', APPROVED: 'Đã duyệt', REJECTED: 'Từ chối', OPEN: 'Đang đăng bán',
  PARTIALLY_FILLED: 'Đã nhận một phần', MATCHED: 'Đã khớp', CANCELLED: 'Đã hủy', WITHDRAWN: 'Đã bỏ chọn',
  COMPLETED: 'Hoàn tất', EXPIRED: 'Hết hạn', AVAILABLE: 'Hợp lệ', USED: 'Đã sử dụng',
  LISTED_FOR_EXCHANGE: 'Đang đăng bán', PENDING_APPROVAL: 'Chờ duyệt',
};
const statusColors = {
  APPROVED: 'success', COMPLETED: 'success', AVAILABLE: 'success', MATCHED: 'success',
  PENDING: 'warning', PENDING_APPROVAL: 'warning', OPEN: 'warning', PARTIALLY_FILLED: 'warning',
  LISTED_FOR_EXCHANGE: 'warning', REJECTED: 'error',
};

export function Status({ value }) {
  const { admin } = useTheme();
  if (admin) return <AdminStatus label={statusLabels[value] ?? value} color={statusColors[value]}
    className={`preview-status--${value?.toLowerCase()}`} />;
  return <span className={`preview-status preview-status--${value?.toLowerCase()}`}>{statusLabels[value] ?? value}</span>;
}

export function TransferTable({ rows, admin = false }) {
  const { user } = useAuth();
  const Head = admin ? TableHead : 'thead';
  const Body = admin ? TableBody : 'tbody';
  const Row = admin ? TableRow : 'tr';
  const HeaderCell = admin ? TableCell : 'th';
  const Cell = admin ? TableCell : 'td';
  const empty = !rows.length && <p className="preview-empty">Chưa có giao dịch.</p>;
  const content = <>
    <Head><Row>{admin ? <><HeaderCell>Người bán</HeaderCell><HeaderCell>Người nhận</HeaderCell></> : <HeaderCell>Vai trò</HeaderCell>}
      <HeaderCell>Ngày ăn</HeaderCell><HeaderCell>Loại vé</HeaderCell><HeaderCell>Số lượng</HeaderCell>
      <HeaderCell>Thành tiền</HeaderCell><HeaderCell>Trạng thái</HeaderCell></Row></Head>
    <Body>{rows.map(item => <Row key={item.id}>
      {admin ? <><Cell>{item.sellerName}</Cell><Cell>{item.buyerName}</Cell></>
        : <Cell>{item.sellerId === user?.id ? 'Đã nhượng' : 'Đã nhận'}</Cell>}
      <Cell>{displayDate(item.mealDate)}</Cell><Cell>{ticketTypeLabel(item.ticketType)}</Cell>
      <Cell>{item.quantity ?? 1}</Cell><Cell>{displayMoney(item.amount)}</Cell><Cell><Status value="COMPLETED" /></Cell>
    </Row>)}</Body>
  </>;
  return admin ? <AdminTable className="preview-table-wrap" tableClassName="preview-table" tabIndex={0}
    role="region" aria-label="Giao dịch trao đổi vé" footer={empty}>{content}</AdminTable>
    : <div className="preview-table-wrap"><Table className="preview-table">{content}</Table>{empty}</div>;
}
