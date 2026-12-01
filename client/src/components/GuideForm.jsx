import { useState } from 'react';
import { Link } from 'react-router';
import { useSubmit } from '../hooks/useSubmit.js';
import { Field } from './Field.jsx';
import { FormError } from './FormError.jsx';
import { ICON_LABELS } from './Icon.jsx';
import { createStep, StepsEditor } from './StepsEditor.jsx';

// Lists are edited as text, one item per line.
const toLines = (items) => items.join('\n');
const fromLines = (value) =>
  value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

function toFormValues(guide, categories) {
  if (!guide) {
    return {
      slug: '',
      category: categories[0]?.id ?? '',
      icon: 'book',
      title: '',
      summary: '',
      minutes: '5',
      keywords: '',
      needs: '',
      steps: [createStep()],
    };
  }
  return {
    ...guide,
    minutes: String(guide.minutes),
    keywords: toLines(guide.keywords),
    needs: toLines(guide.needs),
    steps: guide.steps.map(createStep),
  };
}

function toGuide(values) {
  return {
    ...values,
    minutes: Number(values.minutes),
    keywords: fromLines(values.keywords),
    needs: fromLines(values.needs),
    steps: values.steps.map(({ title, text, tip, image }) => ({
      title,
      text,
      tip: tip.trim() || undefined,
      image,
    })),
  };
}

export function GuideForm({ categories, guide, onSave }) {
  const [values, setValues] = useState(() => toFormValues(guide, categories));
  const { submit, pending, error } = useSubmit(onSave);

  const uploading = values.steps.some((step) => step.uploading);

  function setValue(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function bind(name) {
    return {
      name,
      value: values[name],
      onChange: (event) => setValue(name, event.target.value),
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    submit(toGuide(values));
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="panel">
        <Field label="כותרת" maxLength={100} required {...bind('title')} />
        <Field label="תיאור קצר" maxLength={200} required {...bind('summary')} />
        {!guide && (
          <Field
            label="כתובת הדף"
            hint="באנגלית, עם מקפים במקום רווחים. למשל: video-call. אי אפשר לשנות אחר כך."
            dir="ltr"
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            title="אותיות קטנות באנגלית, ספרות ומקפים"
            maxLength={60}
            required
            {...bind('slug')}
          />
        )}
        <div className="field-row">
          <Field as="select" label="נושא" {...bind('category')}>
            {categories.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </Field>
          <Field as="select" label="סמל" {...bind('icon')}>
            {Object.entries(ICON_LABELS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </Field>
          <Field label="משך בדקות" type="number" min={1} max={180} required {...bind('minutes')} />
        </div>
        <Field as="textarea" label="מה צריך להכין" hint="פריט אחד בכל שורה" rows={3} {...bind('needs')} />
        <Field
          as="textarea"
          label="מילות חיפוש"
          hint="מילה אחת בכל שורה, כולל כתיבים נוספים"
          rows={4}
          {...bind('keywords')}
        />
      </div>

      <h2>שלבי המדריך</h2>
      <StepsEditor
        steps={values.steps}
        onChange={(updateSteps) =>
          setValues((current) => ({ ...current, steps: updateSteps(current.steps) }))
        }
      />

      <FormError message={error} />
      <div className="form-actions">
        <button type="submit" className="button button--accent" disabled={pending || uploading}>
          {pending ? 'שומר...' : 'שמירת המדריך'}
        </button>
        <Link to="/admin" className="button button--quiet">
          ביטול
        </Link>
      </div>
    </form>
  );
}
