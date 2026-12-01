import { useId } from 'react';

// A labelled form control: <Field label="שם" /> or <Field as="textarea" ... />.
export function Field({ as: Control = 'input', label, hint, ...props }) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p id={hintId} className="muted">
          {hint}
        </p>
      )}
      <Control id={id} aria-describedby={hint ? hintId : undefined} {...props} />
    </div>
  );
}
