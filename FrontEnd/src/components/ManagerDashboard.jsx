import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import {
  Container, Row, Col, Card, Table, Spinner, Button, Modal, Form,
  Navbar, Nav, Badge, Alert, ProgressBar, Dropdown
} from 'react-bootstrap';
import { 
  FaEye, FaEdit, FaTrash, FaSignOutAlt, FaListAlt, 
  FaUsers, FaChartBar, FaBell, FaHome, FaClipboardList,
  FaCheckCircle, FaTimesCircle, FaClock, FaUserTie
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const ManagerDashboard = () => {
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState('');
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [statusUpdate, setStatusUpdate] = useState({ status: '', notes: '' });
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [reporters, setReporters] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [contactRequests, setContactRequests] = useState([]);
  const [showVolModal, setShowVolModal] = useState(false);
  const [showReporterModal, setShowReporterModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState(null);
  const [volunteerForm, setVolunteerForm] = useState({ name: '', email: '', mobile: '' });
  const [volLoading, setVolLoading] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignTargetComplaint, setAssignTargetComplaint] = useState(null);
  const [supervisors, setSupervisors] = useState([]);
  const [selectedSupervisorId, setSelectedSupervisorId] = useState('');
  const [selectedVolunteerId, setSelectedVolunteerId] = useState('');
  const [filteredVolunteers, setFilteredVolunteers] = useState([]);
  const [allVolunteers, setAllVolunteers] = useState([]);


  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        console.log('Decoded token in manager dashboard:', decoded); // For debugging
        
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
        fetchAllComplaints(token);
      } catch (err) {
        console.error('Invalid token:', err);
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
  }, []);

  useEffect(() => {
    if (showAssignModal && allVolunteers.length === 0) {
      (async () => {
        try {
          const token = localStorage.getItem('token');
          const { data } = await axios.get('http://localhost:8080/api/volunteers', {
            headers: { Authorization: `Bearer ${token}` },
          });
          setAllVolunteers(data || []);
          setFilteredVolunteers(data || []);
        } catch (e) {
          console.error(e);
          toast.error('Failed to load volunteers');
        }
      })();
    }
  }, [showAssignModal]);

  useEffect(() => {
    if (!selectedSupervisorId) { setFilteredVolunteers(allVolunteers); return; }
    // if you have supervisor-volunteer relation, filter here; else just show all
    setFilteredVolunteers(allVolunteers);
  }, [selectedSupervisorId, allVolunteers]);

  const fetchAllComplaints = async (token) => {
    try {
      const response = await axios.get('http://localhost:8080/api/complaint', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(response.data);
    } catch (err) {
      console.error('Error fetching complaints:', err);
      toast.error('Failed to fetch complaints');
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
      
      await axios.post('http://localhost:8080/status', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Status updated successfully!');
      setShowStatusModal(false);
      setStatusUpdate({ status: '', notes: '' });
      fetchAllComplaints(token);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  const statusCounts = complaints.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, { PENDING: 0, IN_PROGRESS: 0, RESOLVED: 0, REJECTED: 0 });

  const totalComplaints = complaints.length;
  const resolvedPercentage = totalComplaints > 0 ? (statusCounts.RESOLVED / totalComplaints) * 100 : 0;

  const renderDashboard = () => (
    <div>
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card className="text-center border-primary h-100">
            <Card.Body>
              <Card.Title className="text-primary">
                <FaClipboardList size={24} />
              </Card.Title>
              <Card.Text className="fs-4 fw-bold text-primary">{totalComplaints}</Card.Text>
              <Card.Text className="text-muted">Total Complaints</Card.Text>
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
          <Card className="text-center border-info h-100">
            <Card.Body>
              <Card.Title className="text-info">
                <FaUsers size={24} />
              </Card.Title>
              <Card.Text className="fs-4 fw-bold text-info">{statusCounts.IN_PROGRESS}</Card.Text>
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
              <Card.Text className="text-muted">Resolved</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={8}>
          <Card className="border-primary">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Resolution Progress</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Overall Resolution Rate</span>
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
                  <div className="text-info fw-bold">{statusCounts.IN_PROGRESS}</div>
                  <small className="text-muted">In Progress</small>
          </div>
                <div className="col">
                  <div className="text-success fw-bold">{statusCounts.RESOLVED}</div>
                  <small className="text-muted">Resolved</small>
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
          <Card className="border-primary">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="primary" onClick={() => setActiveTab('all-complaints')}>
                  <FaListAlt className="me-2" />
                  View All Complaints
                </Button>
                <Button variant="outline-primary" onClick={() => setActiveTab('pending')}>
                  <FaClock className="me-2" />
                  Pending Complaints
                </Button>
                <Button variant="outline-primary" onClick={() => setActiveTab('resolved')}>
                  <FaCheckCircle className="me-2" />
                  Resolved Complaints
                </Button>
      </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="border-primary">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Recent Complaints</h5>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center py-4">
                  <Spinner animation="border" variant="primary" />
                </div>
              ) : complaints.length === 0 ? (
                <Alert variant="info">No complaints found.</Alert>
              ) : (
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Reporter</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.slice(0, 5).map(complaint => (
                      <tr key={complaint.id}>
                        <td>{complaint.title}</td>
                        <td>{complaint.reporterName || 'N/A'}</td>
                        <td>{complaint.category}</td>
                        <td>
                          <Badge bg={
                            complaint.status === 'RESOLVED' ? 'success' :
                            complaint.status === 'IN_PROGRESS' ? 'info' :
                            complaint.status === 'REJECTED' ? 'danger' : 'warning'
                          }>
                            {complaint.status}
                          </Badge>
                        </td>
                        <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                        <td>
                          <Button
                            variant="outline-primary"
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
                            className="me-2"
                            onClick={() => {
                              setSelectedComplaint(complaint);
                              setShowStatusModal(true);
                            }}
                          >
                            <FaEdit />
                          </Button>
                          {/* Assign complaint to supervisor only if the complaint is pending*/}
                          {complaint.status === 'PENDING' && (
                            <Button
                              variant="outline-warning"
                              size="sm"
                              onClick={() => openAssignModal(complaint)}
                            >
                              Assign
                            </Button>
                          )}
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

  const renderAllComplaints = () => (
    <Card className="border-primary">
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">All Complaints</h5>
      </Card.Header>
      <Card.Body>
        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" variant="primary" />
      </div>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Title</th>
                <th>Reporter</th>
                <th>Category</th>
                <th>City</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map(complaint => (
                <tr key={complaint.id}>
                  <td>{complaint.title}</td>
                  <td>{complaint.reporterName || 'N/A'}</td>
                  <td>{complaint.category}</td>
                  <td>{complaint.city}</td>
                  <td>
                    <Badge bg={
                      complaint.status === 'RESOLVED' ? 'success' :
                      complaint.status === 'IN_PROGRESS' ? 'info' :
                      complaint.status === 'REJECTED' ? 'danger' : 'warning'
                    }>
                      {complaint.status}
                    </Badge>
                  </td>
                  <td>{complaint.assignedTo ? `User ${complaint.assignedTo}` : 'Unassigned'}</td>
                  <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                  <td>
                    <Button
                      variant="outline-primary"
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
                      className="me-2"
                      onClick={() => {
                        setSelectedComplaint(complaint);
                        setShowStatusModal(true);
                      }}
                    >
                      <FaEdit />
                    </Button>

                    {complaint.status === 'PENDING' && (
                      <Button
                        variant="outline-warning"
                        size="sm"
                        onClick={() => openAssignModal(complaint)}
                      >
                        Assign
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );

  const renderPendingComplaints = () => {
    const pendingComplaints = complaints.filter(c => c.status === 'PENDING');
    return (
      <Card className="border-warning">
        <Card.Header className="bg-warning text-dark">
          <h5 className="mb-0">Pending Complaints</h5>
        </Card.Header>
        <Card.Body>
          {pendingComplaints.length === 0 ? (
            <Alert variant="success">No pending complaints found.</Alert>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Reporter</th>
                  <th>Category</th>
                  <th>City</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingComplaints.map(complaint => (
                  <tr key={complaint.id}>
                    <td>{complaint.title}</td>
                    <td>{complaint.reporterName || 'N/A'}</td>
                    <td>{complaint.category}</td>
                    <td>{complaint.city}</td>
                    <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Button
                        variant="outline-success"
                        size="sm"
                        onClick={() => {
                          setSelectedComplaint(complaint);
                          setShowStatusModal(true);
                        }}
                      >
                        <FaEdit className="me-1" />
                        Update Status
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    );
  };

  const renderResolvedComplaints = () => {
    const resolvedComplaints = complaints.filter(c => c.status === 'RESOLVED');
    return (
      <Card className="border-success">
        <Card.Header className="bg-success text-white">
          <h5 className="mb-0">Resolved Complaints</h5>
        </Card.Header>
        <Card.Body>
          {resolvedComplaints.length === 0 ? (
            <Alert variant="info">No resolved complaints found.</Alert>
          ) : (
            <Table responsive hover>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Reporter</th>
                  <th>Category</th>
                  <th>Resolved Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {resolvedComplaints.map(complaint => (
                  <tr key={complaint.id}>
                    <td>{complaint.title}</td>
                    <td>{complaint.reporterName || 'N/A'}</td>
                    <td>{complaint.category}</td>
                    <td>{new Date(complaint.updatedAt).toLocaleDateString()}</td>
                    <td>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => {
                          setSelectedComplaint(complaint);
                          setShowDetailModal(true);
                        }}
                      >
                        <FaEye className="me-1" />
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    );
  };

  // Fetch reporters
  const fetchReporters = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8080/api/user/reporters', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReporters(res.data);
      setShowReporterModal(true);
    } catch (err) {
      toast.error('Failed to fetch reporters');
    } finally {
      setLoading(false);
    }
  };
  // Fetch volunteers
  const fetchVolunteers = async () => {
    setVolLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8080/api/volunteers', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setVolunteers(res.data);
      setShowVolModal(true);
    } catch (err) {
      toast.error('Failed to fetch volunteers');
    } finally {
      setVolLoading(false);
    }
  };
  // Fetch contact requests
  const fetchContactRequests = async () => {
    setContactLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8080/api/contact', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContactRequests(res.data);
      setShowContactModal(true);
    } catch (err) {
      toast.error('Failed to fetch contact requests');
    } finally {
      setContactLoading(false);
    }
  };
  // Volunteer CRUD
  const handleDeleteVolunteer = async (id) => {
    if (!window.confirm('Are you sure you want to delete this volunteer?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:8080/api/volunteers/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Volunteer deleted');
      fetchVolunteers();
    } catch (err) {
      toast.error('Failed to delete volunteer');
    }
  };
  const handleEditVolunteer = (vol) => {
    setSelectedVolunteer(vol);
    setVolunteerForm({ name: vol.name, email: vol.email, mobile: vol.mobile });
  };
  const handleUpdateVolunteer = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:8080/api/volunteers/${selectedVolunteer.id}`, volunteerForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Volunteer updated');
      setSelectedVolunteer(null);
      fetchVolunteers();
    } catch (err) {
      toast.error('Failed to update volunteer');
    }
  };

  const handlePromoteVolunteer = async (volunteerId) => {
    if (!window.confirm('Promote this volunteer to supervisor?')) return;
  
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:8080/api/supervisors/promote',
        { userId: volunteerId }, // backend expects { userId }
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Volunteer promoted to supervisor');
      fetchVolunteers(); // refresh list so they disappear from volunteers if your API filters by role
    } catch (err) {
      toast.error(err.response?.data || 'Failed to promote volunteer');
    }
  };
  
  const openAssignModal = async (complaint) => {
    try {
      const token = localStorage.getItem('token');
      // GET list of supervisors
      const res = await axios.get('http://localhost:8080/api/supervisors', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSupervisors(res.data || []);
      setAssignTargetComplaint(complaint);
      setSelectedSupervisorId(''); // reset
      setShowAssignModal(true);
    } catch (err) {
      toast.error('Failed to load supervisors');
    }
  };
  
  const handleAssignSupervisorToComplaint = async () => {
    if (!assignTargetComplaint?.id) { toast.error('No complaint selected'); return; }
    if (!selectedSupervisorId) { toast.error('Pick a supervisor'); return; }
    if (!selectedVolunteerId) { toast.error('Pick a volunteer'); return; }
  
    const supervisorId = parseInt(String(selectedSupervisorId).trim(), 10);
    const volunteerId  = parseInt(String(selectedVolunteerId).trim(), 10);
    if (!Number.isInteger(supervisorId) || supervisorId <= 0) { toast.error('Invalid supervisor id'); return; }
    if (!Number.isInteger(volunteerId)  || volunteerId  <= 0) { toast.error('Invalid volunteer id');  return; }
  
    try {
      const token = localStorage.getItem('token');
  
      // 1) Assign complaint to supervisor
      await axios.put(
        `http://localhost:8080/api/manager/assign/${assignTargetComplaint.id}`,
        { assignedToSupervisorId: supervisorId },
        { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` } }
      );
  
      // 2) Link volunteer to that supervisor (your existing endpoint)
      await axios.post(
        'http://localhost:8080/api/manager/assign-supervisor',
        { supervisorId, volunteerId },
        { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` } }
      );
  
      toast.success('Assigned supervisor and volunteer');
      setShowAssignModal(false);
      setAssignTargetComplaint(null);
      setSelectedSupervisorId('');
      setSelectedVolunteerId('');
      fetchAllComplaints(token);
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data || 'Failed to assign');
    }
  };
  
  
  

  return (
    <div className="manager-dashboard">
      {/* Navbar */}
      <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
        <Container fluid>
          <Navbar.Brand className="fw-bold">
            <FaUserTie className="me-2" />
            SwachhSeva Manager
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar" />
          <Navbar.Collapse id="navbar">
            <Nav className="me-auto">
              <Nav.Link 
                active={activeTab === 'dashboard'} 
                onClick={() => setActiveTab('dashboard')}
              >
                Dashboard
              </Nav.Link>
              <Nav.Link 
                active={activeTab === 'all-complaints'} 
                onClick={() => setActiveTab('all-complaints')}
              >
                All Complaints
              </Nav.Link>
              <Nav.Link 
                active={activeTab === 'pending'} 
                onClick={() => setActiveTab('pending')}
              >
                Pending
              </Nav.Link>
              <Nav.Link 
                active={activeTab === 'resolved'} 
                onClick={() => setActiveTab('resolved')}
              >
                Resolved
              </Nav.Link>
            </Nav>
            <Nav>
              <Dropdown show={showUserDropdown} onToggle={() => setShowUserDropdown(!showUserDropdown)} align="end">
                <Dropdown.Toggle variant="outline-light" id="user-dropdown">
                  User Management
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={fetchReporters}>Reporters</Dropdown.Item>
                  <Dropdown.Item onClick={fetchVolunteers}>Volunteers</Dropdown.Item>
                  <Dropdown.Item onClick={fetchContactRequests}>Contact Requests</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <Navbar.Text className="me-3 ms-3">Welcome, {userName}</Navbar.Text>
              <Button variant="outline-light" onClick={handleLogout}>
                <FaSignOutAlt className="me-1" /> Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container fluid className="py-4">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'all-complaints' && renderAllComplaints()}
        {activeTab === 'pending' && renderPendingComplaints()}
        {activeTab === 'resolved' && renderResolvedComplaints()}
      </Container>

      {/* Complaint Detail Modal */}
      <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)}>
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>Complaint Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedComplaint && (
            <div>
              <h6>Title</h6>
              <p>{selectedComplaint.title}</p>
              
              <h6>Description</h6>
              <p>{selectedComplaint.description}</p>
              
              <Row>
                <Col md={6}>
                  <h6>Category</h6>
                  <p>{selectedComplaint.category}</p>
                </Col>
                <Col md={6}>
                  <h6>Status</h6>
                  <Badge bg={
                    selectedComplaint.status === 'RESOLVED' ? 'success' :
                    selectedComplaint.status === 'IN_PROGRESS' ? 'info' :
                    selectedComplaint.status === 'REJECTED' ? 'danger' : 'warning'
                  }>
                    {selectedComplaint.status}
                  </Badge>
                </Col>
              </Row>
              
              <Row>
                <Col md={6}>
                  <h6>City</h6>
                  <p>{selectedComplaint.city}</p>
                </Col>
                <Col md={6}>
                  <h6>Region</h6>
                  <p>{selectedComplaint.region}</p>
                </Col>
              </Row>
              
              <h6>Reporter</h6>
              <p>{selectedComplaint.reporterName || 'N/A'}</p>
              
              <h6>Created Date</h6>
              <p>{new Date(selectedComplaint.createdAt).toLocaleString()}</p>
            </div>
          )}
        </Modal.Body>
      </Modal>

      {/* Status Update Modal */}
      <Modal show={showStatusModal} onHide={() => setShowStatusModal(false)}>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Update Complaint Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Status *</Form.Label>
              <Form.Select
                value={statusUpdate.status}
                onChange={(e) => setStatusUpdate({...statusUpdate, status: e.target.value})}
                required
              >
                <option value="">Select Status</option>
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
                <option value="REJECTED">Rejected</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={statusUpdate.notes}
                onChange={(e) => setStatusUpdate({...statusUpdate, notes: e.target.value})}
                placeholder="Add notes about the status update..."
              />
            </Form.Group>
            <div className="d-grid">
              <Button variant="success" onClick={handleStatusUpdate}>
                <FaEdit className="me-2" />
                Update Status
              </Button>
          </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Reporters Modal */}
      <Modal show={showReporterModal} onHide={() => setShowReporterModal(false)} size="lg">
        <Modal.Header closeButton><Modal.Title>All Reporters</Modal.Title></Modal.Header>
        <Modal.Body>
          <Table responsive hover>
            <thead><tr><th>Name</th><th>Email</th><th>Mobile</th></tr></thead>
            <tbody>
              {reporters.map(r => (
                <tr key={r.id}><td>{r.name}</td><td>{r.email}</td><td>{r.mobile}</td></tr>
              ))}
            </tbody>
          </Table>
        </Modal.Body>
      </Modal>
      <Modal show={showVolModal} onHide={() => setShowVolModal(false)} size="lg">
        <Modal.Header closeButton><Modal.Title>All Volunteers</Modal.Title></Modal.Header>
        <Modal.Body>
          {volLoading ? <Spinner animation="border" /> : (
            <Table responsive hover>
              <thead><tr><th>Name</th><th>Email</th><th>Mobile</th><th>Actions</th></tr></thead>
              <tbody>
                {volunteers.map(v => (
                  <tr key={v.id}>
                    <td>{v.name}</td><td>{v.email}</td><td>{v.mobile}</td>
                    <td>
                      <Button size="sm" variant="outline-primary" className="me-2" onClick={() => handleEditVolunteer(v)}>Edit</Button>
                      <Button size="sm" variant="outline-danger" className="me-2" onClick={() => handleDeleteVolunteer(v.id)}>Delete</Button>
                      <Button
                        size="sm"
                        variant="outline-success"
                        className="me-2"
                        onClick={() => handlePromoteVolunteer(v.id)}
                      >
                        Assign as Supervisor
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
          {selectedVolunteer && (
            <Form className="mt-3">
              <Form.Group className="mb-2">
                <Form.Label>Name</Form.Label>
                <Form.Control value={volunteerForm.name} onChange={e => setVolunteerForm({ ...volunteerForm, name: e.target.value })} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Email</Form.Label>
                <Form.Control value={volunteerForm.email} onChange={e => setVolunteerForm({ ...volunteerForm, email: e.target.value })} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Mobile</Form.Label>
                <Form.Control value={volunteerForm.mobile} onChange={e => setVolunteerForm({ ...volunteerForm, mobile: e.target.value })} />
              </Form.Group>
              <Button className="mt-2" onClick={handleUpdateVolunteer}>Update Volunteer</Button>
              <Button className="mt-2 ms-2" variant="secondary" onClick={() => setSelectedVolunteer(null)}>Cancel</Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>
      <Modal show={showContactModal} onHide={() => setShowContactModal(false)} size="lg">
        <Modal.Header closeButton><Modal.Title>Contact Requests</Modal.Title></Modal.Header>
        <Modal.Body>
          {contactLoading ? <Spinner animation="border" /> : (
            <Table responsive hover>
              <thead><tr><th>Name</th><th>Email</th><th>Message</th><th>Date</th></tr></thead>
              <tbody>
                {contactRequests.map(c => (
                  <tr key={c.id}>
                    <td>{c.name}</td><td>{c.email}</td><td>{c.message}</td><td>{new Date(c.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Modal.Body>
      </Modal>

      <Modal show={showAssignModal} onHide={() => setShowAssignModal(false)}>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>Assign Supervisor</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p className="mb-2">
          {assignTargetComplaint ? (
            <>
              Complaint: <strong>{assignTargetComplaint.title}</strong>
            </>
          ) : (
            'Complaint'
          )}
        </p>

        <Form.Group className="mb-3">
          <Form.Label>Select Supervisor</Form.Label>
          <Form.Select
            value={selectedSupervisorId}
            onChange={(e) => setSelectedSupervisorId(e.target.value)}
          >
            <option value="">-- Choose supervisor --</option>
            {supervisors.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.email})
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
      <Form.Label>Select Volunteer</Form.Label>
      <Form.Select
        value={selectedVolunteerId ?? ''}
        onChange={(e) => setSelectedVolunteerId(e.target.value)}
        disabled={!selectedSupervisorId} // optional: require supervisor first
      >
        <option value="">-- Choose volunteer --</option>
        {filteredVolunteers.map((v) => (
          <option key={v.id} value={String(v.id)}>
            {v.name} ({v.email})
          </option>
        ))}
      </Form.Select>
    </Form.Group>

        <div className="d-flex justify-content-end">
          <Button variant="secondary" className="me-2" onClick={() => setShowAssignModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAssignSupervisorToComplaint}>
            Assign
          </Button>
        </div>
      </Modal.Body>
    </Modal>

    </div>
  );
};

export default ManagerDashboard;