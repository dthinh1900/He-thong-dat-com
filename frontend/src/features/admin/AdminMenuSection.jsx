import ButtonBase from '@mui/material/ButtonBase';
import { useCallback, useEffect, useRef, useState } from 'react';
import ModalDialog from '../../components/ModalDialog';
import { AdminCard, AdminToolbar } from '../../components/AdminUi';
import RequestFeedback from '../../components/RequestFeedback';
import { useRequestData } from '../../hooks/useRequestData';
import { useToast } from '../../hooks/useToast';
import { getAdminMenuHistory, getMenuImage, uploadAdminMenu } from '../../services/adminService';
import { dateShift, todayKey } from '../../utils/mealDates';
import { dateLabel } from './adminFormatting';

function monday(date) {
  const weekday = new Date(date + 'T12:00:00Z').getUTCDay();
  return dateShift(date, -((weekday + 6) % 7));
}

export default function AdminMenuSection() {
  const { notify } = useToast();
  const thisWeek = monday(todayKey());
  const [week, setWeek] = useState(thisWeek);
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [zoom, setZoom] = useState(false);
  const [saving, setSaving] = useState(false);
  const uploadRef = useRef(null);
  const history = useRequestData(getAdminMenuHistory);
  const menu = history.data?.find(item => item.weekStartDate === week);
  const loadImage = useCallback(() => getMenuImage(menu.imageUrl), [menu]);
  const image = useRequestData(menu && !file ? loadImage : null);
  const preview = file ?? image.data?.blob;

  useEffect(() => {
    setZoom(false);
    if (!preview) {
      setImageUrl('');
      return undefined;
    }
    const url = URL.createObjectURL(preview);
    setImageUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [preview]);

  function selectWeek(value) {
    setWeek(value ? monday(value) : '');
    setFile(null);
    if (uploadRef.current) uploadRef.current.value = '';
  }

  function chooseFile(event) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    if (!['image/png', 'image/jpeg'].includes(selected.type) || selected.size === 0 || selected.size > 5 * 1024 * 1024) {
      event.target.value = '';
      notify('Chọn ảnh PNG hoặc JPEG có dung lượng từ 1 byte đến 5 MB.', 'error');
      return;
    }
    setFile(selected);
  }

  async function saveMenu() {
    if (!file || !week) return;
    setSaving(true);
    try {
      await uploadAdminMenu(file, week);
      history.reload();
      setFile(null);
      if (uploadRef.current) uploadRef.current.value = '';
      notify('Đã lưu ảnh thực đơn tuần ' + dateLabel(week) + '.', 'success');
    } catch (error) {
      notify(error.message || 'Không tải được ảnh thực đơn lên máy chủ.', 'error');
    } finally {
      setSaving(false);
    }
  }

  return <div className="admin-menu-workspace">
    <AdminCard component="section" className="admin-table-card">
      <h2>Thực đơn đã lưu</h2>
      <RequestFeedback request={history} loadingText="Đang tải thực đơn..." />
      {history.data?.length === 0 && <p className="admin-empty">Chưa có thực đơn đã lưu.</p>}
      {history.data?.length > 0 && <ul className="admin-menu-history">
        {history.data.map(item => <li key={item.id}>
          <button type="button" aria-pressed={item.weekStartDate === week} disabled={saving}
            onClick={() => selectWeek(item.weekStartDate)}>
            {dateLabel(item.weekStartDate)} – {dateLabel(item.weekEndDate)}
          </button>
        </li>)}
      </ul>}
    </AdminCard>
    <AdminCard component="section" className="admin-menu-card">
      <AdminToolbar className="admin-menu-week">
        <label className="admin-inline-field">Tuần bắt đầu
          <input type="date" value={week} disabled={saving} onChange={event => selectWeek(event.target.value)} />
        </label>
        <input ref={uploadRef} type="file" accept="image/png,image/jpeg" hidden onChange={chooseFile} />
        <div className="admin-menu-week__actions">
          {week !== thisWeek && <ButtonBase type="button" className="admin-button admin-button--light" disabled={saving}
            onClick={() => selectWeek(thisWeek)}>Tuần này</ButtonBase>}
          <ButtonBase type="button" className="admin-button admin-button--light" disabled={!week || saving}
            onClick={() => uploadRef.current?.click()}>Chọn ảnh</ButtonBase>
          <ButtonBase type="button" className="admin-button admin-button--primary" disabled={!file || !week || saving}
            onClick={saveMenu}>{saving ? 'Đang lưu...' : 'Lưu ảnh'}</ButtonBase>
        </div>
      </AdminToolbar>
      <RequestFeedback request={image} loadingText="Đang tải ảnh thực đơn..." />
      {preview && imageUrl ? <button className="preview-image-zoom" type="button" onClick={() => setZoom(true)}
        aria-label="Phóng to ảnh thực đơn"><img className="admin-menu-preview" src={imageUrl} alt="Ảnh thực đơn tuần" /></button>
        : !history.loading && !history.error && !image.loading && !image.error && <p className="admin-empty">
          {week ? 'Tuần đã chọn chưa có ảnh thực đơn. Bấm Chọn ảnh để tải lên.' : 'Chọn ngày trong tuần cần quản lý.'}
        </p>}
      {menu && <p className="admin-menu-meta">Cập nhật {menu.uploadedAt
        ? new Date(menu.uploadedAt).toLocaleString('vi-VN') : '—'}</p>}
    </AdminCard>
    {zoom && preview && imageUrl && <ModalDialog title="Ảnh thực đơn" onClose={() => setZoom(false)}>
      {() => <img className="preview-menu-image" src={imageUrl} alt="Thực đơn tuần" />}
    </ModalDialog>}
  </div>;
}
