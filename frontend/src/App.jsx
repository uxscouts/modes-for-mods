import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { articles as initialArticles } from './data/articles';
import TopBar from './components/TopBar';
import Header from './components/Header';
import NewsFeed from './components/NewsFeed';
import ArticleDetail from './components/ArticleDetail';
import CreateArticle from './components/CreateArticle';
import ManageArticles from './components/ManageArticles';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // 1. Articles state (persisted in browser localStorage)
  const [allArticles, setAllArticles] = useState(() => {
    const saved = localStorage.getItem('chronicle_articles');
    return saved ? JSON.parse(saved) : initialArticles;
  });

  // 2. Logged-in user state (persisted in browser localStorage)
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('chronicle_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem('chronicle_articles', JSON.stringify(allArticles));
  }, [allArticles]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('chronicle_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('chronicle_user');
    }
  }, [currentUser]);

  // Article CRUD handlers
  const handleAddArticle = (newArticle) => {
    setAllArticles((prev) => [newArticle, ...prev]);
  };

  const handleUpdateArticle = (updatedArticle) => {
    setAllArticles((prev) =>
      prev.map((art) => (art.id === updatedArticle.id ? updatedArticle : art))
    );
  };

  const handleDeleteArticle = (idToDelete) => {
    setAllArticles((prev) => prev.filter((art) => art.id !== idToDelete));
  };

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <TopBar
          currentUser={currentUser}
          onLogin={(userObj) => setCurrentUser(userObj)}
          onLogout={() => setCurrentUser(null)}
        />
        <Header />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<NewsFeed articles={allArticles} />} />
            <Route path="/article/:id" element={<ArticleDetail articles={allArticles} />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />

            {/* Protected CMS Routes */}
              <Route
                path="/write"
                element={
                  currentUser ? (
                    <CreateArticle
                      onAddArticle={handleAddArticle}
                      currentUser={currentUser}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                }
              />

            <Route
              path="/manage"
              element={
                currentUser ? (
                  <ManageArticles
                    articles={allArticles}
                    onUpdateArticle={handleUpdateArticle}
                    onDeleteArticle={handleDeleteArticle}
                  />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
