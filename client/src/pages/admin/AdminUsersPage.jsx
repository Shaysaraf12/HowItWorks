import { fetchUsers } from '../../api/users.js';
import { AdminNav } from '../../components/AdminNav.jsx';
import { AsyncContent } from '../../components/AsyncContent.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';

const dateFormat = new Intl.DateTimeFormat('he-IL', { dateStyle: 'medium' });
const ROLE_LABELS = { user: 'משתמש', admin: 'מנהל' };

export function AdminUsersPage() {
  usePageTitle('משתמשים');
  const users = useFetch(fetchUsers);

  return (
    <>
      <AdminNav />
      <h1>משתמשים</h1>
      <AsyncContent result={users}>
        {(items) => (
          <>
            <p>סך הכול נרשמו: {items.length}</p>
            {/* Focusable so keyboard users can scroll a wide table. */}
            <div className="table-scroll" tabIndex={0} role="region" aria-label="רשימת המשתמשים">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">שם</th>
                    <th scope="col">מייל</th>
                    <th scope="col">תאריך הרשמה</th>
                    <th scope="col">תפקיד</th>
                    <th scope="col">מדריכים שהושלמו</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((user) => (
                    <tr key={user.email}>
                      <th scope="row">{user.name}</th>
                      <td>
                        <bdi>{user.email}</bdi>
                      </td>
                      <td>{dateFormat.format(new Date(user.createdAt))}</td>
                      <td>{ROLE_LABELS[user.role]}</td>
                      <td>{user.completedCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </AsyncContent>
    </>
  );
}
