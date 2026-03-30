'use client';

import React, { useRef, KeyboardEvent } from 'react';
import { useAutocomplete } from '../hooks/useAutocomplete';

interface AutocompleteTextareaProps {
  context?: string;
  label: string;
  placeholder?: string;
  rows?: number;
  className?: string;
  onChange?: (value: string) => void;
}

export function AutocompleteTextarea({
  context = '',
  label,
  placeholder = 'Start typing...',
  rows = 4,
  className = '',
  onChange,
}: AutocompleteTextareaProps) {
  const {
    value,
    setValue,
    suggestion,
    loading,
    error,
    applyAutocomplete,
  } = useAutocomplete({ context });
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    onChange?.(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Accept suggestion with Tab key
    if (e.key === 'Tab' && suggestion) {
      e.preventDefault();
      applyAutocomplete();
      onChange?.(suggestion);
    }
  };

  // Split into entered text and suggestion parts
  const enteredText = value;
  const suggestionText = suggestion ? suggestion.slice(enteredText.length) : '';

  return (
    <div className="relative w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={rows}
            className={`w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
          />
          {suggestionText && (
            <div className="absolute inset-0 pointer-events-none p-3 text-gray-400 overflow-hidden">
              <span className="invisible">{enteredText}</span>
              {suggestionText}
            </div>
          )}
        </div>
        {loading && (
          <div className="absolute right-3 top-3">
            <div className="animate-spin h-4 w-4 border-2 border-blue-500 rounded-full border-t-transparent"></div>
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {suggestion && (
        <div className="mt-1 text-xs text-gray-500">
          Press Tab to complete
        </div>
      )}
    </div>
  );
} 