// components/CallToActionStrip.jsx
import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const CallToActionStrip = () => {
  const navigate = useNavigate();

  return (
    <section style={{ background: 'linear-gradient(90deg, #2e7d32, #2e7d32)', padding: '40px 0' }}>
      <Container className="text-center text-white">
        <h2 className="fw-bold mb-3">Be a Part of a Cleaner, Healthier Community</h2>
        <p className="mb-4">Join SwachhSeva today to report issues, volunteer, and make a difference in your city.</p>
        
        <Button
          variant="light"
          size="lg"
          className="me-3"
          onClick={() => navigate('/register')}
        >
          Register Now
        </Button>
        
        <Button
          variant="outline-light"
          size="lg"
          onClick={() => navigate('/login')}
        >
          Report a Complaint
        </Button>
      </Container>
    </section>
  );
};

export default CallToActionStrip;
