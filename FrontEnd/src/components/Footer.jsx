import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer style={{ background: '#1b5e20', color: '#fff', padding: '40px 0' }}>
      <Container>
        <Row>
          <Col md={4}>
            <h5>SwachhSeva</h5>
            <p>
              A public sanitation complaint system ensuring transparency,
              accountability, and cleaner cities for all.
            </p>
          </Col>
          <Col md={4}>
            <h5>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="/" style={{ color: '#fff' }}>Home</a></li>
              <li><a href="/about" style={{ color: '#fff' }}>About Us</a></li>
              <li><a href="/contact" style={{ color: '#fff' }}>Contact</a></li>
              <li><a href="/faq" style={{ color: '#fff' }}>FAQ</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Follow Us</h5>
            <div style={{ display: 'flex', gap: '10px' }}>
              <a href="#" style={{ color: '#fff' }}><FaFacebookF /></a>
              <a href="#" style={{ color: '#fff' }}><FaTwitter /></a>
              <a href="#" style={{ color: '#fff' }}><FaInstagram /></a>
              <a href="#" style={{ color: '#fff' }}><FaLinkedinIn /></a>
            </div>
          </Col>
        </Row>
        <hr style={{ borderColor: 'rgba(255,255,255,0.3)' }} />
        <p className="text-center mb-0">
          © {new Date().getFullYear()} SwachhSeva. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
