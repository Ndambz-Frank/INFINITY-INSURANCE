import React from 'react';
import Navbar3 from '../components/Navbar3';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

const covers = [
  {
    level: 'Basic',
    details: [
      'Aircraft hull cover',
      'Third-party liability',
      'Pilot personal accident',
      'Ground risk (taxiing)',
      'Hangar damage cover',
      'Fire and theft protection',
      'Limited passenger liability',
    ],
    price: 'KSH 150,000/year',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Full passenger liability',
      'In-flight risk cover',
      'Crew personal accident',
      'Spare parts cover',
      'Loss of license cover',
      'Extended ground risk',
    ],
    price: 'KSH 300,000/year',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'War and terrorism risk',
      'Worldwide coverage',
      'Hijack and ransom cover',
      'Loss of use cover',
      'Legal expenses',
      'Priority claim service',
    ],
    price: 'KSH 525,000/year',
  },
];

function Aviation() {
  const { getPicked, togglePick } = usePackageContext();
  const picked = getPicked('Aviation');

  return (
    <div>
      <Navbar3 />
      <div className="container py-5">
        <h2 className="text-primary fw-bold mb-4 text-center">Aviation Insurance Packages</h2>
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
                      onClick={() => togglePick('Aviation', { ...cover })}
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

export default Aviation; 