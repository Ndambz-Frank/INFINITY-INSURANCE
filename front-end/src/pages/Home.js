import React from 'react';
import Navbar3 from '../components/Navbar3';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const packages = [
  {
    name: 'Academic',
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=400&q=80',
    description: 'Secure your child’s education with our comprehensive academic insurance plans.',
    link: '/academic',
  },
  {
    name: 'Aviation',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    description: 'Protect your aviation assets and crew with tailored aviation insurance.',
    link: '/aviation',
  },
  {
    name: 'Business',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80',
    description: 'Comprehensive business insurance for all types of enterprises.',
    link: '/business',
  },
  {
    name: 'Health',
    image: 'https://images.unsplash.com/photo-1511174511562-5f97f4f4b3c4?auto=format&fit=crop&w=400&q=80',
    description: 'Health insurance that covers you and your loved ones in times of need.',
    link: '/health',
  },
  {
    name: 'Home',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=400&q=80',
    description: 'Protect your home and belongings from unexpected events.',
    link: '/home-insurance',
  },
  {
    name: 'Horti',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=80',
    description: 'Specialized horticultural insurance for your farm and crops.',
    link: '/horti',
  },
  {
    name: 'Life',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    description: 'Life insurance plans to secure your family’s future.',
    link: '/life',
  },
  {
    name: 'Motor Vehicle',
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80',
    description: 'Motor vehicle insurance for all types of vehicles and drivers.',
    link: '/motor-vehicle',
  },
  {
    name: 'Personal Accident',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    description: 'Personal accident insurance for peace of mind in case of injury.',
    link: '/personal-accident',
  },
  {
    name: 'Travel',
    image: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80',
    description: 'Travel insurance for safe and worry-free journeys.',
    link: '/travel',
  },
];

function Home() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar3 />
      <div className="container py-5 flex-grow-1">
        <h2 className="text-primary fw-bold mb-4 text-center">Our Insurance Packages</h2>
        <div className="row g-4 justify-content-center">
          {packages.map((pkg) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex" key={pkg.name}>
              <div className="card border-primary w-100 h-100">
                <img src={pkg.image} alt={pkg.name} className="card-img-top" style={{height: '180px', objectFit: 'cover'}} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-primary fw-bold">{pkg.name}</h5>
                  <p className="card-text flex-grow-1">{pkg.description}</p>
                  <Link to={pkg.link} className="btn btn-outline-primary mt-2">Read More</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Home;
