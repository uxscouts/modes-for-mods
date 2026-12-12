import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import NewsFeed from './components/NewsFeed';
import ArticleDetail from './components/ArticleDetail';
import Footer from './components/Footer';
import Header from './components/Header';
import CreateArticle from './components/CreateArticle';
import './App.css';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <TopBar />
        <Header/>
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<NewsFeed />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
            <Route path="/write" element={<CreateArticle />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;


