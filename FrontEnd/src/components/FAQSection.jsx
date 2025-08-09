// components/FAQSection.jsx
import React from 'react';
import { Container, Accordion } from 'react-bootstrap';

const FAQSection = () => {
  return (
    <section id="faq" style={{ background: '#f9fff9', padding: '60px 0' }}>
      <Container>
        <h2 className="text-center fw-bold text-success mb-5">Frequently Asked Questions</h2>
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>How do I report a sanitation issue?</Accordion.Header>
            <Accordion.Body>
              Simply log in to your SwachhSeva account and click on "Create Complaint". Fill in the details, upload a photo, and submit.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>Is my complaint anonymous?</Accordion.Header>
            <Accordion.Body>
              By default, your name is visible only to the municipal authorities handling the complaint. You can choose to hide your name publicly.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header>How do I volunteer?</Accordion.Header>
            <Accordion.Body>
              During registration, select "Volunteer" as your role. You will then be able to see and accept sanitation tasks in your area.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="3">
            <Accordion.Header>What happens after I submit a complaint?</Accordion.Header>
            <Accordion.Body>
              Your complaint will be assigned to the nearest supervisor or volunteer, who will update the status as progress is made. You can track it from your dashboard.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Container>
    </section>
  );
};

export default FAQSection;
