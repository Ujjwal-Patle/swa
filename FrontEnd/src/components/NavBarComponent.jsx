import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NavbarComponent = () => {
  return (
    <Navbar bg="white" expand="lg" sticky="top" className="shadow-sm py-3">
      <Container>
        <Navbar.Brand href="#" className="fw-bold fs-4" style={{ color: '#2e7d32' }}>SwachhSeva</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar" />
        <Navbar.Collapse id="navbar">
          <Nav className="ms-auto">
            <Nav.Link href="#how" className="px-3">How it Works</Nav.Link>
            
            <Nav.Link href="#sanitation-awareness" className="px-3">Sanitation Awareness</Nav.Link>
            <Nav.Link href="#contact" className="px-3">Contact</Nav.Link>
            <Nav.Link as={Link} to="/about" className="px-3">
                      About
            </Nav.Link>


             <div className="d-flex ms-3">
              <Link to="/login" className="btn me-2" style={{ color: '#2e7d32', borderColor: '#2e7d32', borderWidth: '2px', borderStyle: 'solid', backgroundColor: 'transparent' }}>Login</Link>
              <Link to="/register" className="btn" style={{ color: '#fff', backgroundColor: '#2e7d32', borderColor: '#2e7d32' }}>Register</Link>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComponent;
