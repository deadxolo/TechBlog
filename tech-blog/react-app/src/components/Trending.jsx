const Trending = () => {
  const trendingItems = [
    {
      number: '01',
      author: 'AR Tech',
      title: 'Understanding Modern JavaScript: A Complete Guide',
      date: 'Dec 10',
      readTime: '8 min read'
    },
    {
      number: '02',
      author: 'Tech Blog',
      title: 'React Hooks: Everything You Need to Know',
      date: 'Dec 9',
      readTime: '12 min read'
    },
    {
      number: '03',
      author: 'AR Tech',
      title: 'Building RESTful APIs with Node.js and Express',
      date: 'Dec 8',
      readTime: '10 min read'
    },
    {
      number: '04',
      author: 'Tech Blog',
      title: 'MongoDB Schema Design Patterns for Beginners',
      date: 'Dec 7',
      readTime: '9 min read'
    },
    {
      number: '05',
      author: 'AR Tech',
      title: 'CSS Grid vs Flexbox: When to Use Which?',
      date: 'Dec 6',
      readTime: '7 min read'
    },
    {
      number: '06',
      author: 'Tech Blog',
      title: 'TypeScript Best Practices for Large Applications',
      date: 'Dec 5',
      readTime: '11 min read'
    }
  ];

  return (
    <section className="trending-section-home">
      <div className="trending-header">
        <i className="fas fa-fire"></i>
        <h2>Trending on Tech Blog</h2>
      </div>
      <div className="trending-grid">
        {trendingItems.map((item, index) => (
          <div key={index} className="trending-item">
            <div className="trending-number">{item.number}</div>
            <div className="trending-content">
              <div className="trending-author">
                <span>{item.author}</span>
              </div>
              <h3 className="trending-title">{item.title}</h3>
              <div className="trending-meta">
                {item.date} · {item.readTime}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trending;
