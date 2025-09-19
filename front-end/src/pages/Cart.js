import React, { useEffect } from 'react';
import Navbar3 from '../components/Navbar3';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';

function Cart() {
  const { getPickedArray, togglePick } = usePackageContext();
  const pickedPackages = getPickedArray();

  // Debug logging
  useEffect(() => {
    console.log('Cart: Component mounted with packages:', pickedPackages);
  }, [pickedPackages]);

  const handleRemove = (pkg) => {
    // Use togglePick to remove the package (pass the same cover data to toggle it off)
    togglePick(pkg.name, { level: pkg.level, price: pkg.price });
  };

  // Calculate total cost
  const calculateTotal = () => {
    return pickedPackages.reduce((total, pkg) => {
      // Extract numeric value from price string (e.g., "KSH 30,000/year" -> 30000)
      const priceMatch = pkg.price.match(/KSH\s*([\d,]+)/);
      if (priceMatch) {
        const priceValue = parseInt(priceMatch[1].replace(/,/g, ''));
        return total + priceValue;
      }
      return total;
    }, 0);
  };

  const totalCost = calculateTotal();

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar3 />
      <div className="container py-5 flex-grow-1">
        <h2 className="text-primary fw-bold mb-4 text-center">Your Selected Packages</h2>
        {pickedPackages.length === 0 ? (
          <div className="text-center py-5">
            <div className="mb-4">
              <i className="fas fa-shopping-cart text-muted" style={{ fontSize: '4rem' }}></i>
            </div>
            <h4 className="text-muted">Your cart is empty</h4>
            <p className="text-muted">You haven't picked any packages yet.</p>
            <a href="/home" className="btn btn-primary">Browse Packages</a>
          </div>
        ) : (
          <div className="row">
            <div className="col-md-8 mx-auto">
              {pickedPackages.map((pkg, index) => (
                <div key={index} className="card mb-3 border-primary">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h5 className="card-title text-primary">{pkg.name}</h5>
                        <p className="card-text text-muted">{pkg.level} Cover</p>
                        <span className="badge bg-primary">{pkg.price}</span>
                      </div>
                      <button 
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleRemove(pkg)}
                        title="Remove from cart"
                      >
                        <i className="fas fa-trash"></i> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Total Summary Card */}
              <div className="card border-info mt-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="card-title text-info mb-0">
                      <i className="fas fa-calculator me-2"></i>
                      Total Cost Summary
                    </h5>
                    <div className="text-end">
                      <h4 className="text-info fw-bold mb-0">
                        KSH {totalCost.toLocaleString()}
                      </h4>
                      <small className="text-muted">
                        {pickedPackages.length} package(s) selected
                      </small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card border-success mt-4">
                <div className="card-body text-center">
                  <h5 className="card-title text-success">Ready to Proceed?</h5>
                  <p className="card-text">You have {pickedPackages.length} package(s) selected.</p>
                  <div className="mb-3">
                    <span className="badge bg-success fs-6">
                      Total: KSH {totalCost.toLocaleString()}
                    </span>
                  </div>
                  <a href="/checkout" className="btn btn-success btn-lg">
                    <i className="fas fa-qrcode me-2"></i>
                    Proceed to Checkout
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Cart; 