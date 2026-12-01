import { Link, NavLink } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { TextSizeControl } from './TextSizeControl.jsx';
import { UserMenu } from './UserMenu.jsx';

export function Header() {
  const { isAdmin } = useAuth();

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo">
          <img src="/favicon.svg" alt="" width="40" height="40" />
          איך זה עובד
        </Link>
        <nav className="nav" aria-label="תפריט ראשי">
          <NavLink to="/" end>
            דף הבית
          </NavLink>
          <NavLink to="/guides">כל המדריכים</NavLink>
          {isAdmin && <NavLink to="/admin">ניהול</NavLink>}
        </nav>
        <UserMenu />
        <TextSizeControl />
      </div>
    </header>
  );
}
