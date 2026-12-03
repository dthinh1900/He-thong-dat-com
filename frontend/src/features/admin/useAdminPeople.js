import { useCallback, useEffect, useMemo, useState } from 'react';
import { useToast } from '../../hooks/useToast';
import { createDepartment, createEmployee, getDepartments, getEmployee, getEmployees,
  setEmployeeActive, updateDepartment, updateEmployee } from '../../services/adminService';

export function useAdminPeople(section) {
  const { notify } = useToast();
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeDraft, setEmployeeDraft] = useState(null);
  const [departmentDraft, setDepartmentDraft] = useState(null);
  const [employeeSearch, setEmployeeSearch] = useState('');
  const [appliedEmployeeSearch, setAppliedEmployeeSearch] = useState('');
  const [employeeDepartmentFilter, setEmployeeDepartmentFilter] = useState('all');
  const [employeeStatusFilter, setEmployeeStatusFilter] = useState('all');

  const activeDepartments = useMemo(() => departments.filter((item) => item.active), [departments]);
  const filteredEmployees = useMemo(() => {
    const keyword = appliedEmployeeSearch.trim().toLocaleLowerCase('vi');
    return employees.filter(employee =>
      (employeeDepartmentFilter === 'all' || String(employee.departmentId) === employeeDepartmentFilter)
      && (employeeStatusFilter === 'all' || Boolean(employee.active) === (employeeStatusFilter === 'active'))
      && (!keyword || [employee.name, employee.username]
        .some(value => String(value ?? '').toLocaleLowerCase('vi').includes(keyword))));
  }, [employees, appliedEmployeeSearch, employeeDepartmentFilter, employeeStatusFilter]);

  const loadPeople = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const [departmentRows, employeeRows] = await Promise.all([
        getDepartments(),
        section === 'employees' ? getEmployees() : null,
      ]);
      setDepartments(departmentRows);
      if (employeeRows) setEmployees(employeeRows);
    } catch (error) {
      setLoadError(error.message || 'Không tải được danh sách nhân viên và phòng ban.');
    } finally {
      setLoading(false);
    }
  }, [section]);

  useEffect(() => { loadPeople(); }, [loadPeople]);

  function startAddEmployee() {
    const firstDepartment = activeDepartments[0];
    if (!firstDepartment) {
      notify('Bạn cần tạo hoặc kích hoạt ít nhất một phòng ban trước.', 'error');
      return;
    }
    const draft = {
      id: null,
      name: '',
      username: '',
      email: '',
      phone: '',
      departmentId: firstDepartment.id,
      role: 'USER',
      active: true,
      password: '',
    };
    setSelectedEmployee(draft);
    setEmployeeDraft(draft);
  }

  function cancelEmployeeEdit() {
    if (selectedEmployee?.id) setEmployeeDraft(null);
    else {
      setEmployeeDraft(null);
      setSelectedEmployee(null);
    }
  }

  async function saveEmployee() {
    if (!employeeDraft?.name?.trim() || !employeeDraft?.username?.trim()) {
      notify('Vui lòng nhập họ tên và tên đăng nhập.', 'error');
      return;
    }
    if (!employeeDraft.departmentId) {
      notify('Vui lòng chọn phòng ban.', 'error');
      return;
    }
    if (!employeeDraft.id && (employeeDraft.password ?? '').length < 8) {
      notify('Mật khẩu ban đầu phải có ít nhất 8 ký tự.', 'error');
      return;
    }
    if (employeeDraft.password && employeeDraft.password.length < 8) {
      notify('Mật khẩu mới phải có ít nhất 8 ký tự.', 'error');
      return;
    }

    const payload = {
      name: employeeDraft.name.trim(),
      username: employeeDraft.username.trim(),
      email: employeeDraft.email?.trim() || null,
      phone: employeeDraft.phone?.trim() || null,
      departmentId: Number(employeeDraft.departmentId),
      role: employeeDraft.role,
    };
    if (!employeeDraft.id) payload.active = Boolean(employeeDraft.active);
    if (employeeDraft.password) payload.password = employeeDraft.password;

    setSaving(true);
    try {
      const saved = employeeDraft.id
        ? await updateEmployee(employeeDraft.id, payload)
        : await createEmployee(payload);
      setEmployees((items) => {
        const exists = items.some((item) => item.id === saved.id);
        return exists ? items.map((item) => item.id === saved.id ? saved : item) : [...items, saved];
      });
      setSelectedEmployee(saved);
      setEmployeeDraft(null);
      notify(employeeDraft.id ? 'Đã cập nhật nhân viên.' : 'Đã tạo tài khoản nhân viên.', 'success');
      // Refresh department counts after a new employee is added or moved.
      try {
        const departmentRows = await getDepartments();
        setDepartments(departmentRows);
      } catch (refreshError) {
        notify(`Đã lưu nhân viên nhưng chưa làm mới được số lượng phòng ban: ${refreshError.message}`, 'error');
      }
    } catch (error) {
      notify(error.message || 'Không lưu được thông tin nhân viên.', 'error');
    } finally {
      setSaving(false);
    }
  }

  async function changeEmployeeActive() {
    if (!selectedEmployee?.id || saving) return;
    const nextActive = !selectedEmployee.active;
    const message = nextActive
      ? `Kích hoạt lại tài khoản ${selectedEmployee.name}?`
      : `Ngừng hoạt động tài khoản ${selectedEmployee.name}? Lịch sử đăng ký và vé ăn vẫn được giữ.`;
    if (!window.confirm(message)) return;
    setSaving(true);
    try {
      const updated = await setEmployeeActive(selectedEmployee.id, nextActive);
      setSelectedEmployee((current) => current?.id === updated.id ? updated : current);
      setEmployees((items) => items.map((item) => item.id === updated.id ? updated : item));
      notify(updated.active ? 'Đã kích hoạt lại tài khoản.' : 'Đã ngừng hoạt động tài khoản.', 'success');
    } catch (error) {
      notify(error.message || 'Không thay đổi được trạng thái tài khoản.', 'error');
    } finally {
      setSaving(false);
    }
  }

  async function saveDepartment() {
    if (!departmentDraft?.name?.trim()) {
      notify('Vui lòng nhập tên phòng ban.', 'error');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: departmentDraft.name.trim(),
        description: departmentDraft.description?.trim() || null,
        active: departmentDraft.active ?? true,
      };
      const saved = departmentDraft.id
        ? await updateDepartment(departmentDraft.id, payload)
        : await createDepartment(payload);
      setDepartments((items) => {
        const exists = items.some((item) => item.id === saved.id);
        return exists ? items.map((item) => item.id === saved.id ? saved : item) : [...items, saved];
      });
      setDepartmentDraft(null);
      notify(departmentDraft.id ? 'Đã cập nhật phòng ban.' : 'Đã tạo phòng ban.', 'success');
    } catch (error) {
      notify(error.message || 'Không lưu được phòng ban.', 'error');
    } finally {
      setSaving(false);
    }
  }

  async function openEmployee(employee) {
    setSaving(true);
    try {
      const full = await getEmployee(employee.id);
      setSelectedEmployee(full);
      setEmployeeDraft(null);
    } catch (error) {
      notify(error.message || 'Không tải được thông tin nhân viên.', 'error');
    } finally {
      setSaving(false);
    }
  }

  return {
    departments, employees, loading, loadError, saving,
    selectedEmployee, setSelectedEmployee, employeeDraft, setEmployeeDraft, departmentDraft, setDepartmentDraft,
    employeeSearch, setEmployeeSearch, appliedEmployeeSearch, setAppliedEmployeeSearch,
    employeeDepartmentFilter, setEmployeeDepartmentFilter, employeeStatusFilter, setEmployeeStatusFilter, filteredEmployees,
    loadPeople, startAddEmployee, cancelEmployeeEdit, saveEmployee, changeEmployeeActive, saveDepartment, openEmployee,
  };
}
