import React from 'react';
import Navbar3 from '../components/Navbar3';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

const covers = [
  {
    level: 'Basic',
    details: [
      'Fire and theft for business premises',
      'Basic public liability',
      'Equipment breakdown (limited)',
      'Stock protection (limited)',
      'Temporary relocation cover',
      'Emergency repairs',
      'Covers main office only',
    ],
    price: 'KSH 37,500/year',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Extended public liability',
      'Full equipment breakdown',
      'Business interruption cover',
      'Employee dishonesty cover',
      'Legal expenses',
      'Covers multiple locations',
    ],
    price: 'KSH 75,000/year',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'Cyber risk protection',
      'Directors & officers liability',
      'Worldwide business travel cover',
      'Product liability',
      'Loss of data cover',
      'Priority claim processing',
    ],
    price: 'KSH 135,000/year',
  },
];

function Business() {
  const { getPicked, togglePick } = usePackageContext();
  const picked = getPicked('Business');

  return (
    <div>
      <Navbar3 />
      <div className="container py-5">
        <h2 className="text-primary fw-bold mb-4 text-center">Business Insurance Packages</h2>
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
                      onClick={() => togglePick('Business', { ...cover })}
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

export default Business; 