import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function Navbar4() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-white" to="/home">INFINITY INSURANCE</Link>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <div className="d-flex align-items-center">
            <Link to="/login" className="btn">LOGIN</Link>
            <Link to="/admin" className="btn">ADMIN LOGIN</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar4;