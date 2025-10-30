




import React from "react";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <>
      <div className="hero-section">
        <div className="hero-content">
          <div className="container">
            <div className="row align-items-center min-vh-100">
              <div className="col-lg-6">
                <div className="hero-text-content">
                  <h1 className="hero-title display-4 fw-bold mb-4">
                    New Season <span className="highlight">Arrivals</span>
                  </h1>
                  <p className="hero-subtitle lead mb-4">
                    Discover the latest trends and elevate your style with our exclusive new collection
                  </p>
                  <p className="hero-description mb-5">
                    Experience premium quality and sophisticated designs crafted for the modern individual. 
                    From casual essentials to statement pieces, find everything you need to refresh your wardrobe.
                  </p>
                  <div className="hero-buttons">
                   
                       <Link 
                      to="/cart" 
                      className="btn btn-primary btn-lg me-3 px-4 py-2"
                    >
                      Shop Now
                    </Link>
                  

                    <Link to="/product" className="btn btn-outline-light btn-lg px-4 py-2">
  View Collection
</Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="hero-image-container">
                  <div className="floating-badge">
                    <span className="badge-text">New Collection</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Features Section */}
        <div className="features-section py-5">
          <div className="container">
            <div className="row text-center">
              <div className="col-md-4 feature-item">
                <div className="feature-icon mb-3">
                  <i className="fas fa-shipping-fast fa-2x"></i>
                </div>
                <h5>Free Shipping</h5>
                <p className="text-muted">On orders over $50</p>
              </div>
              <div className="col-md-4 feature-item">
                <div className="feature-icon mb-3">
                  <i className="fas fa-undo-alt fa-2x"></i>
                </div>
                <h5>Easy Returns</h5>
                <p className="text-muted">30-day return policy</p>
              </div>
              <div className="col-md-4 feature-item">
                <div className="feature-icon mb-3">
                  <i className="fas fa-lock fa-2x"></i>
                </div>
                <h5>Secure Payment</h5>
                <p className="text-muted">Safe & encrypted</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
          overflow: hidden;
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0.9;
        }
        
        .hero-content {
          position: relative;
          z-index: 2;
          color: white;
          padding: 100px 0 50px;
        }
        
        .hero-title {
          font-weight: 700;
          line-height: 1.2;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .highlight {
          color: #ffd700;
          background: linear-gradient(45deg, #ffd700, #ffed4e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hero-subtitle {
          font-size: 1.5rem;
          font-weight: 300;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }
        
        .hero-description {
          font-size: 1.1rem;
          opacity: 0.9;
          max-width: 500px;
        }
        
        .btn-primary {
          background: linear-gradient(45deg, #ff6b6b, #ee5a24);
          border: none;
          border-radius: 50px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3);
        }
        
        .btn-outline-light {
          border-radius: 50px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        
        .btn-outline-light:hover {
          transform: translateY(-2px);
          background-color: rgba(255, 255, 255, 0.1);
        }
        
        .hero-image-container {
          position: relative;
          text-align: center;
        }
        
        .floating-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          padding: 15px 25px;
          border-radius: 50px;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        .badge-text {
          font-weight: 600;
          font-size: 1.1rem;
        }
        
        .features-section {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .feature-item {
          padding: 30px 20px;
        }
        
        .feature-icon {
          color: #ffd700;
        }
        
        .feature-item h5 {
          color: white;
          font-weight: 600;
          margin-bottom: 10px;
        }
        
        @media (max-width: 768px) {
          .hero-content {
            padding: 80px 0 30px;
            text-align: center;
          }
          
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.2rem;
          }
          
          .hero-buttons {
            display: flex;
            flex-direction: column;
            gap: 15px;
            align-items: center;
          }
          
          .hero-buttons .btn {
            width: 200px;
          }
        }
      `}</style>
    </>
  );
};

export default Home;