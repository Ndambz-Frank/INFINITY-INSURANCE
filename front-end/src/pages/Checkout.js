// Importing necessary modules and components
import React, { useEffect } from 'react';
import Navbar3 from '../components/Navbar3';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import { usePackageContext } from '../components/PackageContext';
// Importing QRCodeSVG for generating QR codes
import { QRCodeSVG } from 'qrcode.react';

function Checkout() {
  // Accessing the context to get selected packages
  const { getPickedArray } = usePackageContext();
  const pickedPackages = getPickedArray();

  // Debug logging: Log picked packages when component mounts or updates
  useEffect(() => {
    console.log('Checkout: Component mounted with packages:', pickedPackages);
  }, [pickedPackages]);

  // Function to calculate the total cost of all selected packages
  const calculateTotal = () => {
    return pickedPackages.reduce((total, pkg) => {
      // Extract numeric value from price string (e.g., 'KSH 1,000')
      const priceMatch = pkg.price.match(/KSH\s*([\d,]+)/);
      if (priceMatch) {
        const priceValue = parseInt(priceMatch[1].replace(/,/g, ''));
        return total + priceValue;
      }
      return total;
    }, 0);
  };

  // Store the total cost for display
  const totalCost = calculateTotal();

  // Function to generate the data to be encoded in the QR code for each package
  const generateQRData = (pkg) => {
    return JSON.stringify({
      packageName: pkg.name, // Name of the package
      coverLevel: pkg.level, // Level of cover
      price: pkg.price,      // Price of the package
      timestamp: new Date().toISOString(), // Current timestamp
      // Generate a unique transaction ID using current time and random string
      transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    });
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar3 />
      <div className="container py-5 flex-grow-1">
        <h2 className="text-primary fw-bold mb-4 text-center">Checkout - Payment QR Codes</h2>
        
        {/* If no packages are selected, show a message */}
        {pickedPackages.length === 0 ? (
          <div className="text-center py-5">
            <div className="mb-4">
              <i className="fas fa-qrcode text-muted" style={{ fontSize: '4rem' }}></i>
            </div>
            <h4 className="text-muted">No packages selected</h4>
            <p className="text-muted">Please select packages from the home page first.</p>
            <a href="/home" className="btn btn-primary">Browse Packages</a>
          </div>
        ) : (
          <>
            {/* Total Summary Card */}
            <div className="card border-success mb-4">
              <div className="card-body text-center">
                <h4 className="text-success mb-2">Total Amount to Pay</h4>
                <h2 className="text-success fw-bold">KSH {totalCost.toLocaleString()}</h2>
                <p className="text-muted mb-0">{pickedPackages.length} package(s) selected</p>
              </div>
            </div>

            {/* QR Codes for each selected package */}
            <div className="row g-4">
              {pickedPackages.map((pkg, index) => (
                <div key={index} className="col-md-6 col-lg-4">
                  <div className="card h-100 border-primary">
                    <div className="card-body text-center">
                      <h5 className="card-title text-primary fw-bold">{pkg.name}</h5>
                      <p className="card-text text-muted mb-3">{pkg.level} Cover</p>
                      
                      {/* QR Code generation: The QRCodeSVG component renders a QR code with the generated data */}
                      <div className="mb-3 d-flex justify-content-center">
                        <div className="p-3 bg-white border rounded">
                          <QRCodeSVG
                            value={generateQRData(pkg)} // Data encoded in the QR code
                            size={150}                  // Size of the QR code
                            level="M"                   // Error correction level
                            includeMargin={true}        // Add margin around the QR code
                          />
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <span className="badge bg-primary fs-6">{pkg.price}</span>
                      </div>
                      
                      <small className="text-muted">
                        Scan this QR code to pay for {pkg.name} - {pkg.level} Cover
                      </small>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Instructions */}
            <div className="card border-info mt-4">
              <div className="card-body">
                <h5 className="card-title text-info">
                  <i className="fas fa-info-circle me-2"></i>
                  Payment Instructions
                </h5>
                <div className="row">
                  <div className="col-md-6">
                    <h6>How to Pay:</h6>
                    <ol>
                      <li>Scan the QR code for each package you want to pay for</li>
                      <li>Use your mobile money app (M-Pesa, Airtel Money, etc.)</li>
                      <li>Enter the amount shown on each QR code</li>
                      <li>Complete the payment transaction</li>
                      <li>Keep the payment confirmation for your records</li>
                    </ol>
                  </div>
                  <div className="col-md-6">
                    <h6>Important Notes:</h6>
                    <ul>
                      <li>Each QR code is unique to its package</li>
                      <li>Payments are processed securely</li>
                      <li>You'll receive confirmation via SMS/Email</li>
                      <li>Contact support if you encounter any issues</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="text-center mt-4">
              <a href="/home" className="btn btn-outline-primary me-2">
                <i className="fas fa-arrow-left me-2"></i>
                Back to Packages
              </a>
              <a href="/cart" className="btn btn-outline-secondary">
                <i className="fas fa-shopping-cart me-2"></i>
                Back to Cart
              </a>
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Checkout; 