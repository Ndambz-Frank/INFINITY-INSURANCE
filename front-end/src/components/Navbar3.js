import React from 'react';
import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from './PackageContext';

function Navbar3() {
  const { getPickedCount } = usePackageContext();
  const cartCount = getPickedCount();

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/home" className="fw-bold text-primary">INFINITY INSURANCE</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/home">Home</Nav.Link>
            <NavDropdown title="Packages" id="packagesDropdown">
              <NavDropdown.Item as={Link} to="/academic">Academic</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/aviation">Aviation</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/business">Business</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/health">Health</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/home-insurance">Home</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/horti">Horti</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/life">Life</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/motor-vehicle">Motor Vehicle</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/personal-accident">Personal Accident</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/travel">Travel</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link as={Link} to="/cart" className="position-relative">
              <i className="fas fa-shopping-cart"></i>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.6rem' }}>
                  {cartCount}
                </span>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbar3; 