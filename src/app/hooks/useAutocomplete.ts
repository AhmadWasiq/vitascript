import { useState, useEffect, useCallback } from 'react';

interface UseAutocompleteProps {
  initialValue?: string;
  debounceMs?: number;
  context?: string;
}

interface AutocompleteResult {
  loading: boolean;
  error: string | null;
  suggestion: string | null;
}

export function useAutocomplete({
  initialValue = '',
  debounceMs = 500,
  context = '',
}: UseAutocompleteProps = {}) {
  const [value, setValue] = useState(initialValue);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getSuggestion = useCallback(
    async (currentValue: string) => {
      if (!currentValue || currentValue.trim().length < 3) {
        setSuggestion(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/openai', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: currentValue,
            context,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to get suggestions');
        }

        const data = await response.json();
        setSuggestion(data.completion);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setSuggestion(null);
      } finally {
        setLoading(false);
      }
    },
    [context]
  );

  // Debounced effect to get suggestions
  useEffect(() => {
    const handler = setTimeout(() => {
      getSuggestion(value);
    }, debounceMs);

    return () => {
      clearTimeout(handler);
    };
  }, [value, getSuggestion, debounceMs]);

  const applyAutocomplete = useCallback(() => {
    if (suggestion) {
      setValue(suggestion);
      setSuggestion(null);
    }
  }, [suggestion]);

  const reset = useCallback(() => {
    setValue('');
    setSuggestion(null);
    setError(null);
  }, []);

  return {
    value,
    setValue,
    suggestion,
    loading,
    error,
    applyAutocomplete,
    reset,
  };
} 