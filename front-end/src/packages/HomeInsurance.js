import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const covers = [
  {
    level: 'Basic',
    details: [
      'Fire, lightning, and explosion damage',
      'Basic burglary protection',
      'Temporary accommodation cover',
      'Loss of rent cover',
      'Emergency repairs',
      'Personal liability (limited)',
      'Covers main building only',
    ],
    price: '$100/year',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Extended burglary and theft cover',
      'Water damage protection',
      'Covers outbuildings and garages',
      'Alternative accommodation (extended)',
      'Personal liability (standard)',
      'Covers contents up to $5,000',
    ],
    price: '$250/year',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'Accidental damage cover',
      'Personal liability (premium)',
      'Covers contents up to $20,000',
      'Home emergency assistance',
      'Legal expenses cover',
      'Worldwide personal possessions',
    ],
    price: '$400/year',
  },
];

function HomeInsurance() {
  return (
    <div className="container py-5">
      <h2 className="text-primary fw-bold mb-4 text-center">Home Insurance Packages</h2>
      <div className="row g-4 justify-content-center">
        {covers.map((cover) => (
          <div className="col-md-4" key={cover.level}>
            <div className="card h-100 border-primary">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-primary fw-bold fs-4">{cover.level} Cover</h5>
                <ul className="card-text flex-grow-1">
                  {cover.details.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
                <div className="mt-3 d-flex flex-column align-items-center">
                  <span className="badge bg-primary fs-5 mb-2">{cover.price}</span>
                  <button className="btn btn-primary w-100">Pick</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeInsurance; 