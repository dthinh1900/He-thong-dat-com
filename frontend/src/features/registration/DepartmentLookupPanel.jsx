import Table from '@mui/material/Table';
import { useCallback, useState } from 'react';
import ModalDialog from '../../components/ModalDialog';
import RequestFeedback from '../../components/RequestFeedback';
import { useRequestData } from '../../hooks/useRequestData';
import { getDepartmentRoster } from '../../services/ticketService';
import { todayKey } from '../../utils/mealDates';

export default function DepartmentLookupPanel({ onClose }) {
  const [date, setDate] = useState(todayKey);
  const loadRoster = useCallback(() => getDepartmentRoster(date), [date]);
  const roster = useRequestData(date ? loadRoster : null);
  const data = roster.data;

  return <ModalDialog title={data ? `Tra cứu phòng · ${data.departmentName}` : 'Tra cứu phòng'} onClose={onClose}>
    {() => <div className="room-roster">
      <label className="room-roster__date">Ngày ăn
        <input type="date" value={date} onChange={event => setDate(event.target.value)} />
      </label>
      <RequestFeedback request={roster} loadingText="Đang tải danh sách thành viên..." />
      {data && <>
        <p><b>{data.registeredEmployees}/{data.rows.length}</b> thành viên đã đặt · <b>{data.totalTickets}</b> suất</p>
        <div className="registration-lookup-card__table-wrap" role="region" aria-label="Danh sách thành viên" tabIndex={0}>
          <Table className="registration-lookup-table">
            <thead><tr><th>Thành viên</th><th>Trạng thái</th><th>Số suất</th></tr></thead>
            <tbody>{data.rows.map(person => <tr key={person.userId}>
              <td>{person.name}</td>
              <td><span className={person.quantity > 0 ? 'room-roster__booked' : ''}>
                {person.quantity > 0 ? 'Đã đặt' : 'Chưa đặt'}
              </span></td>
              <td>{person.quantity}</td>
            </tr>)}</tbody>
          </Table>
        </div>
        {!data.rows.length && <p>Phòng chưa có thành viên đang hoạt động.</p>}
      </>}
    </div>}
  </ModalDialog>;
}
