import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

function Navbar7() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-white" to="/adminDashboard">
          INFINITY INSURANCE
        </Link>
        <div className="d-flex ms-auto">
          <Link to="/" className="btn btn-light fw-bold">
            LOG OUT
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar7; 