 import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
 
 const API_BASE =
   (import.meta.env && import.meta.env.VITE_APP_API_URL) ||
   (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_URL) ||
   'http://localhost:5000/api';
 const DASHBOARD_BASE =
   (import.meta.env && import.meta.env.VITE_APP_DASHBOARD_URL) ||
   (typeof process !== 'undefined' && process.env && process.env.REACT_APP_DASHBOARD_URL) ||
   'http://localhost:5173';

// Header Component
 const Header = () => {
  const handleLogin = () => {
    window.location.href = `${DASHBOARD_BASE}/login`;
  };

  const handleSignup = () => {
    window.location.href = `${DASHBOARD_BASE}/register`;
  };

  return (
    <header className="header-custom">
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center">
          <div className="logo">BlogVerse</div>
          <div className="d-flex gap-3">
            <button className="btn btn-login" onClick={handleLogin}>
              Login
            </button>
            <button className="btn btn-signup" onClick={handleSignup}>
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Hero Section Component
 const HeroSection = () => {
  const handleGetStarted = () => {
    window.location.href = `${DASHBOARD_BASE}/register`;
  };

  return (
    <div className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-md-6">
            <div className="content text-white text-center">
              <h1 className="display-4 mb-4">BlogVerse</h1>
              <p className="lead mb-5">
                <strong>
                  Create, manage, and publish your blog posts effortlessly with our intuitive content
                  management system designed for writers. Whether you're a professional blogger, journalist, or
                  content creator, our platform provides all the tools you need to tell your story, engage your
                  audience, and grow your online presence with ease.
                </strong>
              </p>
              <div className="d-flex gap-3 justify-content-center">
                <button className="btn-getstarted" onClick={handleGetStarted}>
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Features Section Component
const FeaturesSection = () => {
  const features = [
    {
      icon: '✍️',
      title: 'Easy Editor',
      description: 'Intuitive rich text editor with formatting options to create beautiful blog posts.',
    },
    {
      icon: '📅',
      title: 'Schedule Posts',
      description: 'Schedule your posts to publish at the perfect time for maximum engagement.',
    },
    {
      icon: '🔍',
      title: 'SEO Optimized',
      description: 'Built-in SEO tools to help your posts rank higher on search engines.',
    },
  ];

  return (
    <section className="features-section py-5">
      <div className="container">
        <h2 className="features-title text-white text-center mb-5">Key Features</h2>
        <div className="row g-4">
          {features.map((feature, index) => (
            <div key={index} className="col-md-4">
              <div className="feature-card">
                <div className="feature-icon fs-1 mb-3">{feature.icon}</div>
                <h3 className="text-white mb-3">{feature.title}</h3>
                <p className="text-white-50">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

 const TrendingSection = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE}/home/trending`);
        if (!res.ok) throw new Error('Failed to load blogs');
        const data = await res.json();
        const items = (data?.trendingBlogs || []).slice(0, 6);
        setBlogs(items);
      } catch (e) {
        setError('Unable to load trending blogs right now.');
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const prev = () => {
    setIndex((i) => (blogs.length ? (i - 1 + blogs.length) % blogs.length : 0));
  };
  const next = () => {
    setIndex((i) => (blogs.length ? (i + 1) % blogs.length : 0));
  };

  return (
    <section className="blogs-section py-5">
      <div className="container">
        <h2 className="blogs-title text-white text-center mb-4">Trending Blogs</h2>
        {loading ? (
          <p className="text-center text-white-50">Loading...</p>
        ) : error ? (
          <p className="text-center text-danger">{error}</p>
        ) : blogs.length === 0 ? (
          <p className="text-center text-white-50">No trending blogs available.</p>
        ) : (
          <div className="position-relative" style={{ maxWidth: 800, margin: '0 auto' }}>
            <div className="blog-card text-center p-4">
              <div className="user-avatar text-center mb-3">📝</div>
              <h3 className="text-white mb-2">{blogs[index]?.author?.name || 'Unknown Author'}</h3>
              <div className="user-info text-white-50 mb-3">
                <strong>Views:</strong> {blogs[index]?.views ?? 0}
              </div>
              <h5 className="blog-title text-white mb-2">{blogs[index]?.title}</h5>
            </div>
            <button
              className="btn btn-light"
              onClick={prev}
              style={{ position: 'absolute', top: '50%', left: -20, transform: 'translateY(-50%)' }}
            >
              ‹
            </button>
            <button
              className="btn btn-light"
              onClick={next}
              style={{ position: 'absolute', top: '50%', right: -20, transform: 'translateY(-50%)' }}
            >
              ›
            </button>
            <div className="d-flex justify-content-center mt-3">
              {blogs.map((_, i) => (
                <span
                  key={i}
                  onClick={() => setIndex(i)}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    margin: '0 4px',
                    display: 'inline-block',
                    background: i === index ? '#fff' : '#888',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// Testimonials Component
const TestimonialsSection = () => {
  const testimonials = [
    {
      stars: '★★★★★',
      text: '"This blog CMS has transformed how I manage my content. It\'s so intuitive and powerful!"',
      author: '- Emma Wilson, UK',
    },
    {
      stars: '★★★★★',
      text: '"The best investment for my blogging career. Support team is amazing and responsive."',
      author: '- Alex Kumar, India',
    },
    {
      stars: '★★★★★',
      text: '"Finally, a CMS that understands what bloggers need. Highly recommended for everyone!"',
      author: '- Lisa Zhang, Canada',
    },
  ];

  return (
    <section className="testimonials-section py-5">
      <div className="container">
        <h2 className="testimonials-title text-white text-center mb-5">What Users Say</h2>
        <div className="row g-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="col-md-4">
              <div className="testimonial-card">
                <div className="stars text-warning mb-3">{testimonial.stars}</div>
                <p className="testimonial-text text-white-50 mb-3">{testimonial.text}</p>
                <p className="testimonial-author text-white">{testimonial.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Newsletter Component
const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing! Check your email for confirmation.');
    setEmail('');
  };

  return (
    <section className="newsletter-section py-5 text-center">
      <div className="container">
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 className="newsletter-title text-white mb-3">Stay Updated</h2>
          <p className="newsletter-description text-white-50 mb-4">
            Subscribe to our newsletter and get the latest tips and updates directly to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="d-flex gap-2">
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-newsletter">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const footerSections = [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Security', href: '#security' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Blog', href: '#blog' },
        { label: 'Careers', href: '#careers' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '#help' },
        { label: 'Contact Us', href: '#contact' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#privacy' },
        { label: 'Terms of Service', href: '#terms' },
        { label: 'Cookie Policy', href: '#cookies' },
      ],
    },
  ];

  return (
    <footer className="footer-custom py-5">
      <div className="container">
        <div className="row g-4 mb-4">
          {footerSections.map((section, index) => (
            <div key={index} className="col-md-3">
              <h5 className="text-white mb-3">{section.title}</h5>
              <ul className="list-unstyled">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex} className="mb-2">
                    <a href={link.href} className="text-white-50 text-decoration-none">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <hr className="border-white-50" />
        <div className="text-center">
          <p className="text-white-50 mb-3">&copy; 2026 BlogVerse. All rights reserved.</p>
          <div className="d-flex gap-3 justify-content-center">
            <a href="#twitter" className="social-link">
              𝕏
            </a>
            <a href="#facebook" className="social-link">
              f
            </a>
            <a href="#instagram" className="social-link">
              📷
            </a>
            <a href="#linkedin" className="social-link">
              in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export default function App() {
  return (
    <div className="app">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <TrendingSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
