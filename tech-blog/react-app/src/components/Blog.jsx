const Blog = () => {
  const blogPosts = [
    {
      author: 'AR',
      authorName: 'AR Tech',
      date: 'Dec 11, 2024',
      title: 'The Future of Web Development: Trends to Watch in 2025',
      excerpt: 'Explore emerging technologies, frameworks, and methodologies that will shape the future of web development including WebAssembly, AI integration, and edge computing.',
      category: 'Web Development',
      readTime: '15 min read',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      authorGradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
    },
    {
      author: 'TB',
      authorName: 'Tech Blog',
      date: 'Dec 10, 2024',
      title: 'Building Scalable Applications with Microservices Architecture',
      excerpt: 'A comprehensive guide to designing and implementing microservices architecture, covering service communication, data management, and deployment strategies.',
      category: 'Architecture',
      readTime: '18 min read',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      authorGradient: 'linear-gradient(135deg, #ec4899, #f472b6)'
    },
    {
      author: 'AR',
      authorName: 'AR Tech',
      date: 'Dec 9, 2024',
      title: 'Mastering Asynchronous JavaScript: Promises, Async/Await, and Beyond',
      excerpt: 'Deep dive into JavaScript\'s asynchronous patterns, error handling, and performance optimization techniques for modern web applications.',
      category: 'JavaScript',
      readTime: '12 min read',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      authorGradient: 'linear-gradient(135deg, #10b981, #34d399)'
    }
  ];

  return (
    <section id="blog" style={{ background: 'var(--bg-secondary)', padding: '80px 0' }}>
      <div className="section-header">
        <h2 className="section-title">Latest from Our Blog</h2>
        <p className="section-subtitle">
          In-depth articles, tutorials, and insights from our team of developers
          and tech enthusiasts.
        </p>
      </div>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gap: '32px' }}>
        {blogPosts.map((post, index) => (
          <article
            key={index}
            style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-light)',
              borderRadius: '8px',
              padding: '32px',
              display: 'grid',
              gridTemplateColumns: '1fr 200px',
              gap: '32px',
              alignItems: 'center'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: post.authorGradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: '600',
                    fontSize: '12px'
                  }}
                >
                  {post.author}
                </div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                  {post.authorName} · {post.date}
                </span>
              </div>
              <h3
                style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: 'var(--text-primary)',
                  marginBottom: '12px'
                }}
              >
                {post.title}
              </h3>
              <p
                style={{
                  fontSize: '16px',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.6',
                  marginBottom: '16px'
                }}
              >
                {post.excerpt}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-secondary)',
                    fontSize: '13px',
                    borderRadius: '12px'
                  }}
                >
                  {post.category}
                </span>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '14px' }}>
                  <i className="far fa-clock"></i> {post.readTime}
                </span>
              </div>
            </div>
            <div
              style={{
                width: '200px',
                height: '140px',
                background: post.gradient,
                borderRadius: '8px'
              }}
            ></div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Blog;
