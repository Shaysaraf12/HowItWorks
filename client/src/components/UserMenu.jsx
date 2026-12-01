import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { useSubmit } from '../hooks/useSubmit.js';
import { FormError } from './FormError.jsx';

export function UserMenu() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const { submit, pending, error } = useSubmit(async () => {
    await logout();
    navigate('/');
  });

  if (loading) return null;

  if (!user) {
    return (
      <div className="nav user-menu">
        <NavLink to="/login">התחברות</NavLink>
        <NavLink to="/register">הרשמה</NavLink>
      </div>
    );
  }

  return (
    <div className="nav user-menu">
      <span>שלום, {user.name}</span>
      <button type="button" className="link-button" onClick={submit} disabled={pending}>
        התנתקות
      </button>
      <FormError message={error} />
    </div>
  );
}
