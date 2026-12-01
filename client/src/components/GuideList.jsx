import { Check } from 'lucide-react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';
import { Icon } from './Icon.jsx';

export function GuideList({ guides }) {
  const { user } = useAuth();

  return (
    <ul className="guide-list">
      {guides.map((guide) => (
        <li key={guide.slug}>
          <Link to={`/guides/${guide.slug}`} className="guide-card">
            <Icon name={guide.icon} />
            <span className="guide-card__body">
              <span className="guide-card__title">{guide.title}</span>
              <span>{guide.summary}</span>
              <span className="muted">
                {guide.stepCount === 1 ? 'שלב אחד' : `${guide.stepCount} שלבים`},{' '}
                {guide.minutes === 1 ? 'כדקה' : `כ-${guide.minutes} דקות`}
              </span>
              {user?.completedGuides.includes(guide.slug) && (
                <span className="completed">
                  <Check aria-hidden="true" />
                  סיימתם את המדריך
                </span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
