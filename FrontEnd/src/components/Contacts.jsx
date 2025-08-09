import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    setLoading(true);
    try {
      await axios.post('http://localhost:8080/api/contact', form);
      setSuccess('Your message has been sent!');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid id="contact" className="py-5 bg-light" style={{ border: '2px solid #007bff', borderRadius: '16px', padding: '40px', background: '#f8f9fa' }}>
      <h2 className="text-center mb-4">Contact Us</h2>
      <Form className="mx-auto" style={{ maxWidth: '600px', border: '1px solid #ccc', borderRadius: '8px', padding: '32px', background: '#fff' }} onSubmit={handleSubmit}>
        {success && <Alert variant="success">{success}</Alert>}
        {error && <Alert variant="danger">{error}</Alert>}
        <Form.Group className="mb-3" controlId="formName">
          <Form.Control type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Control type="email" name="email" value={form.email} onChange={handleChange} placeholder="Your Email" required />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formMessage">
          <Form.Control as="textarea" name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Your Message" required />
        </Form.Group>
        <div className="text-center">
          <Button style={{ backgroundColor: '#2e7d32', borderColor: '#2e7d32' }} type="submit" disabled={loading}>{loading ? 'Sending...' : 'Send'}</Button>
        </div>
      </Form>
    </Container>
  );
};

export default Contact;
