import React from 'react';
import Navbar3 from '../components/Navbar3';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

const covers = [
  {
    level: 'Basic',
    details: [
      'Fixed sum assured to beneficiaries',
      'Death benefit payout',
      'No medical exam required',
      'Guaranteed acceptance',
      '24/7 claim support',
      'Covers natural and accidental death',
      'Affordable premiums',
    ],
    price: 'KSH 18,000/year',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Critical illness benefit',
      'Disability benefit',
      'Flexible sum assured',
      'Funeral expense cover',
      'Family income benefit',
      'Accelerated payout option',
    ],
    price: 'KSH 45,000/year',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'Accidental death benefit',
      'Waiver of premium on disability',
      'Worldwide coverage',
      'Premium holiday option',
      'Personalized financial advice',
      'Loyalty bonus',
    ],
    price: 'KSH 90,000/year',
  },
];

function Life() {
  const { getPicked, togglePick } = usePackageContext();
  const picked = getPicked('Life');

  return (
    <div>
      <Navbar3 />
      <div className="container py-5">
        <h2 className="text-primary fw-bold mb-4 text-center">Life Insurance Packages</h2>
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
                      onClick={() => togglePick('Life', { ...cover })}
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

export default Life; 