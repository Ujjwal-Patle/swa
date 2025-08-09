import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => (
  <section className="hero-section">
    <div className="hero-overlay">
      <Container className="text-center hero-content">
        <h1 className="display-4 fw-bold text-white mb-3">
          SwachhSeva: Cleaner Cities, Happier Lives
        </h1>
        <p className="lead text-light mb-4">
          Report sanitation issues, track resolution, and join hands for a cleaner India.
        </p>
        <Link to="/register">
          <Button style={{ backgroundColor: '#2e7d32', borderColor: '#2e7d32' }} size="lg" className="fw-bold me-3">
            Get Started
          </Button>
        </Link>
        <Link to="/login">
          <Button style={{ color: '#2e7d32', borderColor: '#2e7d32', backgroundColor: 'transparent' }} size="lg">
            Login
          </Button>
        </Link>
      </Container>
    </div>
  </section>
);

export default HeroSection;
