const TricksTips = () => {
  const tricks = [
    {
      icon: 'fas fa-lightbulb',
      iconBg: '#FFF9E6',
      iconColor: '#D4A955',
      title: 'Console Debugging Tricks',
      description: 'Master console.table(), console.time(), and other debugging methods to speed up your development workflow.',
      readTime: '3 min read'
    },
    {
      icon: 'fas fa-rocket',
      iconBg: '#E6F7FF',
      iconColor: '#5EADB8',
      title: 'VS Code Shortcuts',
      description: 'Essential keyboard shortcuts and extensions that will make you a VS Code power user.',
      readTime: '4 min read'
    },
    {
      icon: 'fas fa-code',
      iconBg: '#F0F8F0',
      iconColor: '#7FA070',
      title: 'Array Methods Cheat Sheet',
      description: 'Quick reference for map, filter, reduce, and other essential JavaScript array methods with examples.',
      readTime: '5 min read'
    },
    {
      icon: 'fas fa-magic',
      iconBg: '#FFF0ED',
      iconColor: '#E8734F',
      title: 'CSS Flexbox Tricks',
      description: 'Learn powerful Flexbox techniques to create responsive layouts with minimal code.',
      readTime: '4 min read'
    },
    {
      icon: 'fas fa-terminal',
      iconBg: '#EDF4FF',
      iconColor: '#6B8AB8',
      title: 'Git Commands You\'ll Use Daily',
      description: 'Master the most useful Git commands for everyday development workflows and team collaboration.',
      readTime: '6 min read'
    },
    {
      icon: 'fas fa-paint-brush',
      iconBg: '#F9F0FF',
      iconColor: '#9B5DE5',
      title: 'Chrome DevTools Pro Tips',
      description: 'Advanced DevTools features that will transform how you debug and optimize web applications.',
      readTime: '5 min read'
    }
  ];

  return (
    <section id="tricks">
      <div className="section-header">
        <h2 className="section-title">Tricks & Tips</h2>
        <p className="section-subtitle">
          Quick tips, shortcuts, and best practices to boost your productivity
          and coding skills.
        </p>
      </div>
      <div
        className="tricks-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        {tricks.map((trick, index) => (
          <div
            key={index}
            className="trick-card"
            style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-light)',
              borderRadius: '8px',
              padding: '24px',
              transition: 'all 0.2s ease'
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                background: trick.iconBg,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px'
              }}
            >
              <i
                className={trick.icon}
                style={{
                  fontSize: '24px',
                  color: trick.iconColor
                }}
              ></i>
            </div>
            <h3
              style={{
                fontSize: '20px',
                fontWeight: '600',
                color: 'var(--text-primary)',
                marginBottom: '12px'
              }}
            >
              {trick.title}
            </h3>
            <p
              style={{
                fontSize: '15px',
                color: 'var(--text-secondary)',
                lineHeight: '1.6',
                marginBottom: '16px'
              }}
            >
              {trick.description}
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-tertiary)',
                fontSize: '13px'
              }}
            >
              <i className="far fa-clock"></i>
              <span>{trick.readTime}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TricksTips;
