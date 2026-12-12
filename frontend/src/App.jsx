import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { articles as initialArticles } from './data/articles';
import TopBar from './components/TopBar';
import Header from './components/Header';
import NewsFeed from './components/NewsFeed';
import ArticleDetail from './components/ArticleDetail';
import CreateArticle from './components/CreateArticle';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ManageArticles from './components/ManageArticles';

function App() {
  // Load saved articles from browser localStorage if available, otherwise use the 100 defaults
  const [allArticles, setAllArticles] = useState(() => {
    const saved = localStorage.getItem('chronicle_articles');
    return saved ? JSON.parse(saved) : initialArticles;
  });

  // Automatically save to browser localStorage whenever allArticles updates
  useEffect(() => {
    localStorage.setItem('chronicle_articles', JSON.stringify(allArticles));
  }, [allArticles]);

  // Add a newly published article to the top of the list
  const handleAddArticle = (newArticle) => {
    setAllArticles((prevArticles) => [newArticle, ...prevArticles]);
  };


  // Inside App():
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
        <TopBar />
        <Header />
        <main className="flex-grow-1">
          <Routes>
            <Route
              path="/"
              element={<NewsFeed articles={allArticles} />}
            />
            <Route
              path="/article/:id"
              element={<ArticleDetail articles={allArticles} />}
            />
            <Route
              path="/write"
              element={<CreateArticle onAddArticle={handleAddArticle} />}
            />
            <Route
              path="/manage"
              element={
                <ManageArticles
                  articles={allArticles}
                  onUpdateArticle={handleUpdateArticle}
                  onDeleteArticle={handleDeleteArticle}
                />
              }
            />            
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
