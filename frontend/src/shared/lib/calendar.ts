import { format, getDay, parse, startOfWeek } from 'date-fns';
import { ja } from 'date-fns/locale';
import { dateFnsLocalizer } from 'react-big-calendar';

const locales = {
  ja,
};

export const calendarLocalizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date: Date) => startOfWeek(date, { locale: ja }),
  getDay,
  locales,
});

export const calendarMessages = {
  today: '今日',
  previous: '前へ',
  next: '次へ',
  month: '月',
  week: '週',
  day: '日',
  agenda: '予定',
  date: '日付',
  time: '時間',
  event: 'イベント',
  noEventsInRange: '表示期間内にイベントはありません',
  showMore: (total: number) => `+${total} 件`,
};
