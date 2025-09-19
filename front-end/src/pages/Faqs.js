import React from 'react';
import Navbar2 from '../components/Navbar2';
import Footer from '../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function Faqs() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Navbar2 />
      <div className="container py-5 flex-grow-1">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <h1 className="display-5 fw-bold text-primary mb-3">Frequently Asked Questions</h1>
            <p className="lead text-muted mb-4">
              Find answers to the most common questions about our insurance services, policies, and support.
            </p>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="accordion" id="faqAccordion">
              {/* FAQ 1 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    What types of insurance do you offer?
                  </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    We offer a wide range of insurance products including health, life, motor vehicle, travel, business, home, and more. Visit our Packages page for full details.
                  </div>
                </div>
              </div>
              {/* FAQ 2 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    How do I file a claim?
                  </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    You can file a claim by contacting our support team via phone, email, or through your online account. We will guide you through the process and required documentation.
                  </div>
                </div>
              </div>
              {/* FAQ 3 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    Can I manage my policy online?
                  </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Yes, you can view and manage your policy, make payments, and update your information through our secure online portal.
                  </div>
                </div>
              </div>
              {/* FAQ 4 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFour">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                    How can I contact customer support?
                  </button>
                </h2>
                <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Our support team is available by phone, email, and live chat during business hours. Visit our Contact Us page for all the ways to reach us.
                  </div>
                </div>
              </div>
              {/* FAQ 5 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFive">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                    How do I get a quote?
                  </button>
                </h2>
                <div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">
                    Getting a quote is easy! Simply visit our Packages page, select the insurance type you're interested in, and fill out the quote form.
                  </div>
                </div>
              </div>
              {/* Add more FAQs as needed */}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Faqs;
