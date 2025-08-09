import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import {
  Container, Row, Col, Card, Table, Spinner, Button, Modal, Form,
  Navbar, Nav, Badge, Alert, ProgressBar
} from 'react-bootstrap';
import { 
  FaEye, FaEdit, FaSignOutAlt, FaListAlt, 
  FaUsers, FaChartBar, FaBell, FaHome, FaClipboardList,
  FaCheckCircle, FaTimesCircle, FaClock, FaUserFriends
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const VolunteerDashboard = () => {
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState('');
  const [assignedComplaints, setAssignedComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [statusUpdate, setStatusUpdate] = useState({ status: '', notes: '' });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        console.log('Decoded token in volunteer dashboard:', decoded); // For debugging
        
        // Extract user information from the token
        const userEmail = decoded.sub; // subject is the email
        const userId = decoded.userId; // user ID from custom claim
        const authorities = decoded.authorities; // authorities array from custom claim
        
        // Get the first role from authorities array
        const userRole = authorities && authorities.length > 0 ? authorities[0] : null;
        
        setUserName(userEmail); // Use email as username for now
        setUser({
          email: userEmail,
          userId: userId,
          role: userRole
        });
        fetchAssignedComplaints(token, userId);
      } catch (err) {
        console.error('Invalid token:', err);
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
  }, []);

  const fetchAssignedComplaints = async (token, userId) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/complaint/assigned/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAssignedComplaints(response.data);
    } catch (err) {
      console.error('Error fetching assigned complaints:', err);
      setAssignedComplaints([]); // Handle no complaints case
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  const handleStatusUpdate = async () => {
    const token = localStorage.getItem('token');
    
    try {
      const payload = {
        complaintId: selectedComplaint.id,
        status: statusUpdate.status,
        notes: statusUpdate.notes
      };
      
      await axios.post('http://localhost:8080/api/complaint/status', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Status updated successfully!');
      setShowStatusModal(false);
      setStatusUpdate({ status: '', notes: '' });
      fetchAssignedComplaints(token, user.userId);  // Refresh complaints after update
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  const statusCounts = assignedComplaints.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, { PENDING: 0, IN_PROGRESS: 0, RESOLVED: 0, REJECTED: 0 });

  const totalAssigned = assignedComplaints.length;
  const resolvedPercentage = totalAssigned > 0 ? (statusCounts.RESOLVED / totalAssigned) * 100 : 0;

  const renderDashboard = () => (
    <div>
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card className="text-center border-info h-100">
            <Card.Body>
              <Card.Title className="text-info">
                <FaClipboardList size={24} />
              </Card.Title>
              <Card.Text className="fs-4 fw-bold text-info">{totalAssigned}</Card.Text>
              <Card.Text className="text-muted">Assigned Tasks</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center border-warning h-100">
            <Card.Body>
              <Card.Title className="text-warning">
                <FaClock size={24} />
              </Card.Title>
              <Card.Text className="fs-4 fw-bold text-warning">{statusCounts.PENDING}</Card.Text>
              <Card.Text className="text-muted">Pending</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center border-primary h-100">
            <Card.Body>
              <Card.Title className="text-primary">
                <FaUsers size={24} />
              </Card.Title>
              <Card.Text className="fs-4 fw-bold text-primary">{statusCounts.IN_PROGRESS}</Card.Text>
              <Card.Text className="text-muted">In Progress</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center border-success h-100">
            <Card.Body>
              <Card.Title className="text-success">
                <FaCheckCircle size={24} />
              </Card.Title>
              <Card.Text className="fs-4 fw-bold text-success">{statusCounts.RESOLVED}</Card.Text>
              <Card.Text className="text-muted">Completed</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={8}>
          <Card className="border-info">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">Task Completion Progress</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Overall Completion Rate</span>
                  <span>{resolvedPercentage.toFixed(1)}%</span>
                </div>
                <ProgressBar 
                  now={resolvedPercentage} 
                  variant="success"
                  style={{ height: '10px' }}
                />
              </div>
              <div className="row text-center">
                <div className="col">
                  <div className="text-warning fw-bold">{statusCounts.PENDING}</div>
                  <small className="text-muted">Pending</small>
                </div>
                <div className="col">
                  <div className="text-primary fw-bold">{statusCounts.IN_PROGRESS}</div>
                  <small className="text-muted">In Progress</small>
                </div>
                <div className="col">
                  <div className="text-success fw-bold">{statusCounts.RESOLVED}</div>
                  <small className="text-muted">Completed</small>
                </div>
                <div className="col">
                  <div className="text-danger fw-bold">{statusCounts.REJECTED}</div>
                  <small className="text-muted">Rejected</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-info">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="info" onClick={() => setActiveTab('assigned')}>
                  <FaListAlt className="me-2" />
                  View Assigned Tasks
                </Button>
                <Button variant="outline-info" onClick={() => setActiveTab('pending')}>
                  <FaClock className="me-2" />
                  Pending Tasks
                </Button>
                <Button variant="outline-info" onClick={() => setActiveTab('completed')}>
                  <FaCheckCircle className="me-2" />
                  Completed Tasks
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="border-info">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">Recent Assigned Tasks</h5>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center py-4">
                  <Spinner animation="border" variant="info" />
                </div>
              ) : assignedComplaints.length === 0 ? (
                <Alert variant="info">No tasks assigned yet. Check back later!</Alert>
              ) : (
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Assigned Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignedComplaints.slice(0, 5).map(complaint => (
                      <tr key={complaint.id}>
                        <td>{complaint.title}</td>
                        <td>{complaint.category}</td>
                        <td>{complaint.city}, {complaint.region}</td>
                        <td>
                          <Badge bg={complaint.status === 'RESOLVED' ? 'success' :
                                     complaint.status === 'IN_PROGRESS' ? 'primary' :
                                     complaint.status === 'REJECTED' ? 'danger' : 'warning'}>
                            {complaint.status}
                          </Badge>
                        </td>
                        <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                        <td>
                          <Button
                            variant="outline-info"
                            size="sm"
                            className="me-1"
                            onClick={() => {
                              setSelectedComplaint(complaint);
                              setShowDetailModal(true);
                            }}
                          >
                            <FaEye />
                          </Button>
                          <Button
                            variant="outline-success"
                            size="sm"
                            onClick={() => {
                              setSelectedComplaint(complaint);
                              setShowStatusModal(true);
                            }}
                          >
                            <FaEdit />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );

  // Remaining functions for rendering Assigned, Pending, and Completed tasks...
  // ... (Similar to the original code provided)

  return (
    <div className="volunteer-dashboard">
      {/* Navbar */}
      <Navbar bg="info" variant="dark" expand="lg" className="shadow-sm">
        <Container fluid>
          <Navbar.Brand className="fw-bold">
            <FaUserFriends className="me-2" />
            SwachhSeva Volunteer
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar" />
          <Navbar.Collapse id="navbar">
            <Nav className="me-auto">
              <Nav.Link active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')}>Dashboard</Nav.Link>
              <Nav.Link active={activeTab === 'assigned'} onClick={() => setActiveTab('assigned')}>Assigned Tasks</Nav.Link>
              <Nav.Link active={activeTab === 'pending'} onClick={() => setActiveTab('pending')}>Pending</Nav.Link>
              <Nav.Link active={activeTab === 'completed'} onClick={() => setActiveTab('completed')}>Completed</Nav.Link>
            </Nav>
            <Nav>
              <Navbar.Text className="me-3">Welcome, {userName}</Navbar.Text>
              <Button variant="outline-light" onClick={handleLogout}>
                <FaSignOutAlt className="me-1" />
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container fluid className="py-4">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'assigned' && renderAssignedTasks()}
        {activeTab === 'pending' && renderPendingTasks()}
        {activeTab === 'completed' && renderCompletedTasks()}
      </Container>

      {/* Task Detail Modal */}
      <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)}>
        {/* Modal content for task details */}
      </Modal>

      {/* Status Update Modal */}
      <Modal show={showStatusModal} onHide={() => setShowStatusModal(false)}>
        {/* Modal content for updating status */}
      </Modal>
    </div>
  );
};

export default VolunteerDashboard;
