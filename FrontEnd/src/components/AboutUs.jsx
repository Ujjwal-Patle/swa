import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './AboutUs.css';
import { FaRecycle, FaUsers, FaMobileAlt, FaMapMarkerAlt, FaShieldAlt, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';


const teamMembers = [
  {
    name: 'Ujjwal Patle',
    role: 'Project Lead | Full Stack Developer',
    image: '/team/Ujjwal.png',
    linkedin: 'https://www.linkedin.com/in/ujjwal-patle/',
  },
  {
    name: 'Ashwin Kumar Goyal',
    role: 'Full Stack Developer',
    image: '/team/Ashwin.jpeg',
    linkedin: 'https://linkedin.com/in/ashwinkumargoyal-878905219',
  },
  {
    name: 'Isha Chaudhari',
    role: 'Full Stack Developer',
    image: '/team/isha.png',
    linkedin: 'https://www.linkedin.com/in/isha-chaudhari-bb1328237',
  },
  {
    name: 'Nisha Shelke',
    role: 'Full Stack Developer',
    image: '/team/Nisha.png',
    linkedin: 'https://www.linkedin.com/in/nisha-shelke-093676354',
  },
  {
    name: 'Anjali Pal',
    role: 'Full Stack Developer',
    image: '/team/Anjali.png',
    linkedin: 'https://www.linkedin.com/in/anjali-pal-131a71149',
  },
];

const AboutUs = () => {
  return (
    <div style={{ background: '#f5f9f6' }}>
      <Container className="py-5 text-center">
        <h1 className="display-5 fw-bold">
          Building a <span className="about-brand-color">Cleaner, Healthier India</span> Together
        </h1>
        <div className="mx-auto my-3" style={{ height: '4px', width: '150px', background: 'linear-gradient(to right, orange, #00a896)' }}></div>
      </Container>

      <Container className="mb-5">
        <Row className="align-items-center bg-white shadow rounded p-4">
          <Col md={8}>
            <h2 className="about-brand-color">About SwachhSeva</h2>
            <p>
              SwachhSeva is a community-driven digital platform created with a vision to make India cleaner, healthier, and more responsive to public sanitation needs. We believe that clean surroundings are a shared responsibility, and that technology can bridge the gap between citizens and civic authorities.
            </p>
          </Col>
          <Col md={4} className="text-center">
            <FaRecycle size={80} className="about-brand-color" />
          </Col>
        </Row>
      </Container>

      <Container className="mb-5">
        <Row className="g-4">
          <Col md={4}>
            <Card className="text-center h-100 shadow">
              <Card.Body>
                <FaMobileAlt size={50} className="about-brand-color mb-3" />
                <Card.Title>Real-time Reporting</Card.Title>
                <Card.Text>
                  Report sanitation issues instantly through our user-friendly platform.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center h-100 shadow">
              <Card.Body>
                <FaMapMarkerAlt size={50} className="about-brand-color mb-3" />
                <Card.Title>Geo-tagged Issues</Card.Title>
                <Card.Text>
                  Pinpoint exact locations of problems for faster resolution.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center h-100 shadow">
              <Card.Body>
                <FaShieldAlt size={50} className="about-brand-color mb-3" />
                <Card.Title>Accountability</Card.Title>
                <Card.Text>
                  Track every complaint from submission to resolution.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Container className="mb-5 p-4 rounded text-white" style={{ background: 'linear-gradient(to right, #028090, #2e7d32)' }}>
        <h2 className="text-center mb-3">Our Mission</h2>
        <p className="text-center">
          SwachhSeva empowers citizens to report sanitation issues in real-time, and ensures that each complaint is efficiently tracked, assigned, and resolved through a structured, role-based system. Whether it's an overflowing garbage bin, an open drain, or any unsanitary condition — our platform enables quick action and accountability.
        </p>
      </Container>

      <section className="team-section bg-light py-5">
  <div className="container text-center p-4 p-md-5 shadow rounded-4 bg-white">
    <h2 className="about-brand-color fw-bold mb-3">Our Team</h2>
    <p className="text-muted mb-5">
      Our team is passionate about leveraging modern web technologies, geolocation, and
      secure, role-based workflows to bring transparency, efficiency, and trust into the
      sanitation ecosystem.
    </p>

    <div className="row justify-content-center">
      {teamMembers.map((member, index) => (
        <div key={index} className="col-md-4 col-lg-3 mb-5">
          <div className="d-flex justify-content-center mb-3">
            <img
              src={member.image}
              alt={member.name}
              className="rounded-circle team-photo border-success shadow"
              style={{
                width: '140px',
                height: '140px',
                objectFit: 'cover',
                border: '4px solid #198754',
              }}
            />
          </div>
          <div className="position-relative d-inline-block name-hover">
            <h5 className="fw-bold about-brand-color">{member.name}</h5>
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-hover-icon"
            >
              <FaLinkedin className="text-primary" size={20} />
            </a>
          </div>
          <p className="text-muted">{member.role}</p>
        </div>
      ))}
    </div>
  </div>
</section>



      <footer className="bg-light text-center py-3">
        <small>&copy; 2025 SwachhSeva. All rights reserved.</small>
      </footer>
    </div>
  );
};

export default AboutUs;
