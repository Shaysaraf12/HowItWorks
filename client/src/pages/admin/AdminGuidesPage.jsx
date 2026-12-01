import { Link } from 'react-router';
import { deleteGuide, fetchAllGuides } from '../../api/guides.js';
import { AdminNav } from '../../components/AdminNav.jsx';
import { AsyncContent } from '../../components/AsyncContent.jsx';
import { FormError } from '../../components/FormError.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';
import { useSubmit } from '../../hooks/useSubmit.js';

export function AdminGuidesPage() {
  usePageTitle('ניהול מדריכים');
  const guides = useFetch(fetchAllGuides);
  const { submit, pending, error } = useSubmit(async (guide) => {
    if (!window.confirm(`למחוק את המדריך "${guide.title}"? אי אפשר לבטל את המחיקה.`)) return;
    await deleteGuide(guide.slug);
    guides.retry();
  });

  return (
    <>
      <AdminNav />
      <div className="guide__header">
        <h1>ניהול מדריכים</h1>
        <Link to="/admin/guides/new" className="button button--accent">
          הוספת מדריך
        </Link>
      </div>
      <FormError message={error} />

      <AsyncContent result={guides}>
        {(items) =>
          items.length === 0 ? (
            <p className="notice">אין עדיין מדריכים.</p>
          ) : (
            <ul className="admin-list">
              {items.map((guide) => (
                <li key={guide.slug} className="panel">
                  <div>
                    <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
                    <div className="muted">{guide.summary}</div>
                  </div>
                  <div className="admin-list__actions">
                    <Link
                      to={`/admin/guides/${guide.slug}`}
                      className="button button--quiet"
                      aria-label={`עריכת ${guide.title}`}
                    >
                      עריכה
                    </Link>
                    <button
                      type="button"
                      className="button button--danger"
                      aria-label={`מחיקת ${guide.title}`}
                      disabled={pending}
                      onClick={() => submit(guide)}
                    >
                      מחיקה
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )
        }
      </AsyncContent>
    </>
  );
}
