import { Link, Navigate, useLocation } from 'react-router';
import { Field } from '../components/Field.jsx';
import { FormError } from '../components/FormError.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { useSubmit } from '../hooks/useSubmit.js';

// Shared by the login and registration routes.
export function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const title = isRegister ? 'הרשמה לאתר' : 'התחברות';
  usePageTitle(title);

  const { user, login, register } = useAuth();
  const { state } = useLocation();
  const { submit, pending, error } = useSubmit(isRegister ? register : login);

  if (user) return <Navigate to={state?.from ?? '/'} replace />;

  function handleSubmit(event) {
    event.preventDefault();
    submit(Object.fromEntries(new FormData(event.currentTarget)));
  }

  return (
    <div className="form-page">
      <h1>{title}</h1>
      <p>
        {isRegister
          ? 'ההרשמה חינם. היא שומרת אילו מדריכים כבר סיימתם.'
          : 'התחברו כדי לראות אילו מדריכים כבר סיימתם.'}
      </p>

      <form className="panel" onSubmit={handleSubmit}>
        {isRegister && <Field label="שם" name="name" autoComplete="name" maxLength={60} required />}
        <Field label="כתובת מייל" name="email" type="email" dir="ltr" autoComplete="email" required />
        <Field
          label="סיסמה"
          name="password"
          type="password"
          dir="ltr"
          hint={isRegister ? 'לפחות 8 תווים' : undefined}
          minLength={isRegister ? 8 : undefined}
          autoComplete={isRegister ? 'new-password' : 'current-password'}
          required
        />
        <FormError message={error} />
        <button type="submit" className="button" disabled={pending}>
          {pending ? 'רק רגע...' : isRegister ? 'הרשמה' : 'התחברות'}
        </button>
      </form>

      <p>
        {isRegister ? 'כבר נרשמתם? ' : 'עדיין לא נרשמתם? '}
        <Link to={isRegister ? '/login' : '/register'} state={state}>
          {isRegister ? 'להתחברות' : 'להרשמה'}
        </Link>
      </p>
    </div>
  );
}
