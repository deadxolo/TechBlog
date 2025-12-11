const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#technologies">Technologies</a></li>
          <li><a href="#tricks">Tricks & Tips</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="/admin">Admin</a></li>
        </ul>
        <div className="footer-copyright">
          © 2024 Tech Blog. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
