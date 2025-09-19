import React from 'react';
import Navbar3 from '../components/Navbar3';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

const covers = [
  {
    level: 'Basic',
    details: [
      'General outpatient visits',
      'Basic hospitalization',
      'Generic medication',
      'Annual health check-up',
      'Emergency ambulance services',
      'Basic maternity cover',
      'Access to partner clinics',
    ],
    price: 'KSH 30,000/year',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Specialist consultations',
      'Branded medication',
      'Enhanced maternity cover',
      'Dental and optical cover',
      'Chronic illness management',
      'Wider hospital network',
    ],
    price: 'KSH 60,000/year',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'International emergency cover',
      'Private room during hospitalization',
      'Comprehensive dental and optical',
      'Wellness and fitness programs',
      'Personal health advisor',
      'No co-payment on claims',
    ],
    price: 'KSH 105,000/year',
  },
];

function Health() {
  const { getPicked, togglePick } = usePackageContext();
  const picked = getPicked('Health');

  return (
    <div>
      <Navbar3 />
      <div className="container py-5">
        <img
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?auto=format&fit=crop&w=600&q=80"
          alt="Health Insurance"
          className="d-block mx-auto rounded mb-4 shadow"
          style={{ maxWidth: '350px', height: 'auto' }}
        />
        <h2 className="text-primary fw-bold mb-4 text-center">Health Insurance Packages</h2>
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
                      onClick={() => togglePick('Health', { ...cover })}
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

export default Health; 