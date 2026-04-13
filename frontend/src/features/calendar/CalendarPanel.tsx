import { Calendar, type SlotInfo, type View } from 'react-big-calendar';
import { calendarLocalizer, calendarMessages } from '../../shared/lib/calendar';

type CalendarEvent = {
  title: string;
  start: Date;
  end: Date;
};

type Props = {
  view: View;
  onDateSelect: (date: Date) => void;
};

const events: CalendarEvent[] = [];

export function CalendarPanel({ view, onDateSelect }: Props) {
  const panelClassName =
    view === 'week' ? 'calendar-panel calendar-panel--week' : 'calendar-panel';

  return (
    <section className={panelClassName}>
      <Calendar
        localizer={calendarLocalizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        view={view}
        views={[view]}
        selectable
        onSelectSlot={(slotInfo: SlotInfo) => onDateSelect(slotInfo.start)}
        onSelectEvent={(event: CalendarEvent) => onDateSelect(event.start)}
        messages={calendarMessages}
        popup
        style={{ height: 560 }}
      />
    </section>
  );
}
