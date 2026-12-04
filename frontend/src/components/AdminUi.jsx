import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Pagination from '@mui/material/Pagination';
import SvgIcon from '@mui/material/SvgIcon';
import Table from '@mui/material/Table';
import TableContainer from '@mui/material/TableContainer';
import { createPortal } from 'react-dom';
import { useOutletContext } from 'react-router-dom';
import ModalDialog from './ModalDialog';

export { default as AdminCard } from '@mui/material/Card';
export { default as TableHead } from '@mui/material/TableHead';
export { default as TableBody } from '@mui/material/TableBody';
export { default as TableRow } from '@mui/material/TableRow';
export { default as TableCell } from '@mui/material/TableCell';

export function AdminTable({ className = 'admin-table-wrap', tableClassName = 'admin-table', children, footer, ...props }) {
  return <TableContainer className={className} {...props}>
    <Table className={tableClassName}>{children}</Table>
    {footer}
  </TableContainer>;
}

export function AdminStatus({ label, color = 'default', className }) {
  return <Chip className={className} label={label} color={color} />;
}

export function AdminPageActions({ section, children }) {
  const { activeId, actions } = useOutletContext();
  return actions && section === activeId && createPortal(<div className="admin-page-actions">{children}</div>, actions);
}

export function AdminToolbar({ as: Element = 'div', className = '', children, ...props }) {
  return <Element className={`admin-toolbar ${className}`} {...props}>{children}</Element>;
}

export function AdminStat({ label, value, detail, accent = false }) {
  return <Card className="admin-stat" sx={{ position: 'relative', ...(accent && { '&&': { borderTop: '3px solid', borderTopColor: 'secondary.main' } }) }}>
    <CardContent component="dl" sx={theme => ({
      m: 0, p: '15px 17px', '&:last-child': { pb: '15px' },
      [theme.breakpoints.down(761)]: { p: '10px', '&:last-child': { pb: '10px' } },
    })}>
      <dt>{label}</dt><dd>{value}</dd>{detail && <dd className="admin-stat__detail">{detail}</dd>}
    </CardContent>
    <Box aria-hidden="true" sx={theme => ({
      position: 'absolute', top: 12, right: 12, display: 'grid', placeItems: 'center', width: 30, height: 30,
      borderRadius: 1, bgcolor: 'primary.light', color: 'primary.dark',
      [theme.breakpoints.down(1100)]: { display: 'none' },
    })}>
      <SvgIcon fontSize="small"><path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
        strokeLinejoin="round" d={accent ? 'M4 6h16v12H4z M9 12h6' : 'M5 18h14 M8 15v-4m4 4V7m4 8v-6'} /></SvgIcon>
    </Box>
  </Card>;
}

export function AdminPagination({ page, totalPages, total, onChange }) {
  const labels = { previous: 'Trang trước', next: 'Trang sau' };
  return <div className="admin-pagination">
    <span>Trang {page}/{totalPages} · {total} nhân viên</span>
    <Pagination aria-label="Phân trang nhân viên" size="small" shape="rounded" color="primary" count={totalPages}
      page={page} onChange={(_, nextPage) => onChange(nextPage)}
      getItemAriaLabel={(type, targetPage) => labels[type] ?? `Trang ${targetPage}`} />
  </div>;
}

export function AdminConfirmation({ message, label, danger = false, onConfirm, onClose }) {
  return <ModalDialog title="Xác nhận thao tác" onClose={onClose}>
    {() => <div className="admin-confirmation">
      <p>{message}</p>
      <div className="app-dialog__actions">
        <Button type="button" autoFocus variant="outlined" onClick={onClose}>Quay lại</Button>
        <Button type="button" variant={danger ? 'outlined' : 'contained'} color={danger ? 'error' : 'primary'}
          onClick={onConfirm}>{label}</Button>
      </div>
    </div>}
  </ModalDialog>;
}
