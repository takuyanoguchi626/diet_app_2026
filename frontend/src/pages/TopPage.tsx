import { useState } from 'react';
import { Link } from 'react-router-dom';
import { WeekCalendar } from '../features/calendar/WeekCalendar';

export function TopPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <main>
      <h1>トップページ</h1>
      <p>週カレンダーで日付を選択できます。</p>
      <WeekCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
      <p>
        選択した日付:{' '}
        {selectedDate ? selectedDate.toLocaleDateString('ja-JP') : '未選択'}
      </p>
      <nav>
        <ul>
          <li>
            <Link to="/calendar">カレンダーページへ</Link>
          </li>
          <li>
            <Link to="/graph">グラフページへ</Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
