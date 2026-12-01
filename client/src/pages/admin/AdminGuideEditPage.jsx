import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router';
import { createGuide, fetchCategories, fetchGuide, updateGuide } from '../../api/guides.js';
import { AsyncContent } from '../../components/AsyncContent.jsx';
import { GuideForm } from '../../components/GuideForm.jsx';
import { useFetch } from '../../hooks/useFetch.js';
import { usePageTitle } from '../../hooks/usePageTitle.js';

// Without a slug in the URL this page creates a new guide.
export function AdminGuideEditPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const title = slug ? 'עריכת מדריך' : 'מדריך חדש';
  usePageTitle(title);

  const result = useFetch(
    useCallback(
      async (options) => {
        const [categories, guide] = await Promise.all([
          fetchCategories(options),
          slug ? fetchGuide(slug, options) : null,
        ]);
        return { categories, guide };
      },
      [slug],
    ),
  );

  async function handleSave(guide) {
    if (slug) await updateGuide(slug, guide);
    else await createGuide(guide);
    navigate('/admin');
  }

  return (
    <div className="guide">
      <h1>{title}</h1>
      <AsyncContent result={result}>
        {({ categories, guide }) => (
          <GuideForm categories={categories} guide={guide} onSave={handleSave} />
        )}
      </AsyncContent>
    </div>
  );
}
