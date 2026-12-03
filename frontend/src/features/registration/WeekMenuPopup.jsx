import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import { useEffect, useId, useState } from 'react';
import { getMenu, getMenuImage } from '../../services/menuService';

export function MenuPopup({ onClose, weekDate }) {
  const heading = useId();
  const [image, setImage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let url = '';
    (async () => {
      try {
        const menu = await getMenu(weekDate);
        if (!active || !menu?.imageUrl) return;
        const result = await getMenuImage(menu.imageUrl);
        if (!active) return;
        if (!result.blob?.type.startsWith('image/')) throw Error('Dữ liệu nhận được không phải ảnh thực đơn.');
        url = URL.createObjectURL(result.blob);
        setImage(url);
      } catch (exception) {
        if (active) setError(exception.message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; if (url) URL.revokeObjectURL(url); };
  }, [weekDate]);

  return <Dialog open maxWidth={false} className="weekly-menu-dialog" aria-labelledby={heading} onClose={onClose}
    slotProps={{ paper: { className: 'preview-modal' } }}>
      <header className="preview-modal__header">
        <strong id={heading}>Thực đơn tuần</strong>
        <IconButton aria-label="Đóng thực đơn" onClick={onClose}>×</IconButton>
      </header>
      <div className="preview-modal__body">
        {error && <p className="form-message form-message--error" role="alert">{error}</p>}
        {loading && <p role="status">Đang tải thực đơn...</p>}
        {image && <img src={image} alt="Ảnh thực đơn tuần" className="preview-menu-image" />}
        {!error && !loading && !image && <p>Tuần này chưa có ảnh thực đơn.</p>}
      </div>
      <footer><Button variant="contained" size="small" onClick={onClose}>Đóng</Button></footer>
  </Dialog>;
}
