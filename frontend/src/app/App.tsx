import { Navigate, Route, Routes } from 'react-router-dom';
import { TopPage } from '../pages/TopPage';
import { CalendarPage } from '../pages/CalendarPage';
import { GraphPage } from '../pages/GraphPage';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<TopPage />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/graph" element={<GraphPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
