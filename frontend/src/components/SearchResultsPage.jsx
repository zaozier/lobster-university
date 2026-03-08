import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import SkillCard from './SkillCard';
import { MagnifyingGlassIcon, XCircleIcon } from '@heroicons/react/24/outline';
import { API_BASE_URL } from '../config';

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!query.trim()) {
      navigate('/');
      return;
    }

    setLoading(true);
    setError(null);
    
    fetch(`${API_BASE_URL}/api/search?q=${encodeURIComponent(query)}`)
      .then(res => {
        if (!res.ok) throw new Error('搜索失败');
        return res.json();
      })
      .then(data => {
        setResults(data.results);
        setTotal(data.count);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [query, navigate]);

  const handleSearch = (newQuery) => {
    navigate(`/search?q=${encodeURIComponent(newQuery)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <SearchBar initialQuery={query} onSearch={handleSearch} />
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            <MagnifyingGlassIcon className="w-8 h-8 mr-3 text-red-600" />
            搜索结果
            {query && (
              <span className="ml-3 text-red-600">"{query}"</span>
            )}
          </h1>
          <p className="text-gray-600 mt-2">
            共找到 <span className="font-bold text-red-600">{total}</span> 个相关技能
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-600"></div>
            <p className="ml-4 text-gray-700 text-lg">搜索中...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
            <XCircleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-red-700 mb-2">搜索出错</h3>
            <p className="text-gray-700 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              重试
            </button>
          </div>
        ) : total === 0 ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8 text-center">
            <p className="text-2xl text-yellow-800 mb-4">未找到相关技能</p>
            <p className="text-gray-700 mb-6">尝试其他关键词，或浏览热门搜索</p>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-red-700 hover:to-orange-600"
            >
              返回首页
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {results.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
            
            <div className="bg-white rounded-xl shadow p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">排序说明</h3>
              <p className="text-gray-700">
                结果按综合得分排序，计算公式：<code className="bg-gray-100 px-2 py-1 rounded">S = 0.4×C + 0.4×R + 0.2×A</code>，
                其中 C 为点击量归一化值，R 为评分归一化值，A 为难度归一化值。
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SearchResultsPage;