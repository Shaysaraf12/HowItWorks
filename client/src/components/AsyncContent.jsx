// Shared loading and error states around content returned by useFetch.
export function AsyncContent({ result, children }) {
  if (result.loading) {
    return (
      <p className="notice" role="status">
        טוען...
      </p>
    );
  }

  if (result.error) {
    return (
      <div className="notice" role="alert">
        <p>{result.error.message}</p>
        <button type="button" className="button" onClick={result.retry}>
          ניסיון נוסף
        </button>
      </div>
    );
  }

  return children(result.data);
}
