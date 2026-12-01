import { useState } from 'react';

// Runs an async form action with a pending flag and a user-facing error.
export function useSubmit(action) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function submit(...args) {
    setPending(true);
    setError('');
    try {
      await action(...args);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setPending(false);
    }
  }

  return { submit, pending, error };
}
