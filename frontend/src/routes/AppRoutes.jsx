import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/app';
import UserWorkspaceLayout from '../components/UserWorkspaceLayout';
import LoginPage from '../pages/LoginPage';
import RegistrationPage from '../pages/RegistrationPage';
import ProfilePage from '../pages/ProfilePage';
import AdminLayout from '../pages/AdminLayout';
import AdminSections from './adminSections';
import PurchasePage from '../features/tickets/PurchasePage';
import ExchangePage from '../features/tickets/ExchangePage';

function PrivateWorkspace() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  return user ? <UserWorkspaceLayout /> : <Navigate to={ROUTES.LOGIN} replace state={{ from: pathname }} />;
}

function AdminPageGuard() {
  const { user } = useAuth();
  if (!user) return <Navigate to={ROUTES.LOGIN} replace />;
  if (user.role !== 'ADMIN') return <Navigate to={ROUTES.REGISTRATION} replace />;
  return <AdminLayout />;
}

export default function AppRoutes() {
  const { user, loading } = useAuth();
  if (loading) return <div className="app-loading">Đang tải...</div>;

  return (
    <Routes>
      <Route path="/" element={<Navigate to={user ? ROUTES.REGISTRATION : ROUTES.LOGIN} replace />} />
      <Route path={ROUTES.LOGIN} element={user ? <Navigate to={ROUTES.REGISTRATION} replace /> : <LoginPage />} />
      <Route element={<PrivateWorkspace />}>
        <Route path={ROUTES.REGISTRATION} element={<RegistrationPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.PURCHASE} element={<PurchasePage />} />
        <Route path={ROUTES.EXCHANGE} element={<ExchangePage />} />
        <Route path={ROUTES.MENU} element={<Navigate to={`${ROUTES.REGISTRATION}?menu=1`} replace />} />
        <Route path={ROUTES.DEPARTMENT} element={<Navigate to={`${ROUTES.REGISTRATION}?tab=department`} replace />} />
      </Route>
      <Route path={ROUTES.ADMIN} element={<AdminPageGuard />}>
        <Route index element={<AdminSections />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
