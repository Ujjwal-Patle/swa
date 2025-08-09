import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
    aadhaar: '',
    mobile: '',
    dateOfBirth: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.includes('@')) newErrors.email = 'Enter a valid email';
    if (!/^(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{6,})/.test(form.password)) {
      newErrors.password = 'Password must be at least 6 characters and include a number & special character';
    }
    if (!form.role) newErrors.role = 'Select a role';
    if (!/^\d{12}$/.test(form.aadhaar)) newErrors.aadhaar = 'Aadhaar must be exactly 12 digits';
    if (!/^\d{10}$/.test(form.mobile)) newErrors.mobile = 'Mobile number must be 10 digits';
    if (!form.dateOfBirth) newErrors.dateOfBirth = 'Date of Birth is required';

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error('Please fix the errors and try again');
      return;
    }

    try {
      const res = await axios.post('http://localhost:8080/api/user/signup', form);
      toast.success(res.data.message || 'Registered successfully! Please login.');

      // Reset form
      setForm({
        name: '',
        email: '',
        password: '',
        role: '',
        aadhaar: '',
        mobile: '',
        dateOfBirth: ''
      });

      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div style={{ 
  background: `url('/team/LoginBg') center center/cover no-repeat, linear-gradient(to right, #e0f7fa, #f0fdf4)`,
  minHeight: '100vh'
}}>
      {/* Logo Heading */}
      <div className="text-center pt-5">
        <Link to="/" className="fw-bold fs-1 text-decoration-none" style={{ color: '#2e7d32' }}>
          SwachhSeva
        </Link>
      </div>

      {/* Register Card */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 100px)',
      }}>
        <Container
          style={{
            maxWidth: '600px',
            background: 'rgba(255, 255, 255, 0.4)',
            padding: '2.5rem 2rem',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}
        >
          <h2 className="mb-4 text-center">Register</h2>
          <Form onSubmit={handleSubmit}>
            {/* Name */}
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                isInvalid={!!errors.name}
                placeholder="Enter name"
              />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>

            {/* Email */}
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                isInvalid={!!errors.email}
                placeholder="Enter email"
              />
              <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
            </Form.Group>

            {/* Password */}
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                isInvalid={!!errors.password}
                placeholder="Enter password"
              />
              <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
            </Form.Group>

            {/* Aadhaar */}
            <Form.Group className="mb-3">
              <Form.Label>Aadhaar Number</Form.Label>
              <Form.Control
                type="number"
                name="aadhaar"
                value={form.aadhaar}
                onChange={handleChange}
                isInvalid={!!errors.aadhaar}
                placeholder="Enter Aadhaar number"
              />
              <Form.Control.Feedback type="invalid">{errors.aadhaar}</Form.Control.Feedback>
            </Form.Group>

            {/* Mobile */}
            <Form.Group className="mb-3">
              <Form.Label>Mobile Number</Form.Label>
              <Form.Control
                type="number"
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                isInvalid={!!errors.mobile}
                placeholder="Enter mobile number"
              />
              <Form.Control.Feedback type="invalid">{errors.mobile}</Form.Control.Feedback>
            </Form.Group>

            {/* Date of Birth */}
            <Form.Group className="mb-3">
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control
                type="date"
                name="dateOfBirth"
                value={form.dateOfBirth}
                onChange={handleChange}
                isInvalid={!!errors.dateOfBirth}
              />
              <Form.Control.Feedback type="invalid">{errors.dateOfBirth}</Form.Control.Feedback>
            </Form.Group>

            {/* Role */}
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                name="role"
                value={form.role}
                onChange={handleChange}
                isInvalid={!!errors.role}
              >
                <option value="">Select role</option>
                <option value="ROLE_REPORTER">Reporter</option>
                <option value="ROLE_VOLUNTEER">Volunteer</option>
                <option value="ROLE_MANAGER">Manager</option>
                <option value="ROLE_SUPERVISOR">Supervisor</option>

              </Form.Select>
              <Form.Control.Feedback type="invalid">{errors.role}</Form.Control.Feedback>
            </Form.Group>

            {/* Submit */}
            <Button type="submit" style={{ backgroundColor: '#2e7d32', borderColor: '#2e7d32' }} className="w-100">
              Register
            </Button>

            {/* Already registered message */}
            <div className="text-center mt-3">
              <span>Already registered? </span>
              <Link to="/login" className="fw-semibold text-decoration-none" style={{ color: '#2e7d32' }}>
                Login here
              </Link>
            </div>
          </Form>
        </Container>
      </div>
    </div>
  );
};

export default Register;
