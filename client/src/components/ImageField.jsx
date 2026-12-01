import { imageUrl, uploadImage } from '../api/images.js';
import { useSubmit } from '../hooks/useSubmit.js';
import { Field } from './Field.jsx';
import { FormError } from './FormError.jsx';

// `image` is { id, alt } or undefined. `onUploading` reports when an upload is running.
export function ImageField({ image, uploading, onChange, onUploading }) {
  const { submit, error } = useSubmit(async (file) => {
    onUploading(true);
    try {
      const { id } = await uploadImage(file);
      onChange({ id, alt: image?.alt ?? '' });
    } finally {
      onUploading(false);
    }
  });

  function handleFile(event) {
    const [file] = event.target.files;
    event.target.value = ''; // Lets the same file be chosen again.
    if (file) submit(file);
  }

  return (
    <div className="image-field">
      <Field
        label={image ? 'החלפת התמונה' : 'תמונה (לא חובה)'}
        hint="JPG, PNG או WebP, עד 8 מגה-בייט. ודאו שאין בתמונה פרטים אישיים."
        type="file"
        accept="image/jpeg,image/png,image/webp"
        disabled={uploading}
        onChange={handleFile}
      />
      {uploading && <p role="status">מעלה את התמונה...</p>}
      <FormError message={error} />
      {image && (
        <>
          <img className="step__image" src={imageUrl(image.id)} alt={image.alt} />
          <Field
            label="תיאור התמונה"
            hint="מה רואים בתמונה? התיאור מוקרא למי שמתקשה לראות."
            maxLength={200}
            required
            value={image.alt}
            onChange={(event) => onChange({ ...image, alt: event.target.value })}
          />
          <button
            type="button"
            className="button button--danger"
            disabled={uploading}
            onClick={() => onChange(undefined)}
          >
            הסרת התמונה
          </button>
        </>
      )}
    </div>
  );
}
