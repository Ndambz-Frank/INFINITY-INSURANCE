import React from 'react';
import Navbar2 from '../components/Navbar2';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function ContactUs() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar2 />
      <div className="container py-5 flex-grow-1">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <h1 className="display-5 fw-bold text-primary mb-3">Contact Us</h1>
            <p className="lead text-muted mb-4">
              We'd love to hear from you! Whether you have a question about our services, need support, or just want to say hello, our team is ready to answer all your questions.
            </p>
          </div>
        </div>
        <div className="row g-5">
          {/* Contact Form */}
          <div className="col-lg-6">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h4 className="mb-4 text-primary">Send Us a Message</h4>
                <form>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" placeholder="Your Name" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" placeholder="you@example.com" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="subject" className="form-label">Subject</label>
                    <input type="text" className="form-control" id="subject" placeholder="Subject" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea className="form-control" id="message" rows="5" placeholder="Type your message here..."></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-100" disabled>Send Message</button>
                  <div className="form-text text-center mt-2">(Form is not functional in this demo)</div>
                </form>
              </div>
            </div>
          </div>
          {/* Contact Info & Map */}
          <div className="col-lg-6">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body p-4">
                <h4 className="mb-3 text-primary">Contact Information</h4>
                <ul className="list-unstyled mb-4">
                  <li className="mb-2"><i className="bi bi-geo-alt-fill text-primary me-2"></i> 123 Infinity Avenue, Nairobi, Kenya</li>
                  <li className="mb-2"><i className="bi bi-envelope-fill text-primary me-2"></i> info@infinityinsurance.com</li>
                  <li className="mb-2"><i className="bi bi-telephone-fill text-primary me-2"></i> +254 700 000 000</li>
                  <li><i className="bi bi-clock-fill text-primary me-2"></i> Mon - Fri: 8:00am - 5:00pm</li>
                </ul>
                <h5 className="mb-2 text-secondary">Follow Us</h5>
                <div className="d-flex gap-3">
                  <a href="#" className="text-primary fs-4"><i className="bi bi-facebook"></i></a>
                  <a href="#" className="text-info fs-4"><i className="bi bi-twitter"></i></a>
                  <a href="#" className="text-danger fs-4"><i className="bi bi-instagram"></i></a>
                  <a href="#" className="text-dark fs-4"><i className="bi bi-linkedin"></i></a>
                </div>
              </div>
            </div>
            {/* Map Placeholder */}
            <div className="card shadow-sm border-0">
              <div className="card-body p-0">
                <div className="ratio ratio-16x9 rounded" style={{ background: '#e9ecef' }}>
                  <div className="d-flex justify-content-center align-items-center h-100 w-100">
                    <span className="text-muted">[Google Map Placeholder]</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ContactUs;
