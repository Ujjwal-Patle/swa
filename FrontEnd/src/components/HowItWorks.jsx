import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaMapMarkerAlt, FaClipboardList, FaCheckCircle } from "react-icons/fa";
import "./HowItWorks.css";

const HowItWorks = () => {
  return (
    <section className="how-it-works-section">
      <Container>
        <h2 className="how-it-works-title howitworks-brand-color">How It Works</h2>
        <Row className="g-4">
          <Col md={4}>
            <div className="how-it-works-step">
              <FaMapMarkerAlt className="how-it-works-icon" />
              <h5>Report an Issue</h5>
              <p>Pinpoint the problem on the map and submit details instantly.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="how-it-works-step">
              <FaClipboardList className="how-it-works-icon" />
              <h5>Track Progress</h5>
              <p>Monitor the status of your complaint in real time.</p>
            </div>
          </Col>
          <Col md={4}>
            <div className="how-it-works-step">
              <FaCheckCircle className="how-it-works-icon" />
              <h5>Get it Resolved</h5>
              <p>Receive updates when your issue is resolved.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HowItWorks;
