import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ContentProvider } from '@/context/ContentContext';
import { HomePage } from '@/app/HomePage';
import { AdminDashboardPage } from '@/features/admin/AdminDashboardPage';

export function App() {
  return (
    <ContentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ContentProvider>
  );
}
