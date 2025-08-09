import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './SanitationsTips.css';
import { FaRecycle, FaTint, FaTree, FaTrashAlt } from 'react-icons/fa';

const SanitationTips = () => {
  const tips = [
    {
      icon: <FaRecycle size={40} className="sanitation-brand-color" />,
      title: "Segregate Waste",
      description: "Separate dry and wet waste as per municipal guidelines to ensure proper recycling."
    },
    {
      icon: <FaTint size={40} className="sanitation-brand-color" />,
      title: "Avoid Water Stagnation",
      description: "Prevent water from collecting in open areas to reduce mosquito breeding."
    },
    {
      icon: <FaTree size={40} className="sanitation-brand-color" />,
      title: "Plant More Trees",
      description: "Help keep your surroundings clean and improve air quality by planting greenery."
    },
    {
      icon: <FaTrashAlt size={40} className="sanitation-brand-color" />,
      title: "Use Public Dustbins",
      description: "Dispose of waste responsibly in designated dustbins provided by local authorities."
    }
  ];

  return (
    <section id="sanitation-awareness" className="py-5" style={{ background: '#f4fff6' }}>
      <Container>
        <h2 className="text-center fw-bold mb-4 sanitation-brand-color">Sanitation Awareness</h2>
        <p className="text-center mb-5" style={{ maxWidth: '700px', margin: 'auto' }}>
          Follow these local government sanitation guidelines to keep your community clean, healthy, and safe.
        </p>
        <Row>
          {tips.map((tip, index) => (
            <Col key={index} md={6} lg={3} className="mb-4">
              <Card className="h-100 text-center shadow-sm border-0">
                <Card.Body>
                  <div className="mb-3">{tip.icon}</div>
                  <Card.Title className="fw-bold">{tip.title}</Card.Title>
                  <Card.Text>{tip.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default SanitationTips;
