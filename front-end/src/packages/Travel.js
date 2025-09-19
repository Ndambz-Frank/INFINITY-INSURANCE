import React from 'react';
import Navbar3 from '../components/Navbar3';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

const covers = [
  {
    level: 'Basic',
    details: [
      'Medical emergencies cover',
      'Trip cancellation protection',
      'Lost passport assistance',
      'Emergency evacuation',
      '24/7 travel assistance',
      'Personal accident cover',
      'Covers single trip only',
    ],
    price: 'KSH 7,500/trip',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Lost luggage cover',
      'Travel delay compensation',
      'Missed connection cover',
      'Multi-trip cover',
      'Personal liability',
      'Covers family members',
    ],
    price: 'KSH 15,000/trip',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'Worldwide coverage',
      'High-value item cover',
      'Adventure sports cover',
      'Cancel for any reason',
      'Concierge services',
      'Priority claim processing',
    ],
    price: 'KSH 27,000/trip',
  },
];

function Travel() {
  const { getPicked, togglePick } = usePackageContext();
  const picked = getPicked('Travel');

  return (
    <div>
      <Navbar3 />
      <div className="container py-5">
        <h2 className="text-primary fw-bold mb-4 text-center">Travel Insurance Packages</h2>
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
                    <button
                      className={`btn w-100 ${picked && picked.level === cover.level ? 'btn-success' : 'btn-primary'}`}
                      onClick={() => togglePick('Travel', { ...cover })}
                    >
                      {picked && picked.level === cover.level ? 'Picked (Click to Unpick)' : 'Pick'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Travel; 