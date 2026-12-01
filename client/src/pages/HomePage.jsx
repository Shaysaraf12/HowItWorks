import { Link, useNavigate } from 'react-router';
import { fetchAllGuides, fetchCategories } from '../api/guides.js';
import { AsyncContent } from '../components/AsyncContent.jsx';
import { GuideList } from '../components/GuideList.jsx';
import { Icon } from '../components/Icon.jsx';
import { SearchForm } from '../components/SearchForm.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

const FEATURED_COUNT = 4;

function guideCountLabel(count) {
  return count === 1 ? 'מדריך אחד' : `${count} מדריכים`;
}

export function HomePage() {
  usePageTitle();
  const navigate = useNavigate();
  const categories = useFetch(fetchCategories);
  const guides = useFetch(fetchAllGuides);

  function handleSearch(search) {
    navigate(search ? `/guides?${new URLSearchParams({ search })}` : '/guides');
  }

  return (
    <>
      <section className="hero">
        <h1>הטכנולוגיה, צעד אחר צעד</h1>
        <p>מדריכים קצרים בעברית פשוטה: מייל, וואטסאפ, הדפסה ועוד. בקצב שלכם.</p>
        <SearchForm onSearch={handleSearch} />
      </section>

      <section>
        <h2>בחרו נושא</h2>
        <AsyncContent result={categories}>
          {(items) => (
            <ul className="category-list">
              {items.map((category) => (
                <li key={category.id}>
                  <Link to={`/guides?category=${category.id}`} className="category-card">
                    <Icon name={category.icon} />
                    <span className="category-card__title">{category.name}</span>
                    <span>{category.description}</span>
                    <span className="muted">{guideCountLabel(category.guideCount)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </AsyncContent>
      </section>

      <section>
        <h2>מתחילים כאן</h2>
        <AsyncContent result={guides}>
          {(items) => <GuideList guides={items.slice(0, FEATURED_COUNT)} />}
        </AsyncContent>
        <p>
          <Link to="/guides" className="button">
            לכל המדריכים
          </Link>
        </p>
      </section>
    </>
  );
}
