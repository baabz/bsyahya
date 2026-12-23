import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ContentProvider } from '@/context/ContentContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { HomePage } from '@/app/HomePage';
import { AdminDashboardPage } from '@/features/admin/AdminDashboardPage';
import { ComingSoonPage } from '@/features/coming-soon/ComingSoonPage';

const isComingSoonMode = import.meta.env.VITE_COMING_SOON_MODE !== 'false';

export function App() {
  return (
    <ThemeProvider>
      <ContentProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={isComingSoonMode ? <ComingSoonPage /> : <HomePage />} />
            <Route path="/preview" element={<HomePage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ContentProvider>
    </ThemeProvider>
  );
}
