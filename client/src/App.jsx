import { Route, Routes } from 'react-router';
import { AdminRoute } from './components/AdminRoute.jsx';
import { Layout } from './components/Layout.jsx';
import { AdminGuideEditPage } from './pages/admin/AdminGuideEditPage.jsx';
import { AdminGuidesPage } from './pages/admin/AdminGuidesPage.jsx';
import { AdminUsersPage } from './pages/admin/AdminUsersPage.jsx';
import { AuthPage } from './pages/AuthPage.jsx';
import { GuidePage } from './pages/GuidePage.jsx';
import { GuidesPage } from './pages/GuidesPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="guides" element={<GuidesPage />} />
        <Route path="guides/:slug" element={<GuidePage />} />
        <Route path="login" element={<AuthPage key="login" mode="login" />} />
        <Route path="register" element={<AuthPage key="register" mode="register" />} />
        <Route path="admin" element={<AdminRoute />}>
          <Route index element={<AdminGuidesPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="guides/new" element={<AdminGuideEditPage />} />
          <Route path="guides/:slug" element={<AdminGuideEditPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
