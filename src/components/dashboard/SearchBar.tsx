// components/SearchBar.tsx
'use client';
import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  query: string;
  onChange: (q: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ query, onChange }) => (
  <div className="w-full">
    <label htmlFor="search" className="sr-only">Search</label>
    <div className="relative text-gray-400 focus-within:text-gray-300">
      <div className="absolute inset-y-0 left-0 flex items-center pl-3">
        <Search className="h-5 w-5" />
      </div>
      <input
        id="search"
        className="block w-full pl-10 pr-3 py-2 border-transparent bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:bg-gray-600 sm:text-sm rounded-md"
        placeholder="Search passwords..."
        type="search"
        value={query}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  </div>
);

export default SearchBar;
