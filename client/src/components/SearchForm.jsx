import { Search } from 'lucide-react';

// Uncontrolled: pass a `key` to reset the field when the search changes elsewhere.
export function SearchForm({ defaultValue = '', onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch(new FormData(event.currentTarget).get('search').trim());
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search">מה תרצו ללמוד?</label>
      <div className="search__row">
        <input
          id="search"
          name="search"
          type="search"
          maxLength={100}
          defaultValue={defaultValue}
          placeholder="למשל: הדפסה"
          autoComplete="off"
        />
        <button type="submit" className="button button--accent">
          <Search aria-hidden="true" />
          חיפוש
        </button>
      </div>
    </form>
  );
}
