import { addDays, format, isSameDay, startOfWeek } from 'date-fns';
import { ja } from 'date-fns/locale';

type Props = {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
};

export function WeekCalendar({ selectedDate, onDateSelect }: Props) {
  const weekStart = startOfWeek(new Date(), { locale: ja, weekStartsOn: 1 });
  const dates = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));

  return (
    <section className="week-calendar">
      {dates.map((date) => {
        const isSelected = selectedDate ? isSameDay(selectedDate, date) : false;
        const className = isSelected
          ? 'week-calendar__day week-calendar__day--selected'
          : 'week-calendar__day';

        return (
          <button
            key={date.toISOString()}
            type="button"
            className={className}
            onClick={() => onDateSelect(date)}
          >
            <span className="week-calendar__weekday">
              {format(date, 'EEE', { locale: ja })}
            </span>
            <span className="week-calendar__date">{format(date, 'M/d')}</span>
          </button>
        );
      })}
    </section>
  );
}
