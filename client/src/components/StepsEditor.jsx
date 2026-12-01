import { Field } from './Field.jsx';
import { ImageField } from './ImageField.jsx';

let nextKey = 0;

// Steps get a key that follows them when they move, so an upload that finishes
// later still reaches the right step.
export function createStep(step) {
  nextKey += 1;
  return { title: '', text: '', tip: '', image: undefined, uploading: false, ...step, key: nextKey };
}

// `onChange` receives an updater function: (steps) => newSteps.
export function StepsEditor({ steps, onChange }) {
  function update(key, changes) {
    onChange((current) =>
      current.map((step) => (step.key === key ? { ...step, ...changes } : step)),
    );
  }

  function move(index, offset) {
    onChange((current) => {
      const next = [...current];
      [next[index], next[index + offset]] = [next[index + offset], next[index]];
      return next;
    });
  }

  return (
    <>
      {steps.map((step, index) => (
        <fieldset key={step.key} className="panel">
          <legend>שלב {index + 1}</legend>
          <Field
            label="כותרת השלב"
            maxLength={100}
            required
            value={step.title}
            onChange={(event) => update(step.key, { title: event.target.value })}
          />
          <Field
            as="textarea"
            label="הסבר"
            rows={4}
            maxLength={1500}
            required
            value={step.text}
            onChange={(event) => update(step.key, { text: event.target.value })}
          />
          <Field
            as="textarea"
            label="טיפ (לא חובה)"
            rows={2}
            maxLength={500}
            value={step.tip}
            onChange={(event) => update(step.key, { tip: event.target.value })}
          />
          <ImageField
            image={step.image}
            uploading={step.uploading}
            onChange={(image) => update(step.key, { image })}
            onUploading={(uploading) => update(step.key, { uploading })}
          />
          <div className="form-actions">
            <button
              type="button"
              className="button button--quiet"
              disabled={index === 0}
              onClick={() => move(index, -1)}
            >
              הזזה למעלה
            </button>
            <button
              type="button"
              className="button button--quiet"
              disabled={index === steps.length - 1}
              onClick={() => move(index, 1)}
            >
              הזזה למטה
            </button>
            <button
              type="button"
              className="button button--danger"
              disabled={steps.length === 1}
              onClick={() => onChange((current) => current.filter(({ key }) => key !== step.key))}
            >
              הסרת השלב
            </button>
          </div>
        </fieldset>
      ))}
      <button
        type="button"
        className="button button--quiet add-step"
        onClick={() => {
          const step = createStep();
          onChange((current) => [...current, step]);
        }}
      >
        הוספת שלב
      </button>
    </>
  );
}
