import ButtonBase from '@mui/material/ButtonBase';
import Button from '@mui/material/Button';
import { useState } from 'react';
import RequestFeedback from '../../components/RequestFeedback';
import { AdminCard, AdminConfirmation, AdminPageActions, AdminPagination, AdminStatus, AdminToolbar, AdminTable, TableHead, TableBody, TableRow, TableCell } from '../../components/AdminUi';
import AdminBulkImport from './AdminBulkImport';
import AdminEmployeeDialog from './AdminEmployeeDialog';
import AdminDepartmentDialog from './AdminDepartmentDialog';
import { employeeStatusLabel, sortVietnamese } from './adminFormatting';
import { useAdminPeople } from './useAdminPeople';

const pageSize = 15;

export default function AdminPeopleSection({ section }) {
  const {
    departments, employees, loading, loadError, saving, selectedEmployee, setSelectedEmployee,
    employeeDraft, setEmployeeDraft, departmentDraft, setDepartmentDraft, employeeSearch, setEmployeeSearch,
    appliedEmployeeSearch, setAppliedEmployeeSearch, employeeDepartmentFilter, setEmployeeDepartmentFilter,
    employeeStatusFilter, setEmployeeStatusFilter,
    filteredEmployees, loadPeople, startAddEmployee, cancelEmployeeEdit, saveEmployee, changeEmployeeActive,
    saveDepartment, openEmployee,
  } = useAdminPeople(section);

  const ready = !loading && !loadError;
  const employeeView = section === 'employees';
  const departmentNames = new Map(departments.map(item => [item.id, item.name]));
  const filtered = Boolean(appliedEmployeeSearch.trim() || employeeDepartmentFilter !== 'all' || employeeStatusFilter !== 'all');
  const [page, setPage] = useState(1);
  const [confirmStatus, setConfirmStatus] = useState(false);
  const statusAction = selectedEmployee?.active ? 'Ngừng hoạt động' : 'Kích hoạt lại';
  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleEmployees = sortVietnamese(filteredEmployees, 'name')
    .slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return <div className="admin-directory">
    {!employeeView && <AdminPageActions section={section}>
      <Button type="button" variant="contained" disabled={!ready || saving}
        onClick={() => setDepartmentDraft({ name: '', description: '', active: true })}>
        ＋ Thêm phòng ban
      </Button>
    </AdminPageActions>}
    {employeeView && <AdminToolbar as="form" className="admin-directory__filters admin-toolbar--panel" onSubmit={event => {
        event.preventDefault();
        setAppliedEmployeeSearch(employeeSearch);
        setPage(1);
      }}>
        <div className="admin-directory__search">
          <label htmlFor="admin-employee-search">Tìm nhân viên</label>
          <div className="admin-directory__search-group">
            <input id="admin-employee-search" type="search" value={employeeSearch} onChange={event => setEmployeeSearch(event.target.value)}
              placeholder="Tên hoặc tài khoản" />
            <ButtonBase type="submit" className="admin-button admin-directory__search-button" disabled={!ready}>Tìm kiếm</ButtonBase>
          </div>
        </div>
        <label>Phòng ban<select value={employeeDepartmentFilter} onChange={event => { setEmployeeDepartmentFilter(event.target.value); setPage(1); }}>
          <option value="all">Tất cả phòng ban</option>
          {sortVietnamese(departments, 'name').map(department => <option key={department.id} value={department.id}>
            {department.name}
          </option>)}
        </select></label>
        <label>Trạng thái<select value={employeeStatusFilter} onChange={event => { setEmployeeStatusFilter(event.target.value); setPage(1); }}>
          <option value="all">Tất cả trạng thái</option>
          <option value="active">{employeeStatusLabel(true)}</option>
          <option value="inactive">{employeeStatusLabel(false)}</option>
        </select></label>
        <div className="admin-toolbar__actions">
          {filtered && <ButtonBase type="button" className="admin-text-button" onClick={() => {
            setEmployeeSearch('');
            setAppliedEmployeeSearch('');
            setEmployeeDepartmentFilter('all');
            setEmployeeStatusFilter('all');
            setPage(1);
          }}>Xóa lọc</ButtonBase>}
          <AdminBulkImport disabled={!ready || saving} departments={departments} employees={employees} onImported={loadPeople} />
          <ButtonBase type="button" className="admin-button admin-button--primary" disabled={!ready || saving} onClick={startAddEmployee}>
            ＋ Thêm nhân viên
          </ButtonBase>
        </div>
    </AdminToolbar>}

    <RequestFeedback request={{ loading, error: loadError, reload: loadPeople }} />
    {ready && employeeView && <>
      {filteredEmployees.length > 0 ? <AdminCard component="section" className="admin-table-card">
        <h3>{filteredEmployees.length} nhân viên</h3>
        <AdminTable className="admin-table-wrap" tableClassName="admin-table admin-directory__table" role="region" aria-label="Danh sách nhân viên" tabIndex={0}>
            <TableHead><TableRow><TableCell>Họ và tên</TableCell><TableCell>Tài khoản</TableCell><TableCell>Phòng ban</TableCell><TableCell>Trạng thái</TableCell><TableCell>Thao tác</TableCell></TableRow></TableHead>
            <TableBody>{visibleEmployees.map(employee => <TableRow key={employee.id}>
              <TableCell><b>{employee.name}</b></TableCell><TableCell>{employee.username}</TableCell><TableCell>{departmentNames.get(employee.departmentId) || '—'}</TableCell>
              <TableCell><AdminStatus label={employeeStatusLabel(employee.active)} color={employee.active ? 'success' : 'default'} /></TableCell>
              <TableCell><Button type="button" disabled={saving} onClick={() => openEmployee(employee)}>Chi tiết</Button></TableCell>
            </TableRow>)}</TableBody>
          </AdminTable>
        {totalPages > 1 && <AdminPagination page={currentPage} totalPages={totalPages}
          total={filteredEmployees.length} onChange={setPage} />}
      </AdminCard> : <p className="admin-empty">{filtered ? 'Không có nhân viên phù hợp. Hãy đổi hoặc xóa bộ lọc.'
        : departments.length ? 'Chưa có nhân viên. Bạn có thể thêm tài khoản hoặc nhập từ Excel.'
          : 'Hãy tạo phòng ban trước khi thêm nhân viên.'}</p>}
    </>}

    {ready && !employeeView && (departments.length ? <AdminCard component="section" className="admin-table-card">
      <h3>{departments.length} phòng ban</h3>
      <AdminTable className="admin-table-wrap" tableClassName="admin-table admin-directory__table" role="region" aria-label="Danh sách phòng ban" tabIndex={0}>
          <TableHead><TableRow><TableCell>Phòng ban</TableCell><TableCell>Mô tả</TableCell><TableCell>Nhân viên</TableCell><TableCell>Trạng thái</TableCell><TableCell>Thao tác</TableCell></TableRow></TableHead>
          <TableBody>{sortVietnamese(departments, 'name').map(department => <TableRow key={department.id}>
            <TableCell><b>{department.name}</b></TableCell><TableCell>{department.description || '—'}</TableCell><TableCell>{department.employeeCount ?? 0}</TableCell>
            <TableCell><AdminStatus label={employeeStatusLabel(department.active)} color={department.active ? 'success' : 'default'} /></TableCell>
            <TableCell><Button type="button" disabled={saving}
              onClick={() => setDepartmentDraft({ ...department })}>Sửa</Button></TableCell>
          </TableRow>)}</TableBody>
        </AdminTable>
    </AdminCard> : <p className="admin-empty">Chưa có phòng ban. Bấm Thêm phòng ban để tạo mới.</p>)}

    {selectedEmployee && <AdminEmployeeDialog employee={selectedEmployee} draft={employeeDraft}
      setDraft={setEmployeeDraft} departments={departments} saving={saving}
      onClose={() => { setEmployeeDraft(null); setSelectedEmployee(null); }} onCancelEdit={cancelEmployeeEdit}
      onSave={saveEmployee} onChangeActive={() => setConfirmStatus(true)} />}
    {selectedEmployee && confirmStatus && <AdminConfirmation label={statusAction} danger={selectedEmployee.active}
      message={`${statusAction} tài khoản ${selectedEmployee.name}?${selectedEmployee.active ? ' Lịch sử đăng ký và vé ăn vẫn được giữ.' : ''}`}
      onClose={() => setConfirmStatus(false)} onConfirm={() => { setConfirmStatus(false); changeEmployeeActive(); }} />}
    {departmentDraft && <AdminDepartmentDialog draft={departmentDraft} setDraft={setDepartmentDraft}
      saving={saving} onClose={() => setDepartmentDraft(null)} onSave={saveDepartment} />}
  </div>;
}
