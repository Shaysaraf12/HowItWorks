import { CircleAlert } from 'lucide-react';

export function FormError({ message }) {
  if (!message) return null;

  return (
    <p className="form-error" role="alert">
      <CircleAlert aria-hidden="true" />
      {message}
    </p>
  );
}
