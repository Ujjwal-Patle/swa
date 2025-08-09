import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import OIP from '../assets/OIP.jpg';


const WhyCleanlinessMatters = () => {
  return (
    <section id="why-cleanliness" style={{ background: '#f4fff6', padding: '60px 0' }}>
      <Container>
        <Row className="align-items-center">
          {/* Image Section */}
          <Col md={6} className="mb-4 mb-md-0">
            <motion.img
              src={OIP}
              alt="Clean and Green City"
              className="img-fluid rounded shadow"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
          </Col>

          {/* Text Section */}
          <Col md={6}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="fw-bold text-success mb-3">Why Cleanliness Matters</h2>
              <p style={{ fontSize: '1.1rem', color: '#444', lineHeight: '1.6' }}>
                Clean surroundings are the foundation of a healthy and vibrant community.  
                Proper sanitation prevents the spread of diseases, boosts community pride,  
                and improves overall quality of life. SwachhSeva empowers citizens to actively  
                participate in keeping our cities clean by reporting issues in real-time,  
                tracking their resolution, and holding civic bodies accountable.
              </p>
              <blockquote className="fst-italic text-muted mt-3">
                "Cleanliness is not just about hygiene — it's about dignity, responsibility, and a shared vision for a better future."
              </blockquote>

              <Button
                style={{ backgroundColor: '#2e7d32', borderColor: '#2e7d32', color: '#fff' }}
                href="#sanitation-awareness"
                className="mt-4 px-4 py-2"
              >
                Learn How You Can Help
              </Button>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default WhyCleanlinessMatters;
