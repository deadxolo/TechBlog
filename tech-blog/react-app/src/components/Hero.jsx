const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <h1 className="animate-fade-in">Stay curious.</h1>
        <p className="animate-fade-in-delay">
          Discover stories, thinking, and expertise from writers on web
          development, programming, and technology.
        </p>
        <div className="hero-buttons animate-fade-in-delay-2">
          <a href="#technologies" className="btn btn-primary">
            Start reading
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
