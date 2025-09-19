import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
      <Link className="navbar-brand fw-bold text-primary" to="/home">INFINITY INSURANCE</Link>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <div className="d-flex align-items-center">
            <Link to="/contactUs" className="btn btn-primary">Contact Us</Link>
            <Link to="/faqs" className="btn btn-primary">FAQS</Link>
            <Link to="/about" className="btn btn-primary">About</Link>
            <Link to="/login" className="btn btn-light">GET STARTED</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar; 