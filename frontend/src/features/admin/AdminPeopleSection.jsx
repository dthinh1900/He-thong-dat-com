import ButtonBase from '@mui/material/ButtonBase';
import Table from '@mui/material/Table';
import RequestFeedback from '../../components/RequestFeedback';
import AdminBulkImport from './AdminBulkImport';
import AdminEmployeeDialog from './AdminEmployeeDialog';
import AdminDepartmentDialog from './AdminDepartmentDialog';
import { employeeStatusLabel, sortVietnamese } from './adminFormatting';
import { useAdminPeople } from './useAdminPeople';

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

  return <div className="admin-directory">
    <div className="admin-workbar">
      {employeeView ? <form className="admin-directory__filters" onSubmit={event => {
        event.preventDefault();
        setAppliedEmployeeSearch(employeeSearch);
      }}>
        <div className="admin-directory__search">
          <label htmlFor="admin-employee-search">Tìm nhân viên</label>
          <div className="admin-directory__search-group">
            <input id="admin-employee-search" type="search" value={employeeSearch} onChange={event => setEmployeeSearch(event.target.value)}
              placeholder="Tên hoặc tài khoản" />
            <ButtonBase type="submit" className="admin-button admin-button--light" disabled={!ready}>Tìm kiếm</ButtonBase>
          </div>
        </div>
        <label>Phòng ban<select value={employeeDepartmentFilter} onChange={event => setEmployeeDepartmentFilter(event.target.value)}>
          <option value="all">Tất cả phòng ban</option>
          {sortVietnamese(departments, 'name').map(department => <option key={department.id} value={department.id}>
            {department.name}
          </option>)}
        </select></label>
        <label>Trạng thái<select value={employeeStatusFilter} onChange={event => setEmployeeStatusFilter(event.target.value)}>
          <option value="all">Tất cả trạng thái</option>
          <option value="active">{employeeStatusLabel(true)}</option>
          <option value="inactive">{employeeStatusLabel(false)}</option>
        </select></label>
        {filtered && <ButtonBase type="button" className="admin-text-button" onClick={() => {
          setEmployeeSearch('');
          setAppliedEmployeeSearch('');
          setEmployeeDepartmentFilter('all');
          setEmployeeStatusFilter('all');
        }}>Xóa lọc</ButtonBase>}
      </form> : ready && <span className="admin-workbar__count">{departments.length} phòng ban</span>}
      <div className="admin-directory__actions">
        {employeeView && <AdminBulkImport disabled={!ready || saving} departments={departments} employees={employees}
          onImported={loadPeople} />}
        <ButtonBase type="button" className="admin-button admin-button--primary" disabled={!ready || saving} onClick={employeeView
          ? startAddEmployee : () => setDepartmentDraft({ name: '', description: '', active: true })}>
          {employeeView ? '＋ Thêm nhân viên' : '＋ Thêm phòng ban'}
        </ButtonBase>
      </div>
    </div>

    <RequestFeedback request={{ loading, error: loadError, reload: loadPeople }} />
    {ready && employeeView && <>
      {filteredEmployees.length > 0 ? <section className="admin-table-card">
        <h3>{filteredEmployees.length} nhân viên</h3>
        <div className="admin-table-wrap" role="region" aria-label="Danh sách nhân viên" tabIndex={0}>
          <Table className="admin-table admin-directory__table">
            <thead><tr><th>Họ và tên</th><th>Tài khoản</th><th>Phòng ban</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
            <tbody>{sortVietnamese(filteredEmployees, 'name').map(employee => <tr key={employee.id}>
              <td><b>{employee.name}</b></td><td>{employee.username}</td><td>{departmentNames.get(employee.departmentId) || '—'}</td>
              <td><span className={`admin-pill ${employee.active ? 'is-active' : 'is-locked'}`}>{employeeStatusLabel(employee.active)}</span></td>
              <td><ButtonBase type="button" className="admin-text-button" disabled={saving} onClick={() => openEmployee(employee)}>Chi tiết</ButtonBase></td>
            </tr>)}</tbody>
          </Table>
        </div>
      </section> : <p className="admin-empty">{filtered ? 'Không có nhân viên phù hợp. Hãy đổi hoặc xóa bộ lọc.'
        : departments.length ? 'Chưa có nhân viên. Bạn có thể thêm tài khoản hoặc nhập từ Excel.'
          : 'Hãy tạo phòng ban trước khi thêm nhân viên.'}</p>}
    </>}

    {ready && !employeeView && (departments.length ? <section className="admin-table-card">
      <div className="admin-table-wrap" role="region" aria-label="Danh sách phòng ban" tabIndex={0}>
        <Table className="admin-table admin-directory__table">
          <thead><tr><th>Phòng ban</th><th>Mô tả</th><th>Nhân viên</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
          <tbody>{sortVietnamese(departments, 'name').map(department => <tr key={department.id}>
            <td><b>{department.name}</b></td><td>{department.description || '—'}</td><td>{department.employeeCount ?? 0}</td>
            <td><span className={`admin-pill ${department.active ? 'is-active' : 'is-locked'}`}>{department.active ? 'Hoạt động' : 'Ngừng hoạt động'}</span></td>
            <td><ButtonBase type="button" className="admin-text-button" disabled={saving}
              onClick={() => setDepartmentDraft({ ...department })}>Sửa</ButtonBase></td>
          </tr>)}</tbody>
        </Table>
      </div>
    </section> : <p className="admin-empty">Chưa có phòng ban. Bấm Thêm phòng ban để tạo mới.</p>)}

    {selectedEmployee && <AdminEmployeeDialog employee={selectedEmployee} draft={employeeDraft}
      setDraft={setEmployeeDraft} departments={departments} saving={saving}
      onClose={() => { setEmployeeDraft(null); setSelectedEmployee(null); }} onCancelEdit={cancelEmployeeEdit}
      onSave={saveEmployee} onChangeActive={changeEmployeeActive} />}
    {departmentDraft && <AdminDepartmentDialog draft={departmentDraft} setDraft={setDepartmentDraft}
      saving={saving} onClose={() => setDepartmentDraft(null)} onSave={saveDepartment} />}
  </div>;
}
