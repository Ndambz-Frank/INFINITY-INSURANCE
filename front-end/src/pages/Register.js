// Import necessary modules and components
import React, { useState } from 'react';
import Navbar4 from '../components/Navbar4';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  // State variables to store user input for registration fields
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  // useNavigate hook for programmatic navigation
  const navigate = useNavigate();

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    // Send POST request to backend for registration
    axios.post('http://localhost:3001/register', { fullName, age, email, address, password })
      .then(result => {
        console.log(result)
        // On successful registration, navigate to login page
        navigate('/login');
      })
      // Log any errors
      .catch(error => console.log(error));
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar4 />
      <div className="container d-flex flex-column justify-content-center align-items-center flex-grow-1">
        <div className="w-100 mb-5" style={{ maxWidth: '450px', marginTop: '60px' }}>
          <h2 className="text-center mb-4 text-primary fw-bold">Register</h2>
          {/* Registration form */}
          <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-white">
            <div className="mb-3">
              <label htmlFor="fullName" className="form-label"><b>Full Names</b></label>
              <input 
                type="text" 
                className="form-control" 
                id="fullName" 
                placeholder="Enter your full names" 
                required 
                onChange={(e) => setFullName(e.target.value)} // Update fullName state on change
              />
            </div>
            <div className="mb-3">
              <label htmlFor="age" className="form-label"><b>Age</b></label>
              <input 
                type="number" 
                className="form-control" 
                id="age" 
                placeholder="Enter your age" 
                required
                onChange={(e) => setAge(e.target.value)} // Update age state on change
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label"><b>Email</b></label>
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
              <label htmlFor="address" className="form-label"><b>Address</b></label>
              <input 
                type="text" 
                className="form-control" 
                id="address" 
                placeholder="Enter your address" 
                required
                onChange={(e) => setAddress(e.target.value)} // Update address state on change
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label"><b>Create Password</b></label>
              <input 
                type="password" 
                className="form-control" 
                id="password" 
                placeholder="Create a password" 
                required 
                onChange={(e) => setPassword(e.target.value)} // Update password state on change
              />
            </div>
            {/* <Link to="" className="btn btn-primary w-100">Register</Link> */}
            <button type="submit" className="btn btn-primary w-100">
              Register
            </button>
          </form>
          <div className="text-center mt-3">
            {/* Link to login page if user already has an account */}
            Already have an account?{' '}
            <Link to="/login" className="text-primary fw-bold" style={{ textDecoration: 'underline', cursor: 'pointer' }}>
              Login
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Register;
