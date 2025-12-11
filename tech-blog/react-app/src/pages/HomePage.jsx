import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Trending from '../components/Trending';
import Articles from '../components/Articles';
import Technologies from '../components/Technologies';
import TricksTips from '../components/TricksTips';
import Blog from '../components/Blog';
import Footer from '../components/Footer';

const HomePage = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        const href = target.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          const offsetTop = element.offsetTop - 100;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    };

    // Back to top button visibility
    const handleScroll = () => {
      setShowBackToTop(window.pageYOffset > 500);
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div>
      <Navbar />
      <main className="main-content">
        <Hero />
        <Trending />
        <Articles />
        <Technologies />
        <TricksTips />
        <Blog />
      </main>
      <Footer />

      {/* Back to Top Button */}
      <button
        className="back-to-top"
        onClick={scrollToTop}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '50px',
          height: '50px',
          background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
          border: 'none',
          borderRadius: '50%',
          color: 'white',
          fontSize: '1.2rem',
          cursor: 'pointer',
          opacity: showBackToTop ? '1' : '0',
          visibility: showBackToTop ? 'visible' : 'hidden',
          transition: 'all 0.3s ease',
          zIndex: 999,
          boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px) scale(1.1)';
          e.currentTarget.style.boxShadow = '0 6px 25px rgba(99, 102, 241, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(99, 102, 241, 0.4)';
        }}
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </div>
  );
};

export default HomePage;
