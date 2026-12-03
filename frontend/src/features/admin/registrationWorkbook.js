import { downloadWorkbook, loadExcel } from '../../utils/workbook';

export async function writeRegistrationWorkbook({ roster, showTypes }) {
  const ExcelJS = await loadExcel();
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Hệ thống đặt cơm';
  workbook.created = new Date();
  const sheet = workbook.addWorksheet('Danh sach dat com', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });
  const monthly = roster.date !== roster.endDate;
  sheet.columns = [
    { header: 'STT', key: 'index', width: 8 },
    { header: monthly ? 'Tháng' : 'Ngày ăn', key: 'date', width: 16 },
    { header: 'Phòng ban', key: 'department', width: 26 },
    { header: 'Họ và tên', key: 'name', width: 30 },
    { header: 'Số suất', key: 'quantity', width: 12 },
    ...(showTypes ? [
      { header: 'Suất thường', key: 'normal', width: 15 },
      { header: 'Suất đặc biệt', key: 'special', width: 15 },
    ] : []),
    { header: 'Tiền ăn (đ)', key: 'amount', width: 18, style: { numFmt: '#,##0' } },
  ];
  sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: sheet.columnCount } };
  const rows = roster.rows.filter(row => row.quantity > 0);
  const [year, month, day] = roster.date.split('-');
  rows.forEach((row, index) => {
    const cells = {
      index: index + 1, date: (monthly ? '' : day + '/') + month + '/' + year,
      department: row.departmentName, name: row.name, quantity: row.quantity, amount: Number(row.totalAmount),
    };
    if (showTypes) Object.assign(cells, { normal: row.normalCount, special: row.specialCount });
    sheet.addRow(cells);
  });
  const header = sheet.getRow(1);
  header.height = 24;
  header.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF176DA5' } };
    cell.alignment = { vertical: 'middle', horizontal: 'center' };
    cell.border = { bottom: { style: 'thin', color: { argb: 'FFDCE4EC' } } };
  });
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber > 1) {
      row.eachCell((cell) => {
        cell.alignment = { vertical: 'middle', wrapText: true };
        cell.border = { bottom: { style: 'hair', color: { argb: 'FFE5EAF0' } } };
      });
    }
  });
  const filename = `danh-sach-dat-com-${monthly ? roster.date.slice(0, 7) : roster.date}.xlsx`;
  await downloadWorkbook(workbook, filename);
  return rows.length;
}
