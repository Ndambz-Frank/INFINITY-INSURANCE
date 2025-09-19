import React from 'react';
import Navbar3 from '../components/Navbar3';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

const covers = [
  {
    level: 'Basic',
    details: [
      'Crop loss due to fire',
      'Natural disaster protection',
      'Basic pest and disease cover',
      'Limited drought cover',
      'Farmer training access',
      'Affordable premiums',
      'Covers main crop only',
    ],
    price: 'KSH 12,000/year',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Full pest and disease protection',
      'Flood and excess rain cover',
      'Covers multiple crops',
      'Market price fluctuation cover',
      'Input subsidy support',
      '24/7 farmer helpline',
    ],
    price: 'KSH 22,500/year',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'Export market loss cover',
      'Comprehensive drought cover',
      'Personalized agronomy advice',
      'Farm equipment insurance',
      'Income replacement',
      'Priority claim processing',
    ],
    price: 'KSH 37,500/year',
  },
];

function Horti() {
  const { getPicked, togglePick } = usePackageContext();
  const picked = getPicked('Horti');

  return (
    <div>
      <Navbar3 />
      <div className="container py-5">
        <h2 className="text-primary fw-bold mb-4 text-center">Horti Insurance Packages</h2>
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
                      onClick={() => togglePick('Horti', { ...cover })}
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

export default Horti; 