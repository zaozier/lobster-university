import React from 'react';
import { Link } from 'react-router-dom';
import { StarIcon, EyeIcon, UserIcon } from '@heroicons/react/24/outline';

const SkillCard = ({ skill }) => {
  const renderStars = (difficulty) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span
        key={i}
        className={i < difficulty ? 'text-yellow-500 fill-current' : 'text-gray-300'}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{skill.name}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{skill.description}</p>
          </div>
          <div className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
            技能
          </div>
        </div>

        <div className="flex items-center mb-4">
          <div className="flex items-center mr-4">
            <UserIcon className="w-5 h-5 text-gray-500 mr-1" />
            <span className="text-gray-700">{skill.author}</span>
          </div>
          <div className="flex items-center">
            <EyeIcon className="w-5 h-5 text-gray-500 mr-1" />
            <span className="text-gray-700">{skill.click_count} 次点击</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-gray-700 font-medium">难度:</span>
            <div className="flex">
              {renderStars(skill.difficulty)}
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-medium">评分:</span>
            <div className="flex items-center">
              <StarIcon className="w-5 h-5 text-yellow-500 mr-1" />
              <span className="font-bold text-gray-800">
                {skill.rating_avg > 0 ? skill.rating_avg.toFixed(1) : '暂无评分'}
              </span>
              <span className="text-gray-500 text-sm ml-1">
                ({skill.rating_count} 人评分)
              </span>
            </div>
          </div>
          <div className="mt-2">
            <span className="text-gray-700 font-medium">综合得分:</span>
            <span className="ml-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              {(skill.score * 100).toFixed(1)}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <Link
            to={`/skills/${skill.id}`}
            className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-5 py-2 rounded-lg font-semibold hover:from-red-700 hover:to-orange-600 transition-all shadow hover:shadow-md"
          >
            查看详情
          </Link>
          <div className="text-gray-500 text-sm">
            创建于 {new Date(skill.created_at).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;