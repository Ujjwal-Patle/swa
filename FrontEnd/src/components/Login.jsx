import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.email.includes('@')) {
      newErrors.email = 'Enter a valid email address';
    }

    if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error('Please fix the errors and try again');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/user/signin', form);
      const token = response.data.token;
      localStorage.setItem('token', token);

      // Decode the JWT token to get user information
      const decoded = jwtDecode(token);
      console.log('Decoded token:', decoded); // For debugging

      // Extract user information from the token
      const userEmail = decoded.sub; // subject is the email
      const userId = decoded.userId; // user ID from custom claim
      const authorities = decoded.authorities; // authorities array from custom claim
      
      // Get the first role from authorities array
      const userRole = authorities && authorities.length > 0 ? authorities[0] : null;

      toast.success('Login successful');

      // Navigate based on role
      switch (userRole) {
        case 'ROLE_REPORTER':
          navigate('/reporter-dashboard');
          break;
        case 'ROLE_MANAGER':
          navigate('/manager-dashboard');
          break;
        case 'ROLE_VOLUNTEER':
          navigate('/volunteer-dashboard');
          break;
        case 'ROLE_SUPERVISOR':
          navigate('/volunteer-dashboard'); // Supervisors go to manager dashboard
          break;
        default:
          toast.error('Invalid role: ' + userRole);
          break;
      }
    } catch (err) {
      console.error('Login error:', err);
      if (err.response?.status === 404) {
        toast.error('Backend server not found. Please ensure the backend is running on port 8080.');
      } else if (err.response?.data?.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error('Login failed. Please check your credentials and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
  background: `url('/team/LoginBg') center center/cover no-repeat, linear-gradient(to right, #e0f7fa, #f0fdf4)`,
  minHeight: '100vh'
}}>
      {/* SwachhSeva heading at the top */}
      <div className="text-center pt-5">
        <Link to="/" className="fw-bold fs-1 text-decoration-none" style={{ color: '#2e7d32' }}>
          SwachhSeva
        </Link>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 100px)',
          marginTop: '-60px',
        }}
      >
        <Container
          style={{
            maxWidth: '500px',
            background: 'rgba(255, 255, 255, 0.4)',
            padding: '2.5rem 2rem',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}
        >
          <h2 className="mb-4 text-center">Login</h2>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email ID</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                isInvalid={!!errors.email}
                placeholder="Enter email"
                disabled={loading}
              />
              <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                isInvalid={!!errors.password}
                placeholder="Enter password"
                disabled={loading}
              />
              <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" style={{ backgroundColor: '#2e7d32', borderColor: '#2e7d32' }} className="w-100" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>

            <div className="text-center mt-3">
              <span>Don't have an account? </span>
              <Link to="/register" className="fw-semibold text-decoration-none" style={{ color: '#2e7d32' }}>
                Register here
              </Link>
            </div>
          </Form>
        </Container>
      </div>
    </div>
  );
};

export default Login;
