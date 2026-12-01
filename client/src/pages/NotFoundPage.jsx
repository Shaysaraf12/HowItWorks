import { Link } from 'react-router';
import { usePageTitle } from '../hooks/usePageTitle.js';

export function NotFoundPage() {
  usePageTitle('הדף לא נמצא');

  return (
    <div className="notice">
      <h1>הדף לא נמצא</h1>
      <p>ייתכן שהכתובת השתנתה. אפשר למצוא את כל המדריכים ברשימה המלאה.</p>
      <Link to="/guides" className="button">
        לכל המדריכים
      </Link>
    </div>
  );
}
