import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';
import Navbar5 from '../components/Navbar5';
import Footer from '../components/Footer';
import axios from 'axios';

function Admin() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar5 />
      <div className="container d-flex flex-column justify-content-center align-items-center flex-grow-1">
        <div className="w-100 mb-5" style={{ maxWidth: '400px', marginTop: '60px' }}>
          <h2 className="text-center mb-4 text-primary fw-bold">Admin Login</h2>
          <form className="border p-4 rounded shadow-sm bg-white">
            <div className="mb-3">
              <label className="form-label"><b>Employment Number</b></label>
              <input 
                type="text" 
                className="form-control" 
                id="employmentNumber" 
                placeholder="Enter employment number" 
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label"><b>Password</b></label>
              <input 
                type="password" 
                className="form-control" 
                id="password" 
                placeholder="Password" 
                required
              />
            </div>
            <Link to="/adminDashboard" className="btn btn-primary w-100">Admin Login</Link>
          </form>
          <div className="text-center mt-3">
            Not an admin?{' '}
            <Link to="/login" className="text-primary fw-bold" style={{ textDecoration: 'underline', cursor: 'pointer' }}>
              User Login
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Admin;
