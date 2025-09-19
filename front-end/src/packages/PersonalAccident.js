import React from 'react';
import Navbar3 from '../components/Navbar3';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

const covers = [
  {
    level: 'Basic',
    details: [
      'Accidental death cover',
      'Permanent disability cover',
      'Medical expenses (limited)',
      'Ambulance services',
      'Covers main policyholder',
      'Affordable premiums',
      '24/7 claim support',
    ],
    price: 'KSH 6,000/year',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Extended medical expenses',
      'Covers spouse and children',
      'Temporary total disability',
      'Funeral expense cover',
      'Accidental hospitalization',
      'Income replacement',
    ],
    price: 'KSH 13,500/year',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'Worldwide coverage',
      'No claim bonus',
      'Priority claim processing',
      'Personal accident for all family',
      'Rehabilitation expenses',
      'Legal expenses cover',
    ],
    price: 'KSH 24,000/year',
  },
];

function PersonalAccident() {
  const { getPicked, togglePick } = usePackageContext();
  const picked = getPicked('PersonalAccident');

  return (
    <div>
      <Navbar3 />
      <div className="container py-5">
        <h2 className="text-primary fw-bold mb-4 text-center">Personal Accident Cover Insurance Packages</h2>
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
                      onClick={() => togglePick('PersonalAccident', { ...cover })}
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

export default PersonalAccident; 