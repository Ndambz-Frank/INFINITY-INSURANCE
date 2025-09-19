import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

const reviews = [
  {
    name: 'Ava Thompson',
    review: 'INFINITY INSURANCE gave me peace of mind. Their health cover was there for me when I needed it most. Highly recommended!',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Liam Patel',
    review: 'The motor vehicle insurance process was smooth and efficient. I felt supported every step of the way.',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Sophia Kim',
    review: 'I never realized how important home insurance was until I needed it. INFINITY INSURANCE made the claims process easy and stress-free.',
    photo: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    name: 'Noah Garcia',
    review: 'Their customer service is top-notch. The business insurance package helped my company recover from an unexpected event.',
    photo: 'https://randomuser.me/api/portraits/men/41.jpg',
  },
  {
    name: 'Emily Zhang',
    review: 'Travel insurance from INFINITY INSURANCE made my trip worry-free. Quick claims and great support!',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'Mason Dubois',
    review: 'I appreciate the transparency and affordable premiums. Highly recommend their life insurance plans.',
    photo: 'https://randomuser.me/api/portraits/men/36.jpg',
  },
  {
    name: 'Olivia Rossi',
    review: 'The academic insurance package helped my family during a tough time. Thank you, INFINITY INSURANCE!',
    photo: 'https://randomuser.me/api/portraits/women/22.jpg',
  },
  {
    name: 'Ethan Müller',
    review: 'Excellent horticultural insurance options. My farm is now protected against unexpected losses.',
    photo: 'https://randomuser.me/api/portraits/men/55.jpg',
  },
];

function Dashboard() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container py-5 flex-grow-1">
        <hr />
        <h2 className="text-primary fw-bold mb-4 text-center">Welcome to INFINITY INSURANCE</h2>
        <hr />
        <p className="fs-5 text-center mb-5">
          Insurance is a vital part of financial planning. It protects you, your loved ones, and your assets from unexpected events. With the right insurance, you can face the future with confidence, knowing you are covered against life's uncertainties. At INFINITY INSURANCE, we are committed to providing comprehensive, affordable, and reliable insurance solutions tailored to your needs.
        </p>
        <hr />
        <h4 className="text-primary fw-bold mb-4 text-center">What Our Clients Say</h4>
        <hr />
        <div className="row g-4 justify-content-center">
          {reviews.map((r) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex" key={r.name}>
              <div className="card border-primary w-100">
                <div className="card-body d-flex flex-column align-items-center">
                  <img src={r.photo} alt={r.name} className="rounded-circle mb-3" style={{width: '80px', height: '80px', objectFit: 'cover', border: '3px solid #0d6efd'}} />
                  <h5 className="card-title text-primary fw-bold">{r.name}</h5>
                  <p className="card-text text-center">"{r.review}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      <hr />
      </div>
      <Footer />
    </div>
  );
}

export default Dashboard; 