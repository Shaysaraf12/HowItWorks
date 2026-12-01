import { NavLink } from 'react-router';

export function AdminNav() {
  return (
    <nav className="nav admin-nav" aria-label="תפריט ניהול">
      <NavLink to="/admin" end>
        מדריכים
      </NavLink>
      <NavLink to="/admin/users">משתמשים</NavLink>
    </nav>
  );
}
