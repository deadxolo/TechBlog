const Technologies = () => {
  const technologies = [
    {
      icon: 'fab fa-js',
      iconColor: '#F7DF1E',
      name: 'JavaScript',
      description: 'Master modern JavaScript from fundamentals to advanced concepts including ES6+, async/await, and more.',
      link: '/javascript'
    },
    {
      icon: 'fab fa-react',
      iconColor: '#61DAFB',
      name: 'React',
      description: 'Build powerful user interfaces with React. Learn hooks, state management, and modern patterns.',
      link: '/reactjs'
    },
    {
      icon: 'fab fa-node-js',
      iconColor: '#68A063',
      name: 'Node.js',
      description: 'Create scalable server-side applications with Node.js and learn backend development best practices.',
      link: '/nodejs'
    },
    {
      icon: 'fas fa-database',
      iconColor: '#4DB33D',
      name: 'MongoDB',
      description: 'Master NoSQL databases with MongoDB. Learn schema design, queries, and aggregation pipelines.',
      link: '/mongodb'
    },
    {
      icon: 'fab fa-html5',
      iconColor: '#E34C26',
      name: 'HTML5',
      description: 'Learn semantic HTML5, accessibility best practices, and modern web standards.',
      link: '/html'
    },
    {
      icon: 'fab fa-css3-alt',
      iconColor: '#264DE4',
      name: 'CSS3',
      description: 'Master modern CSS including Grid, Flexbox, animations, and responsive design techniques.',
      link: '/css'
    }
  ];

  return (
    <section id="technologies">
      <div className="section-header">
        <h2 className="section-title">Technologies We Cover</h2>
        <p className="section-subtitle">
          Deep dive into the most popular web development technologies with
          comprehensive tutorials and guides.
        </p>
      </div>
      <div className="tech-grid">
        {technologies.map((tech, index) => (
          <div key={index} className="tech-card">
            <div className="tech-icon">
              <i className={tech.icon} style={{ color: tech.iconColor }}></i>
            </div>
            <h3 className="tech-name">{tech.name}</h3>
            <p className="tech-description">{tech.description}</p>
            <a href={tech.link} className="tech-link">
              Learn {tech.name} <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
