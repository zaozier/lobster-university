import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './components/HomePage';
import SearchResultsPage from './components/SearchResultsPage';
import SkillDetailPage from './components/SkillDetailPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/skills/:id" element={<SkillDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;