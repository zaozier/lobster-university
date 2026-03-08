import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="text-3xl font-bold mr-2">🦞</div>
            <Link to="/" className="text-3xl font-bold hover:text-yellow-200 transition-colors">
              龙虾大学
            </Link>
            <span className="ml-2 text-lg italic hidden md:inline">Lobster University</span>
          </div>
          <nav className="flex space-x-6">
            <Link to="/" className="font-semibold hover:text-yellow-200 transition-colors">
              首页
            </Link>
            <a href="#about" className="font-semibold hover:text-yellow-200 transition-colors">
              关于
            </a>
            <a href="#contact" className="font-semibold hover:text-yellow-200 transition-colors">
              联系
            </a>
          </nav>
        </div>
        <p className="text-center md:text-left mt-4 text-yellow-100">
          掌握龙虾养殖技能，提升养殖效益
        </p>
      </div>
    </header>
  );
};

export default Header;