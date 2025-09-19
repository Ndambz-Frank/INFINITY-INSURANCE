import React from 'react';
import Navbar3 from '../components/Navbar3';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

const covers = [
  {
    level: 'Basic',
    details: [
      'Third-party liability',
      'Fire protection',
      'Windscreen cover',
      'Towing after accident',
      'Accident emergency response',
      'Legal fee cover',
      'Personal accident for driver',
    ],
    price: 'KSH 22,500/year',
  },
  {
    level: 'Standard',
    details: [
      'All Basic cover benefits',
      'Theft protection',
      'Roadside assistance',
      'Replacement car during repair',
      'Flood and natural disaster cover',
      'Passenger liability',
      'Key replacement',
    ],
    price: 'KSH 45,000/year',
  },
  {
    level: 'Premium',
    details: [
      'All Standard cover benefits',
      'Comprehensive accident cover',
      'No claim bonus protection',
      'Worldwide cover',
      'Zero depreciation',
      'Personal accident for all occupants',
      '24/7 customer support',
    ],
    price: 'KSH 75,000/year',
  },
];

function MotorVehicle() {
  const { getPicked, togglePick } = usePackageContext();
  const picked = getPicked('MotorVehicle');

  return (
    <div>
      <Navbar3 />
      <div className="container py-5">
        <h2 className="text-primary fw-bold mb-4 text-center">Motor Vehicle Insurance Packages</h2>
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
                      onClick={() => togglePick('MotorVehicle', { ...cover })}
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

export default MotorVehicle; 