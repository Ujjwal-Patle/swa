import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import {
  Container, Row, Col, Card, Table, Spinner, Button, Modal, Form,
  Navbar, Nav, Badge, Alert
} from 'react-bootstrap';
import { 
  FaEye, FaCommentDots, FaPlusCircle, FaSignOutAlt, FaListAlt, 
  FaHistory, FaSearch, FaHome, FaClipboardList, FaCheckCircle, FaUpload
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import './ReporterDashboard.css';

const API_BASE = 'http://localhost:8080';

const ReporterDashboard = () => {
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState('');
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true); // list loading
  const [activeTab, setActiveTab] = useState('dashboard');

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showTrackingModal, setShowTrackingModal] = useState(false);
  const [showAddImageModal, setShowAddImageModal] = useState(false);

  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const indianStates = [
    'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'
  ];

  // Create form (JSON only)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    city: '',
    region: '',
    locationLat: '',
    locationLong: ''
  });
  const [createImageFile, setCreateImageFile] = useState(null); // optional immediate upload
  const [submittingCreate, setSubmittingCreate] = useState(false);

  // Geolocation flags
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [locationSet, setLocationSet] = useState(false);

  // Add/Update image (later)
  const [laterImageFile, setLaterImageFile] = useState(null);
  const [uploadingLaterImage, setUploadingLaterImage] = useState(false);

  // Replace image from Detail modal
  const [replaceImageFile, setReplaceImageFile] = useState(null);
  const [uploadingReplaceImage, setUploadingReplaceImage] = useState(false);

  // Feedback + tracking
  const [feedback, setFeedback] = useState({ rating: '', comment: '' });
  const [trackingToken, setTrackingToken] = useState('');
  const [trackingResult, setTrackingResult] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = '/login'; return; }

    try {
      const decoded = jwtDecode(token);
      const userEmail = decoded.sub;
      const userId    = decoded.userId;
      const authorities = decoded.authorities;
      const userRole = authorities?.[0] || null;

      setUserName(userEmail);
      setUser({ email: userEmail, userId, role: userRole });

      fetchComplaints(token, userId);
    } catch (err) {
      console.error('Invalid token:', err);
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
  }, []);

  // Reset location check when opening create modal
  useEffect(() => {
    if (showCreateModal) {
      setLocationSet(!!(formData.locationLat && formData.locationLong));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCreateModal]);

  const authHeaders = () => {
    const token = localStorage.getItem('token');
    return { Authorization: `Bearer ${token}` };
  };

  // Fetch complaints for this user
  const fetchComplaints = async (token, userId) => {
    try {
      const res = await axios.get(`${API_BASE}/api/complaint/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setComplaints(res.data || []);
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

  // === Geolocation handler (moved OUTSIDE create handler) ===
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by this browser.');
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData(prev => ({
          ...prev,
          locationLat: position.coords.latitude,
          locationLong: position.coords.longitude,
        }));
        setLocationSet(true);
        setIsGettingLocation(false);
        toast.success('Location fetched from device GPS!');
      },
      (error) => {
        setIsGettingLocation(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            toast.error('Location access denied. Please allow location access.');
            break;
          case error.POSITION_UNAVAILABLE:
            toast.error('Location information unavailable.');
            break;
          case error.TIMEOUT:
            toast.error('Location request timed out.');
            break;
          default:
            toast.error('Unable to fetch location.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  };

  // Create complaint via JSON, then optionally upload an image
  const handleCreateComplaint = async (e) => {
    e.preventDefault();
    if (!user?.userId) {
      toast.error('Invalid session. Please log in again.');
      return;
    }

    try {
      setSubmittingCreate(true);

      // 1) Create JSON complaint
      const jsonPayload = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        city: formData.city,
        region: formData.region,
        locationLat: formData.locationLat || null,
        locationLong: formData.locationLong || null
      };

      const createRes = await axios.post(
        `${API_BASE}/api/complaint/create`,
        jsonPayload,
        {
          headers: { ...authHeaders(), 'Content-Type': 'application/json' },
          params: { reporterId: user.userId } // @RequestParam Long reporterId
        }
      );

      const created = createRes.data;

      // 2) If a file was selected, immediately upload it to add-image
      if (createImageFile) {
        const fd = new FormData();
        fd.append('image', createImageFile); // must match @RequestPart("image")

        await axios.post(
          `${API_BASE}/api/complaint/${created.id}/add-image`,
          fd,
          { headers: { ...authHeaders(), 'Content-Type': 'multipart/form-data' } }
        );
      }

      toast.success('Complaint created successfully!');
      setShowCreateModal(false);
      setFormData({
        title: '',
        description: '',
        category: '',
        city: '',
        region: '',
        locationLat: '',
        locationLong: ''
      });
      setCreateImageFile(null);

      // refresh
      const token = localStorage.getItem('token');
      await fetchComplaints(token, user.userId);
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || err?.response?.data || 'Failed to create complaint';
      toast.error(String(msg));
    } finally {
      setSubmittingCreate(false);
    }
  };

  // Upload image later for a selected complaint
  const handleUploadLaterImage = async () => {
    if (!selectedComplaint?.id) return;
    if (!laterImageFile) {
      toast.warn('Please choose an image.');
      return;
    }

    try {
      setUploadingLaterImage(true);
      const fd = new FormData();
      fd.append('image', laterImageFile);

      await axios.post(
        `${API_BASE}/api/complaint/${selectedComplaint.id}/add-image`,
        fd,
        { headers: { ...authHeaders(), 'Content-Type': 'multipart/form-data' } }
      );

      toast.success('Image uploaded.');
      setShowAddImageModal(false);
      setLaterImageFile(null);

      // refresh
      const token = localStorage.getItem('token');
      await fetchComplaints(token, user.userId);

      // Re-sync detail modal if it's open for the same complaint
      if (showDetailModal) {
        const fresh = (complaints.find(c => c.id === selectedComplaint.id) || selectedComplaint);
        setSelectedComplaint(fresh);
      }
    } catch (err) {
      console.error(err);
      const msg = err?.response?.data?.message || err?.response?.data || 'Failed to upload image';
      toast.error(String(msg));
    } finally {
      setUploadingLaterImage(false);
    }
  };

  // Replace (or add) image from Details modal
  const handleReplaceImage = async () => {
    if (!selectedComplaint?.id) return;
    if (!replaceImageFile) {
      toast.warn('Please choose an image.');
      return;
    }
    try {
      setUploadingReplaceImage(true);
      const fd = new FormData();
      fd.append('image', replaceImageFile); // @RequestPart("image")

      await axios.post(
        `${API_BASE}/api/complaint/${selectedComplaint.id}/add-image`,
        fd,
        { headers: { ...authHeaders(), 'Content-Type': 'multipart/form-data' } }
      );

      toast.success('Image updated.');
      setReplaceImageFile(null);

      // Refresh list + refresh selected complaint view
      const token = localStorage.getItem('token');
      await fetchComplaints(token, user.userId);
      const updated = complaints.find(c => c.id === selectedComplaint.id);
      if (updated) setSelectedComplaint(updated);
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data || 'Failed to update image';
      toast.error(String(msg));
    } finally {
      setUploadingReplaceImage(false);
    }
  };

  // Feedback & tracking
  const handleFeedbackSubmit = async () => {
    try {
      const payload = {
        complaintId: selectedComplaint.id,
        volunteerId: selectedComplaint.assignedTo,
        rating: parseInt(feedback.rating),
        comment: feedback.comment
      };
      await axios.post(`${API_BASE}/feedback/create`, payload, {
        headers: authHeaders()
      });
      toast.success('Feedback submitted successfully!');
      setShowFeedbackModal(false);
      setFeedback({ rating: '', comment: '' });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to submit feedback');
    }
  };

  const handleTrackComplaint = async () => {
    try {
      const res = await axios.get(`${API_BASE}/tokens/${trackingToken}`);
      setTrackingResult(res.data);
    } catch (err) {
      toast.error('Complaint not found with this token');
      setTrackingResult(null);
    }
  };

  const statusCounts = complaints.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, { PENDING: 0, IN_PROGRESS: 0, RESOLVED: 0, REJECTED: 0 });

  const resolvedComplaints = complaints.filter(c => c.status === 'RESOLVED');

  const renderDashboard = () => (
    <div>
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card className="text-center border-success h-100">
            <Card.Body>
              <Card.Title className="text-success"><FaClipboardList size={24} /></Card.Title>
              <Card.Text className="fs-4 fw-bold text-success">{complaints.length}</Card.Text>
              <Card.Text className="text-muted">Total Complaints</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center border-warning h-100">
            <Card.Body>
              <Card.Title className="text-warning"><FaHistory size={24} /></Card.Title>
              <Card.Text className="fs-4 fw-bold text-warning">{statusCounts.PENDING}</Card.Text>
              <Card.Text className="text-muted">Pending</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center border-info h-100">
            <Card.Body>
              <Card.Title className="text-info"><FaHistory size={24} /></Card.Title>
              <Card.Text className="fs-4 fw-bold text-info">{statusCounts.IN_PROGRESS}</Card.Text>
              <Card.Text className="text-muted">In Progress</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center border-success h-100">
            <Card.Body>
              <Card.Title className="text-success"><FaCheckCircle size={24} /></Card.Title>
              <Card.Text className="fs-4 fw-bold text-success">{statusCounts.RESOLVED}</Card.Text>
              <Card.Text className="text-muted">Resolved</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={8}>
          <Card className="border-success">
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">Recent Complaints</h5>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center py-4"><Spinner animation="border" variant="success" /></div>
              ) : complaints.length === 0 ? (
                <Alert variant="info">No complaints found. Create your first complaint!</Alert>
              ) : (
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.slice(0, 5).map(complaint => (
                      <tr key={complaint.id}>
                        <td>{complaint.title}</td>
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
                            variant="outline-success"
                            size="sm"
                            onClick={() => { setSelectedComplaint(complaint); setShowDetailModal(true); }}
                          >
                            <FaEye />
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
        <Col md={4}>
          <Card className="border-success">
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="success" onClick={() => setShowCreateModal(true)}>
                  <FaPlusCircle className="me-2" />
                  Create New Complaint
                </Button>
                <Button variant="outline-success" onClick={() => setShowTrackingModal(true)}>
                  <FaSearch className="me-2" />
                  Track Complaint
                </Button>
                <Button variant="outline-success" onClick={() => setActiveTab('all-complaints')}>
                  <FaListAlt className="me-2" />
                  View All Complaints
                </Button>
                <Button variant="outline-success" onClick={() => setActiveTab('resolved')}>
                  <FaCheckCircle className="me-2" />
                  Past Cases Solved
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );

  const renderAllComplaints = () => (
    <Card className="border-success">
      <Card.Header className="bg-success text-white">
        <h5 className="mb-0">All Complaints</h5>
      </Card.Header>
      <Card.Body>
        {loading ? (
          <div className="text-center py-4"><Spinner animation="border" variant="success" /></div>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>City</th>
                <th>Status</th>
                <th>Token</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map(complaint => (
                <tr key={complaint.id}>
                  <td>{complaint.title}</td>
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
                  <td><code>{complaint.token}</code></td>
                  <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                  <td className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => { setSelectedComplaint(complaint); setShowDetailModal(true); }}
                    >
                      <FaEye />
                    </Button>
                    <Button
                      variant="outline-success"
                      size="sm"
                      onClick={() => { setSelectedComplaint(complaint); setShowAddImageModal(true); }}
                    >
                      <FaUpload className="me-1" />
                      {complaint.imageUrl ? 'Update Image' : 'Add Image'}
                    </Button>
                    {complaint.status === 'RESOLVED' && (
                      <Button
                        variant="outline-success"
                        size="sm"
                        onClick={() => { setSelectedComplaint(complaint); setShowFeedbackModal(true); }}
                      >
                        <FaCommentDots />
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

  const renderResolvedComplaints = () => (
    <Card className="border-success">
      <Card.Header className="bg-success text-white">
        <h5 className="mb-0">Past Cases Solved</h5>
      </Card.Header>
      <Card.Body>
        {resolvedComplaints.length === 0 ? (
          <Alert variant="info">No resolved complaints found.</Alert>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Resolved Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {resolvedComplaints.map(complaint => (
                <tr key={complaint.id}>
                  <td>{complaint.title}</td>
                  <td>{complaint.category}</td>
                  <td>{new Date(complaint.updatedAt).toLocaleDateString()}</td>
                  <td>
                    <Button
                      variant="outline-success"
                      size="sm"
                      onClick={() => { setSelectedComplaint(complaint); setShowFeedbackModal(true); }}
                    >
                      <FaCommentDots className="me-1" />
                      Feedback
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

  return (
    <div className="reporter-dashboard">
      {/* Navbar */}
      <Navbar bg="success" variant="dark" expand="lg" className="shadow-sm">
        <Container fluid>
          <Navbar.Brand className="fw-bold">
            <FaHome className="me-2" />
            SwachhSeva
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar" />
          <Navbar.Collapse id="navbar">
            <Nav className="me-auto">
              <Nav.Link active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')}>Dashboard</Nav.Link>
              <Nav.Link active={activeTab === 'all-complaints'} onClick={() => setActiveTab('all-complaints')}>All Complaints</Nav.Link>
              <Nav.Link active={activeTab === 'resolved'} onClick={() => setActiveTab('resolved')}>Past Cases Solved</Nav.Link>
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
        {activeTab === 'all-complaints' && renderAllComplaints()}
        {activeTab === 'resolved' && renderResolvedComplaints()}
      </Container>

      {/* Create Complaint Modal (JSON + optional immediate file upload) */}
      <Modal show={showCreateModal} onHide={() => setShowCreateModal(false)} size="lg">
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Create New Complaint</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleCreateComplaint}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Title *</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category *</Form.Label>
                  <Form.Select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Garbage">Garbage</option>
                    <option value="Sewage">Sewage</option>
                    <option value="Street Cleaning">Street Cleaning</option>
                    <option value="Public Toilets">Public Toilets</option>
                    <option value="Drainage">Drainage</option>
                    <option value="Other">Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City *</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Region *</Form.Label>
                  <Form.Select
                    value={formData.region}
                    onChange={(e) => setFormData({...formData, region: e.target.value})}
                    required
                  >
                    <option value="">Select State/Union Territory</option>
                    {indianStates.map(state => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <div className="d-flex align-items-center gap-2">
                    <Button 
                      variant="outline-success" 
                      size="sm" 
                      onClick={handleUseMyLocation}
                      disabled={isGettingLocation}
                    >
                      {isGettingLocation ? (
                        <>
                          <Spinner animation="border" size="sm" className="me-2" />
                          Getting...
                        </>
                      ) : (
                        <>Set My Location</>
                      )}
                    </Button>
                    {locationSet && (
                      <small className="text-success">✓ Location set</small>
                    )}
                  </div>
                  {formData.locationLat && formData.locationLong && (
                    <div className="mt-2">
                      <small className="text-muted">
                        Lat: {formData.locationLat}, Long: {formData.locationLong}
                      </small>
                    </div>
                  )}
                </Form.Group>
              </Col>
            </Row>

            {/* Optional file picker for immediate upload after JSON create */}
            <Form.Group className="mb-3">
              <Form.Label>Image (Optional)</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => setCreateImageFile(e.target.files?.[0] || null)}
              />
              <Form.Text muted>
                You can also add/update an image later from the All Complaints table.
              </Form.Text>
            </Form.Group>

            <div className="d-grid">
              <Button type="submit" variant="success" disabled={submittingCreate}>
                {submittingCreate ? <Spinner animation="border" size="sm" className="me-2" /> : <FaPlusCircle className="me-2" />}
                Create Complaint
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Complaint Detail Modal (with replace image) */}
      <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)}>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Complaint Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedComplaint && (
            <div>
              <h6>Title</h6><p>{selectedComplaint.title}</p>
              <h6>Description</h6><p>{selectedComplaint.description}</p>
              <Row>
                <Col md={6}><h6>Category</h6><p>{selectedComplaint.category}</p></Col>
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
                <Col md={6}><h6>City</h6><p>{selectedComplaint.city}</p></Col>
                <Col md={6}><h6>Region</h6><p>{selectedComplaint.region}</p></Col>
              </Row>
              <h6>Tracking Token</h6><code>{selectedComplaint.token}</code>
              <h6>Created Date</h6><p>{new Date(selectedComplaint.createdAt).toLocaleString()}</p>

              {selectedComplaint.imageUrl && (
                <>
                  <h6>Image</h6>
                  <img
                    src={selectedComplaint.imageUrl}
                    alt="complaint"
                    style={{ maxWidth: '100%', borderRadius: 8 }}
                    className="mb-2"
                  />
                </>
              )}

              {/* Replace/Upload image directly from Details modal */}
              <div className="mt-2">
                <Form.Group className="mb-2">
                  <Form.Label>{selectedComplaint.imageUrl ? 'Replace Image' : 'Add Image'}</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={(e) => setReplaceImageFile(e.target.files?.[0] || null)}
                  />
                </Form.Group>
                <div className="d-grid">
                  <Button
                    variant="success"
                    onClick={handleReplaceImage}
                    disabled={uploadingReplaceImage}
                  >
                    {uploadingReplaceImage ? (
                      <Spinner animation="border" size="sm" className="me-2" />
                    ) : (
                      <FaUpload className="me-2" />
                    )}
                    {selectedComplaint.imageUrl ? 'Replace Image' : 'Upload Image'}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>

      {/* Feedback Modal */}
      <Modal show={showFeedbackModal} onHide={() => setShowFeedbackModal(false)}>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Submit Feedback</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Rating (1-5) *</Form.Label>
              <Form.Select
                value={feedback.rating}
                onChange={(e) => setFeedback({ ...feedback, rating: e.target.value })}
                required
              >
                <option value="">Select Rating</option>
                <option value="1">1 - Poor</option>
                <option value="2">2 - Fair</option>
                <option value="3">3 - Good</option>
                <option value="4">4 - Very Good</option>
                <option value="5">5 - Excellent</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={feedback.comment}
                onChange={(e) => setFeedback({ ...feedback, comment: e.target.value })}
                placeholder="Share your experience..."
              />
            </Form.Group>
            <div className="d-grid">
              <Button variant="success" onClick={handleFeedbackSubmit}>
                <FaCommentDots className="me-2" />
                Submit Feedback
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Tracking Modal */}
      <Modal show={showTrackingModal} onHide={() => setShowTrackingModal(false)}>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Track Complaint</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Enter Tracking Token</Form.Label>
            <Form.Control
              type="text"
              value={trackingToken}
              onChange={(e) => setTrackingToken(e.target.value)}
              placeholder="Enter complaint token"
            />
          </Form.Group>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={handleTrackComplaint}>
              <FaSearch className="me-2" />
              Track Complaint
            </Button>
          </div>

          {trackingResult && (
            <div className="mt-3">
              <h6>Complaint Details</h6>
              <p><strong>Title:</strong> {trackingResult.title}</p>
              <p><strong>Status:</strong>{' '}
                <Badge
                  bg={
                    trackingResult.status === 'RESOLVED' ? 'success' :
                    trackingResult.status === 'IN_PROGRESS' ? 'info' :
                    trackingResult.status === 'REJECTED' ? 'danger' : 'warning'
                  }
                  className="ms-2"
                >
                  {trackingResult.status}
                </Badge>
              </p>
              {trackingResult.statusHistory?.length > 0 && (
                <div>
                  <h6>Status History</h6>
                  {trackingResult.statusHistory.map((s, i) => (
                    <div key={i} className="border-start border-success ps-3 mb-2">
                      <strong>{s.status}</strong><br />
                      <small className="text-muted">{new Date(s.updatedAt).toLocaleString()}</small>
                      {s.notes && <p className="mb-0">{s.notes}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Modal.Body>
      </Modal>

      {/* Add/Update Image Modal (later) */}
      <Modal show={showAddImageModal} onHide={() => setShowAddImageModal(false)}>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Add/Update Image</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Choose image</Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              onChange={(e) => setLaterImageFile(e.target.files?.[0] || null)}
            />
          </Form.Group>
          <div className="d-grid">
            <Button variant="success" onClick={handleUploadLaterImage} disabled={uploadingLaterImage}>
              {uploadingLaterImage ? <Spinner animation="border" size="sm" className="me-2" /> : <FaUpload className="me-2" />}
              Upload
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ReporterDashboard;
