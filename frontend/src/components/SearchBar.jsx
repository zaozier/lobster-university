import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ initialQuery = '', onSearch }) => {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedQuery = query.trim();
    if (trimmedQuery) {
      if (onSearch) {
        onSearch(trimmedQuery);
      } else {
        navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索龙虾养殖技能，例如：水质管理、饲料配比、疾病防治..."
          className="w-full px-6 py-4 text-lg rounded-full border-2 border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-300 outline-none transition-all shadow-lg"
        />
        <button
          type="submit"
          className="absolute right-2 bg-gradient-to-r from-red-600 to-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:from-red-700 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl active:scale-95"
        >
          搜索
        </button>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {['水质管理', '饲料配比', '疾病防治', '繁殖技术', '池塘建设'].map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setQuery(tag)}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full text-sm font-medium transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </form>
  );
};

export default SearchBar;