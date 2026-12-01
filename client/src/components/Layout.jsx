import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Header } from './Header.jsx';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        דילוג לתוכן
      </a>
      <Header />
      <main id="main" className="container" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">איך זה עובד: מדריכים פשוטים לטכנולוגיה, בקצב שלכם</div>
      </footer>
    </>
  );
}
