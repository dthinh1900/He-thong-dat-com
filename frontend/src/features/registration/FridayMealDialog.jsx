import ButtonBase from '@mui/material/ButtonBase';
import ModalDialog from '../../components/ModalDialog';
import { dateShift, displayDate, displayMoney } from '../../utils/mealDates';

export default function FridayMealDialog({ day, cutoffTime, selectedType, onChoose, onClose }) {
  const { mealDate, normalPrice, specialPrice, lockReason } = day;
  const canChoose = day.typeEditable ?? day.editable;
  const options = [
    { type: 'NORMAL', label: 'Suất thường', price: normalPrice, className: 'button--cyan' },
    { type: 'SPECIAL', label: 'Suất đặc biệt', price: specialPrice, className: 'button--special' },
  ];

  return (
    <ModalDialog title={`Suất thứ Sáu · ${displayDate(mealDate)}`} onClose={onClose} dismissOnBackdrop>
      {() => <div className="friday-meal">
        {canChoose && cutoffTime && <p className="app-dialog__note">
          Chọn trước {cutoffTime.slice(0, 5)} thứ Năm, {displayDate(dateShift(mealDate, -1))}.
        </p>}
        <div className="friday-meal__options">
          {options.map(({ type, label, price, className }) => (
            <ButtonBase key={type} type="button"
              className={`button ${className}${selectedType === type ? ' is-selected' : ''}`}
              aria-pressed={selectedType === type} disabled={!canChoose || price == null}
              onClick={() => onChoose(type)}>
              <span>{selectedType === type && '✓ '}{label}</span>
              <strong>{price == null ? 'Chưa có giá' : displayMoney(price)}</strong>
            </ButtonBase>
          ))}
        </div>
        {selectedType && lockReason && !day.editable && <p className="app-dialog__note">{lockReason}</p>}
        {selectedType && day.editable && (
          <div className="friday-meal__actions">
            <ButtonBase type="button" className="preview-outlined" onClick={() => onChoose('NONE')}>Bỏ chọn ngày</ButtonBase>
          </div>
        )}
      </div>}
    </ModalDialog>
  );
}
