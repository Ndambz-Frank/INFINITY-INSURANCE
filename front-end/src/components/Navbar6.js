import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Link } from 'react-router-dom';

function Navbar6() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
      <Link className="navbar-brand fw-bold text-primary" to="/home">INFINITY INSURANCE</Link>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
        </div>
      </div>
    </nav>
  );
}

export default Navbar6; 