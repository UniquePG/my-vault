// components/SearchBar.tsx
'use client';

import { useApp } from '@/store/AppContext';
import { Search, X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useDebounce } from 'use-debounce';

export default function SearchBar() {
  const { setSearchQuery } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  
  const [debouncedCallback] = useDebounce(
    (value: string) => {
      setSearchQuery(value.trim());
    },
    300
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setSearchTerm(value);
      debouncedCallback(value);
    },
    [debouncedCallback]
  );

  const handleClear = useCallback(() => {
    setSearchTerm('');
    setSearchQuery('');
  }, [setSearchQuery]);
  return (
    <div className="relative group">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
        <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
      </div>
      <input
        type="text"
        placeholder="Search vault items..."
        value={searchTerm}
        onChange={handleChange}
        className="block w-full rounded-xl border-0 bg-gray-700/30 py-3 pl-12 pr-10 text-white placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 transition-all duration-200 hover:bg-gray-700/40 focus:bg-gray-700/50"
      />
      {searchTerm && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-300"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
