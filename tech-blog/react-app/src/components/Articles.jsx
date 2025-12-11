import { useState } from 'react';

const Articles = () => {
  const [bookmarks, setBookmarks] = useState({});

  const articles = [
    {
      author: 'AR Tech',
      date: 'Dec 10, 2024',
      title: 'Understanding JavaScript Operators: A Deep Dive',
      excerpt: 'Explore the complete guide to JavaScript operators, from arithmetic to logical, and learn how to use them effectively in your code.',
      tags: ['JavaScript', 'Programming'],
      readTime: '8 min read',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      author: 'Tech Blog',
      date: 'Dec 9, 2024',
      title: 'React Hooks: Building Modern Components',
      excerpt: 'Master React Hooks including useState, useEffect, and custom hooks. Learn best practices and common patterns for building scalable applications.',
      tags: ['React', 'Frontend'],
      readTime: '12 min read',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      author: 'AR Tech',
      date: 'Dec 8, 2024',
      title: 'Building REST APIs with Express.js',
      excerpt: 'A comprehensive guide to building production-ready REST APIs using Node.js and Express.js with authentication and best practices.',
      tags: ['Node.js', 'Backend'],
      readTime: '10 min read',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      author: 'Tech Blog',
      date: 'Dec 7, 2024',
      title: 'MongoDB Schema Design Patterns',
      excerpt: 'Learn essential MongoDB schema design patterns for building efficient and scalable NoSQL databases for modern applications.',
      tags: ['MongoDB', 'Database'],
      readTime: '9 min read',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      author: 'AR Tech',
      date: 'Dec 6, 2024',
      title: 'CSS Grid vs Flexbox: A Complete Comparison',
      excerpt: 'Understand the differences between CSS Grid and Flexbox, when to use each, and how to combine them for powerful layouts.',
      tags: ['CSS', 'Layout'],
      readTime: '7 min read',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    }
  ];

  const toggleBookmark = (index) => {
    setBookmarks(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <section id="articles" className="articles-section">
      <div className="articles-grid">
        {articles.map((article, index) => (
          <article key={index} className="article-card">
            <div className="article-content">
              <div className="article-author">
                <div className="author-info">
                  <span className="author-name">{article.author}</span>
                  <span className="article-date">{article.date}</span>
                </div>
              </div>
              <h2 className="article-title">{article.title}</h2>
              <p className="article-excerpt">{article.excerpt}</p>
              <div className="article-footer">
                <div className="article-tags">
                  {article.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="article-meta">
                  <span className="reading-time">
                    <i className="far fa-clock"></i> {article.readTime}
                  </span>
                  <button
                    className="bookmark-btn"
                    onClick={() => toggleBookmark(index)}
                  >
                    <i className={bookmarks[index] ? 'fas fa-bookmark' : 'far fa-bookmark'}></i>
                  </button>
                </div>
              </div>
            </div>
            <div className="article-image">
              <div style={{
                width: '100%',
                height: '200px',
                background: article.gradient,
                borderRadius: '4px'
              }}></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Articles;
