import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeftIcon, StarIcon, EyeIcon, UserIcon, ClockIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarSolid } from '@heroicons/react/24/solid';
import { API_BASE_URL } from '../config';

const SkillDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userRating, setUserRating] = useState(0);
  const [submittingRating, setSubmittingRating] = useState(false);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    
    // 获取技能详情
    fetch(`${API_BASE_URL}/api/skills/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('技能不存在');
        return res.json();
      })
      .then(data => {
        setSkill(data);
        setLoading(false);
        // 记录点击
        fetch(`${API_BASE_URL}/api/skills/${id}/click`, { method: 'POST' })
          .catch(err => console.error('点击计数失败:', err));
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleRate = (rating) => {
    if (submittingRating || !skill) return;
    
    setSubmittingRating(true);
    fetch(`${API_BASE_URL}/api/skills/${id}/rate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ rating }),
    })
      .then(res => {
        if (!res.ok) throw new Error('评分失败');
        return res.json();
      })
      .then(data => {
        // 更新本地技能数据
        setSkill({
          ...skill,
          rating_sum: data.rating_sum,
          rating_count: data.rating_count,
          rating_avg: data.rating_avg,
        });
        setUserRating(rating);
        setSubmittingRating(false);
      })
      .catch(err => {
        console.error('评分错误:', err);
        setSubmittingRating(false);
      });
  };

  const renderStars = (difficulty) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span
        key={i}
        className={`text-2xl ${i < difficulty ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
      >
        ★
      </span>
    ));
  };

  const renderRatingStars = (count = 5) => {
    return Array.from({ length: count }).map((_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => handleRate(i + 1)}
        disabled={submittingRating}
        className={`${i < userRating ? 'text-yellow-500' : 'text-gray-300'} hover:text-yellow-600 text-3xl transition-colors disabled:opacity-50`}
      >
        {i < userRating ? <StarSolid className="w-10 h-10" /> : <StarIcon className="w-10 h-10" />}
      </button>
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex justify-center items-center">
        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-red-600"></div>
        <p className="ml-4 text-gray-700 text-xl">加载技能详情...</p>
      </div>
    );
  }

  if (error || !skill) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md text-center">
          <h2 className="text-3xl font-bold text-red-600 mb-4">技能不存在</h2>
          <p className="text-gray-700 mb-8">抱歉，您请求的技能可能已被删除或不存在。</p>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-red-700 hover:to-orange-600"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* 返回按钮 */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-700 hover:text-red-600 mb-8 transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          返回搜索结果
        </button>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          {/* 技能头部 */}
          <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white p-8">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold mb-4">{skill.name}</h1>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center">
                    <UserIcon className="w-6 h-6 mr-2" />
                    <span className="text-xl">{skill.author}</span>
                  </div>
                  <div className="flex items-center">
                    <ClockIcon className="w-6 h-6 mr-2" />
                    <span>{new Date(skill.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
                <span className="text-2xl font-bold">ID: {skill.id}</span>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* 技能统计 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <EyeIcon className="w-10 h-10 text-red-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gray-800">{skill.click_count}</p>
                <p className="text-gray-600">点击次数</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <StarIcon className="w-10 h-10 text-yellow-500 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gray-800">{skill.rating_avg || 0}</p>
                <p className="text-gray-600">平均评分</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-gray-800 mb-3">{skill.rating_count}</div>
                <p className="text-gray-600">评分人数</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl text-center">
                <div className="flex justify-center mb-3">
                  {renderStars(skill.difficulty)}
                </div>
                <p className="text-gray-600">难度等级</p>
              </div>
            </div>

            {/* 技能描述 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">技能描述</h2>
              <div className="bg-gray-50 p-6 rounded-xl text-gray-700 leading-relaxed">
                {skill.description}
              </div>
            </div>

            {/* 操作要点 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">操作要点</h2>
              <div className="bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-xl border border-red-100">
                <ul className="space-y-3">
                  {skill.operation_points.split('；').map((point, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-1">
                        {idx + 1}
                      </span>
                      <span className="text-gray-800">{point.trim()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 评分区域 */}
            <div className="bg-gray-50 p-8 rounded-xl mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">为这个技能评分</h2>
              <div className="flex items-center justify-center mb-6">
                <div className="flex space-x-2">
                  {renderRatingStars()}
                </div>
              </div>
              <p className="text-center text-gray-600">
                选择1-5星，您的评分将影响该技能的排名
              </p>
              {submittingRating && (
                <p className="text-center text-red-600 mt-4">提交中...</p>
              )}
            </div>

            {/* 相关技能推荐 */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">您可能还感兴趣</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link
                  to={`/skills/${Math.max(1, (parseInt(id) - 1) % 10)}`}
                  className="bg-white border border-gray-300 hover:border-red-500 rounded-xl p-6 hover:shadow-lg transition-all"
                >
                  <h3 className="font-bold text-gray-800 mb-2">上一个技能</h3>
                  <p className="text-gray-600 text-sm">查看相邻技能</p>
                </Link>
                <Link
                  to="/"
                  className="bg-white border border-gray-300 hover:border-red-500 rounded-xl p-6 hover:shadow-lg transition-all"
                >
                  <h3 className="font-bold text-gray-800 mb-2">返回首页</h3>
                  <p className="text-gray-600 text-sm">探索更多技能</p>
                </Link>
                <Link
                  to={`/skills/${(parseInt(id) % 10) + 1}`}
                  className="bg-white border border-gray-300 hover:border-red-500 rounded-xl p-6 hover:shadow-lg transition-all"
                >
                  <h3 className="font-bold text-gray-800 mb-2">下一个技能</h3>
                  <p className="text-gray-600 text-sm">查看相邻技能</p>
                </Link>
              </div>
            </div>

            {/* 分享 */}
            <div className="text-center border-t pt-8">
              <p className="text-gray-600 mb-4">分享这个技能给其他养殖户</p>
              <div className="flex justify-center space-x-4">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">微信</button>
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg">QQ</button>
                <button className="bg-red-500 text-white px-6 py-2 rounded-lg">复制链接</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetailPage;