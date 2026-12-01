import { TEXT_SIZES, useTextSize } from '../hooks/useTextSize.js';

export function TextSizeControl() {
  const [size, setSize] = useTextSize();

  return (
    <div className="text-size" role="group" aria-label="גודל הטקסט">
      <span aria-hidden="true">גודל טקסט</span>
      {TEXT_SIZES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`text-size__button text-size__button--${id}`}
          aria-label={label}
          aria-pressed={size === id}
          onClick={() => setSize(id)}
        >
          א
        </button>
      ))}
    </div>
  );
}
