import React, { useEffect, useState } from 'react';
import SearchBar from './SearchBar';
import { Link } from 'react-router-dom';
import { TrendingUpIcon, StarIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import { API_BASE_URL } from '../config';

const HomePage = () => {
  const [popularSearches, setPopularSearches] = useState([]);

  useEffect(() => {
    // 获取热门搜索
    fetch(`${API_BASE_URL}/api/popular-searches`)
      .then(res => res.json())
      .then(data => setPopularSearches(data))
      .catch(err => console.error('获取热门搜索失败:', err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* 英雄区域 */}
      <section className="pt-12 pb-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
            掌握<span className="text-red-600">龙虾养殖</span>核心技能
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            龙虾大学提供最专业、最实用的龙虾养殖技能库，助您提升养殖技术，实现高效盈利。
          </p>
          
          <div className="mb-16">
            <SearchBar />
          </div>

          {/* 特色功能 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <TrendingUpIcon className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">技能排行榜</h3>
              <p className="text-gray-600">
                基于点击量、评分和难度的智能算法排序，帮您发现最受欢迎的技能。
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <StarIcon className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">详细评分</h3>
              <p className="text-gray-600">
                每位用户都可对技能进行评分，确保内容质量真实可靠。
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                <BookOpenIcon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">操作要点</h3>
              <p className="text-gray-600">
                每个技能都提供清晰的操作步骤和关键要点，方便实践应用。
              </p>
            </div>
          </div>

          {/* 热门搜索 */}
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">热门搜索</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {popularSearches.length > 0 ? (
                popularSearches.map((item, index) => (
                  <Link
                    key={index}
                    to={`/search?q=${encodeURIComponent(item.query)}`}
                    className="bg-white hover:bg-gray-50 border border-gray-300 px-5 py-3 rounded-full text-gray-800 font-medium shadow-sm hover:shadow transition-all"
                  >
                    {item.query} <span className="text-red-600 ml-1">({item.search_count})</span>
                  </Link>
                ))
              ) : (
                <p className="text-gray-500">暂无热门搜索数据</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-4">🦞 龙虾大学 &copy; {new Date().getFullYear()} - 专注龙虾养殖技术传播</p>
          <p className="text-gray-400">本平台内容仅供参考，实际养殖请结合当地条件</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;