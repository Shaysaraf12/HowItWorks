import { Printer } from 'lucide-react';
import { useCallback } from 'react';
import { Link, useParams } from 'react-router';
import { fetchGuide } from '../api/guides.js';
import { AsyncContent } from '../components/AsyncContent.jsx';
import { FormError } from '../components/FormError.jsx';
import { GuideSteps } from '../components/GuideSteps.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { useSubmit } from '../hooks/useSubmit.js';
import { NotFoundPage } from './NotFoundPage.jsx';

export function GuidePage() {
  const { slug } = useParams();
  const { user, completeGuide } = useAuth();
  const result = useFetch(useCallback((options) => fetchGuide(slug, options), [slug]));
  const saveProgress = useSubmit(async () => {
    if (user) await completeGuide(slug);
  });
  usePageTitle(result.data?.title);

  if (result.error?.status === 404) return <NotFoundPage />;

  return (
    <AsyncContent result={result}>
      {(guide) => (
        <article className="guide">
          <Link to="/guides" className="no-print">
            חזרה לכל המדריכים
          </Link>
          <div className="guide__header">
            <div>
              <h1>{guide.title}</h1>
              <p>{guide.summary}</p>
            </div>
            <button
              type="button"
              className="button button--quiet no-print"
              onClick={() => window.print()}
            >
              <Printer aria-hidden="true" />
              הדפסת המדריך
            </button>
          </div>

          {guide.needs.length > 0 && (
            <section className="needs">
              <h2>מה צריך להכין?</h2>
              <ul>
                {guide.needs.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          <GuideSteps key={guide.slug} steps={guide.steps} onFinish={saveProgress.submit} />
          <FormError message={saveProgress.error && `ההתקדמות לא נשמרה. ${saveProgress.error}`} />
        </article>
      )}
    </AsyncContent>
  );
}
