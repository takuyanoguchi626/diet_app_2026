import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPanel } from '../features/calendar/CalendarPanel';

export function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <main>
      <h1>カレンダーページ</h1>
      <p>月カレンダーで日々の食事や体重を確認します。</p>
      <CalendarPanel view="month" onDateSelect={setSelectedDate} />
      <p>
        選択した日付:{' '}
        {selectedDate ? selectedDate.toLocaleDateString('ja-JP') : '未選択'}
      </p>
      <p>
        <Link to="/">トップページへ戻る</Link>
      </p>
    </main>
  );
}
