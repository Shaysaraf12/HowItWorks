import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { fetchCategories, fetchGuides } from '../api/guides.js';
import { AsyncContent } from '../components/AsyncContent.jsx';
import { GuideList } from '../components/GuideList.jsx';
import { SearchForm } from '../components/SearchForm.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export function GuidesPage() {
  usePageTitle('כל המדריכים');

  // Filters live in the URL, so back, refresh and sharing all work.
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const search = params.get('search') ?? '';

  const categories = useFetch(fetchCategories);
  const guides = useFetch(
    useCallback((options) => fetchGuides({ category, search }, options), [category, search]),
  );

  function updateFilters(changes) {
    const next = { category, search, ...changes };
    setParams(Object.fromEntries(Object.entries(next).filter(([, value]) => value)));
  }

  return (
    <>
      <h1>כל המדריכים</h1>
      <SearchForm
        key={search}
        defaultValue={search}
        onSearch={(value) => updateFilters({ search: value })}
      />

      <AsyncContent result={categories}>
        {(items) => (
          <div className="filters" role="group" aria-label="סינון לפי נושא">
            {[{ id: '', name: 'הכול' }, ...items].map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className="filter"
                aria-pressed={category === id}
                onClick={() => updateFilters({ category: id })}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </AsyncContent>

      <AsyncContent result={guides}>
        {(items) =>
          items.length > 0 ? (
            <GuideList guides={items} />
          ) : (
            <div className="notice" role="status">
              <p>לא מצאנו מדריך מתאים. נסו מילה אחרת, או חזרו לרשימה המלאה.</p>
              <button type="button" className="button" onClick={() => setParams({})}>
                הצגת כל המדריכים
              </button>
            </div>
          )
        }
      </AsyncContent>
    </>
  );
}
