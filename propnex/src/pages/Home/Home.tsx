import "./Home.css";

const Home = () => {

const userInfo = JSON.parse(
  localStorage.getItem("userInfo") || "{}"
);

  return (
    <div className="home">

      <header className="header">
        <div className="logo">
          <h2>PropNex</h2>
        </div>

        <nav className="nav">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">Contact</a>
        </nav>

      {
 userInfo?.token ? (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <span>{userInfo.name}</span>

      <button
        className="login-btn"
        onClick={() => {
  localStorage.removeItem("userInfo");
  window.location.href = "/";
}}
      >
        Logout
      </button>
    </div>
  ) : (
    <button
  className="login-btn"
  onClick={() => {
    window.location.href = "/login";
  }}
>
  Login
</button>
  )
}
      </header>

      <section className="hero">

        <div className="hero-content">
          <span className="badge">
            #1 Real Estate Marketing Platform
          </span>

          <h1>
            Create Stunning Property Listings In Minutes
          </h1>

          <p>
            Build beautiful property pages, share instantly,
            generate leads and grow your business.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Get Started
            </button>

            <button className="secondary-btn">
              Watch Demo
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
            alt="property"
          />
        </div>

      </section>
      <section className="features">

  <div className="section-title">
    <h2>Why Choose PropNex?</h2>
    <p>
      Everything you need to market and manage properties.
    </p>
  </div>

  <div className="feature-grid">

    <div className="feature-card">
      <h3>Create Listings</h3>
      <p>
        Build beautiful property listings in minutes.
      </p>
    </div>

    <div className="feature-card">
      <h3>Share Instantly</h3>
      <p>
        Share links on WhatsApp and social media.
      </p>
    </div>

    <div className="feature-card">
      <h3>Lead Management</h3>
      <p>
        Capture and manage buyer inquiries easily.
      </p>
    </div>

    <div className="feature-card">
      <h3>Analytics</h3>
      <p>
        Track views, clicks and engagement.
      </p>
    </div>

  </div>

</section>

<section className="how-it-works">

  <div className="section-title">
    <h2>How It Works</h2>
    <p>
      Create and share property listings in 3 simple steps.
    </p>
  </div>

  <div className="steps">

    <div className="step-card">
      <span>01</span>
      <h3>Create Listing</h3>
      <p>
        Add property details, price, location and features.
      </p>
    </div>

    <div className="step-card">
      <span>02</span>
      <h3>Upload Photos</h3>
      <p>
        Upload high quality images and videos.
      </p>
    </div>

    <div className="step-card">
      <span>03</span>
      <h3>Share & Get Leads</h3>
      <p>
        Share links on WhatsApp and collect leads.
      </p>
    </div>

  </div>

</section>
<section className="stats-section">

  <div className="stat-box">
    <h2>10K+</h2>
    <p>Property Listings</p>
  </div>

  <div className="stat-box">
    <h2>5K+</h2>
    <p>Active Agents</p>
  </div>

  <div className="stat-box">
    <h2>50K+</h2>
    <p>Leads Generated</p>
  </div>

  <div className="stat-box">
    <h2>1M+</h2>
    <p>Property Views</p>
  </div>

</section>
<section className="testimonials">

  <div className="section-title">
    <h2>What Our Clients Say</h2>
    <p>Trusted by real estate agents across India.</p>
  </div>

  <div className="testimonial-grid">

    <div className="testimonial-card">
      <p>
        "Amazing platform. Property sharing is now super easy."
      </p>
      <h4>Rahul Sharma</h4>
      <span>Real Estate Agent</span>
    </div>

    <div className="testimonial-card">
      <p>
        "Helped me generate more leads within weeks."
      </p>
      <h4>Amit Verma</h4>
      <span>Property Consultant</span>
    </div>

    <div className="testimonial-card">
      <p>
        "Beautiful property pages and easy management."
      </p>
      <h4>Priya Jain</h4>
      <span>Agency Owner</span>
    </div>

  </div>

</section>
<section className="pricing">

  <div className="section-title">
    <h2>Choose Your Plan</h2>
    <p>Simple pricing for every real estate professional.</p>
  </div>

  <div className="pricing-grid">

    <div className="price-card">
      <h3>Free</h3>
      <h2>₹0</h2>
      <p>Basic property listings</p>
      <button>Get Started</button>
    </div>

    <div className="price-card featured">
      <h3>Pro</h3>
      <h2>₹299</h2>
      <p>15 Premium Listings</p>
      <button>Buy Now</button>
    </div>

    <div className="price-card">
      <h3>Agency</h3>
      <h2>₹999</h2>
      <p>Multi Agent Management</p>
      <button>Contact Sales</button>
    </div>

  </div>

</section>
<section className="cta">

  <h2>
    Ready To Grow Your Real Estate Business?
  </h2>

  <p>
    Create stunning property listings and generate more leads today.
  </p>

  <button>
    Start Free
  </button>

</section>
<footer className="footer">

  <div className="footer-logo">
    <h2>PropNex</h2>
    <p>Modern Real Estate Marketing Platform</p>
  </div>

  <div className="footer-links">
    <a href="#">Home</a>
    <a href="#">Features</a>
    <a href="#">Pricing</a>
    <a href="#">Contact</a>
  </div>

  <div className="copyright">
    © 2026 PropNex. All Rights Reserved.
  </div>

</footer>
    </div>
  );
};

export default Home;