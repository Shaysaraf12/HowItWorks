import { ArrowLeft, ArrowRight, Check, Lightbulb } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { imageUrl } from '../api/images.js';

// Shows one step at a time. All steps stay in the DOM so printing includes them.
export function GuideSteps({ steps, onFinish }) {
  const [current, setCurrent] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const headings = useRef([]);
  const doneHeading = useRef(null);
  const shouldMoveFocus = useRef(false);

  const finished = current === steps.length;

  // After moving between steps, take keyboard and screen reader users to the new one.
  useEffect(() => {
    if (!shouldMoveFocus.current) return;
    shouldMoveFocus.current = false;
    const target = finished ? doneHeading.current : headings.current[current];
    target?.focus();
  }, [current, finished]);

  function goTo(step) {
    shouldMoveFocus.current = true;
    setCurrent(step);
    if (step === steps.length) onFinish();
  }

  function toggleShowAll() {
    if (finished) setCurrent(0);
    setShowAll(!showAll);
  }

  return (
    <section aria-label="שלבי המדריך">
      <div className="steps__bar no-print">
        {!showAll && (
          <div className="progress">
            <p>{finished ? 'סיימתם את כל השלבים' : `שלב ${current + 1} מתוך ${steps.length}`}</p>
            <div className="progress__track" aria-hidden="true">
              {steps.map((step, index) => (
                <span key={index} className={index <= current ? 'is-done' : ''} />
              ))}
            </div>
          </div>
        )}
        <button type="button" className="button button--quiet" onClick={toggleShowAll}>
          {showAll ? 'הצגת שלב אחד בכל פעם' : 'הצגת כל השלבים יחד'}
        </button>
      </div>

      <ol className="steps">
        {steps.map((step, index) => (
          <li key={index} className={showAll || index === current ? 'step' : 'step step--hidden'}>
            <span className="step__number" aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h2 tabIndex={-1} ref={(node) => { headings.current[index] = node; }}>
                {step.title}
              </h2>
              <p>{step.text}</p>
              {step.image && (
                <img className="step__image" src={imageUrl(step.image.id)} alt={step.image.alt} />
              )}
              {step.tip && (
                <p className="tip">
                  <Lightbulb aria-hidden="true" />
                  <span>
                    <strong>כדאי לדעת: </strong>
                    {step.tip}
                  </span>
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      {!showAll && finished && (
        <div className="done no-print">
          <h2 tabIndex={-1} ref={doneHeading}>
            כל הכבוד, סיימתם!
          </h2>
          <p>אפשר לחזור על המדריך כמה פעמים שתרצו.</p>
          <Link to="/guides" className="button button--accent">
            למדריכים נוספים
          </Link>
        </div>
      )}

      {!showAll && (
        <div className="steps__nav no-print">
          {current > 0 && (
            <button type="button" className="button button--quiet" onClick={() => goTo(current - 1)}>
              <ArrowRight aria-hidden="true" />
              השלב הקודם
            </button>
          )}
          {!finished && (
            <button type="button" className="button steps__next" onClick={() => goTo(current + 1)}>
              {current === steps.length - 1 ? 'סיימתי' : 'השלב הבא'}
              {current === steps.length - 1 ? (
                <Check aria-hidden="true" />
              ) : (
                <ArrowLeft aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
