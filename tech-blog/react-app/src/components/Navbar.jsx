import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.pageYOffset;
      setIsScrolled(currentScroll > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <nav
      className="top-navbar"
      style={{
        boxShadow: isScrolled
          ? '0 4px 30px rgba(0, 0, 0, 0.5)'
          : '0 4px 20px rgba(0, 0, 0, 0.3)'
      }}
    >
      <div className="logo">
        <span className="logo-text">Tech Blog</span>
      </div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#technologies">Technologies</a></li>
        <li><a href="#tricks">Tricks & Tips</a></li>
        <li><a href="#blog">Blog</a></li>
        <li><a href="#about">About</a></li>
      </ul>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={handleSearch}
        />
        <i className="fas fa-search"></i>
      </div>
      <Link to="/admin" className="admin-btn">
        <i className="fas fa-user-shield"></i>
        <span>Admin</span>
      </Link>
    </nav>
  );
};

export default Navbar;
