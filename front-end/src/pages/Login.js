// Import necessary modules and components
import React, { useState } from 'react';
import Navbar2 from '../components/Navbar2';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  // State variables to store user input for email and password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // useNavigate hook for programmatic navigation
  const navigate = useNavigate();

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    // Send POST request to backend for login
    axios.post('http://localhost:3001/login', { email, password })
      .then(result => {
        console.log(result)
        // If login is successful, navigation takes a user to the home page
          navigate('/home');
      })
      // Log any errors
      .catch(error => console.log(error));
  };


  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar2 />
      <div className="container d-flex flex-column justify-content-center align-items-center flex-grow-1">
        <div className="w-100" style={{ maxWidth: '400px', marginTop: '60px' }}>
          <h2 className="text-center mb-4 text-primary fw-bold">Login</h2>
          {/* Login form */}
          <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-white">
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input 
                type="email" 
                className="form-control" 
                id="email" 
                placeholder="Enter email" 
                required 
                onChange={(e) => setEmail(e.target.value)} // Update email state on change
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input 
                type="password" 
                className="form-control" 
                id="password" 
                placeholder="Password" 
                required 
                onChange={(e) => setPassword(e.target.value)} // Update password state on change
              />
            </div>
            <button type='submit' className="btn btn-danger w-100">
              Login
            </button>
          </form>
          <div className="text-center mt-3">
            {/* Link to registration page if user doesn't have an account */}
            Don't have an account?{' '}
            <Link to="/register" className="text-primary fw-bold" style={{ textDecoration: 'underline', cursor: 'pointer' }}>
              Register
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
