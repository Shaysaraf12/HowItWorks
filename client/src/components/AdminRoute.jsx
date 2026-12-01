import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';

// Only hides the screens. The server checks permissions on every request.
export function AdminRoute() {
  const { user, loading, isAdmin } = useAuth();
  const { pathname } = useLocation();

  if (loading) {
    return (
      <p className="notice" role="status">
        טוען...
      </p>
    );
  }
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />;
  if (!isAdmin) return <p className="notice">הדף הזה מיועד למנהלי האתר בלבד.</p>;
  return <Outlet />;
}
