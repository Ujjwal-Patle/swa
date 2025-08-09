import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import {
  Container, Row, Col, Card, Badge, Alert, Spinner,
  Navbar, Button
} from 'react-bootstrap';
import { 
  FaHome, FaSearch, FaClock, FaCheckCircle, 
  FaTimesCircle, FaMapMarkerAlt, FaUser, FaCalendarAlt
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const ComplaintTracking = () => {
  const { token } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) {
      fetchComplaintDetails(token);
    }
  }, [token]);

  const fetchComplaintDetails = async (trackingToken) => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:8080/tokens/${trackingToken}`);
      setComplaint(response.data);
      setError(null);
    } catch (err) {
      setError('Complaint not found with this tracking token. Please check the token and try again.');
      toast.error('Complaint not found');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'RESOLVED':
        return 'success';
      case 'IN_PROGRESS':
        return 'primary';
      case 'REJECTED':
        return 'danger';
      case 'PENDING':
      default:
        return 'warning';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'RESOLVED':
        return <FaCheckCircle className="me-2" />;
      case 'IN_PROGRESS':
        return <FaClock className="me-2" />;
      case 'REJECTED':
        return <FaTimesCircle className="me-2" />;
      case 'PENDING':
      default:
        return <FaClock className="me-2" />;
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <Spinner animation="border" variant="primary" size="lg" />
          <p className="mt-3">Loading complaint details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <Container>
          <Row className="justify-content-center">
            <Col md={8}>
              <Card className="border-danger">
                <Card.Body className="text-center">
                  <FaTimesCircle size={48} className="text-danger mb-3" />
                  <h4 className="text-danger">Complaint Not Found</h4>
                  <p className="text-muted">{error}</p>
                  <Link to="/" className="btn btn-primary">
                    <FaHome className="me-2" />
                    Go to Home
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  return (
    <div className="complaint-tracking">
      {/* Navbar */}
      <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
        <Container>
          <Navbar.Brand className="fw-bold">
            <FaSearch className="me-2" />
            SwachhSeva - Complaint Tracking
          </Navbar.Brand>
          <Navbar.Collapse className="justify-content-end">
            <Link to="/" className="btn btn-outline-light">
              <FaHome className="me-2" />
              Home
            </Link>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={10}>
            {/* Header Card */}
            <Card className="border-primary mb-4">
              <Card.Header className="bg-primary text-white">
                <div className="d-flex justify-content-between align-items-center">
                  <h4 className="mb-0">
                    <FaSearch className="me-2" />
                    Complaint Details
                  </h4>
                  <Badge bg="light" text="dark" className="fs-6">
                    Token: {complaint?.token}
                  </Badge>
                </div>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={8}>
                    <h5 className="text-primary">{complaint?.title}</h5>
                    <p className="text-muted mb-3">{complaint?.description}</p>
                    
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <strong>Category:</strong> {complaint?.category}
                      </div>
                      <div className="col-md-6">
                        <strong>Status:</strong>
                        <Badge bg={getStatusColor(complaint?.status)} className="ms-2">
                          {getStatusIcon(complaint?.status)}
                          {complaint?.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6">
                        <strong>City:</strong> {complaint?.city}
                      </div>
                      <div className="col-md-6">
                        <strong>Region:</strong> {complaint?.region}
                      </div>
                    </div>
                  </Col>
                  <Col md={4} className="text-center">
                    <div className="status-indicator">
                      <div className={`status-circle ${getStatusColor(complaint?.status)}`}>
                        {getStatusIcon(complaint?.status)}
                      </div>
                      <h6 className="mt-2">Current Status</h6>
                      <Badge bg={getStatusColor(complaint?.status)} className="fs-6">
                        {complaint?.status}
                      </Badge>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            {/* Status Timeline */}
            <Card className="border-info">
              <Card.Header className="bg-info text-white">
                <h5 className="mb-0">
                  <FaClock className="me-2" />
                  Status Timeline
                </h5>
              </Card.Header>
              <Card.Body>
                {complaint?.statusHistory && complaint.statusHistory.length > 0 ? (
                  <div className="timeline">
                    {complaint.statusHistory.map((status, index) => (
                      <div key={index} className="timeline-item">
                        <div className="timeline-marker">
                          <div className={`marker ${getStatusColor(status.status)}`}></div>
                        </div>
                        <div className="timeline-content">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <h6 className="mb-1">
                                <Badge bg={getStatusColor(status.status)}>
                                  {status.status}
                                </Badge>
                              </h6>
                              {status.notes && (
                                <p className="text-muted mb-1">{status.notes}</p>
                              )}
                            </div>
                            <small className="text-muted">
                              {new Date(status.updatedAt).toLocaleString()}
                            </small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Alert variant="info">
                    No status updates available yet.
                  </Alert>
                )}
              </Card.Body>
            </Card>

            {/* Additional Information */}
            <Row className="mt-4">
              <Col md={6}>
                <Card className="border-secondary">
                  <Card.Header className="bg-secondary text-white">
                    <h6 className="mb-0">
                      <FaCalendarAlt className="me-2" />
                      Important Dates
                    </h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="mb-2">
                      <strong>Reported:</strong>
                      <br />
                      <small className="text-muted">
                        {new Date(complaint?.createdAt).toLocaleString()}
                      </small>
                    </div>
                    {complaint?.updatedAt && complaint.updatedAt !== complaint.createdAt && (
                      <div>
                        <strong>Last Updated:</strong>
                        <br />
                        <small className="text-muted">
                          {new Date(complaint.updatedAt).toLocaleString()}
                        </small>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6}>
                <Card className="border-success">
                  <Card.Header className="bg-success text-white">
                    <h6 className="mb-0">
                      <FaMapMarkerAlt className="me-2" />
                      Location Details
                    </h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="mb-2">
                      <strong>City:</strong> {complaint?.city}
                    </div>
                    <div className="mb-2">
                      <strong>Region:</strong> {complaint?.region}
                    </div>
                    {complaint?.locationLat && complaint?.locationLong && (
                      <div>
                        <strong>Coordinates:</strong>
                        <br />
                        <small className="text-muted">
                          {complaint.locationLat}, {complaint.locationLong}
                        </small>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Footer */}
            <Card className="border-light mt-4">
              <Card.Body className="text-center">
                <p className="text-muted mb-2">
                  Thank you for using SwachhSeva for complaint tracking.
                </p>
                <Link to="/" className="btn btn-primary">
                  <FaHome className="me-2" />
                  Back to Home
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ComplaintTracking; 