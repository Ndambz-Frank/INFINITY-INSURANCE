import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Footer() {
  return (
    <footer className="bg-primary text-white text-center py-4 mt-auto">
      <div className="container">
        <span className="fw-bold fs-5">&copy; {new Date().getFullYear()} INFINITY INSURANCE. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer; 