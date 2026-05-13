import heroImage from "../../assets/hero.png";

import useGsapReveal from "../../hooks/useGsapReveal";

function Hero() {

  /* =======================================
     GSAP ANIMATION
  ======================================= */

  useGsapReveal(".hero-animate");

  return (

    <section className="hero-section">

      {/* ===================================
          BACKGROUND IMAGE
      ==================================== */}

      <img
        src={heroImage}
        alt="Industrial Plant"
        className="hero-background"
      />

      {/* ===================================
          OVERLAY
      ==================================== */}

      <div className="hero-overlay"></div>

      {/* ===================================
          CONTENT
      ==================================== */}

      <div className="hero-content">

        {/* ===============================
            SMALL BADGE
        ================================ */}

        <div className="hero-badge hero-animate">

          ENTERPRISE INDUSTRIAL AI PLATFORM

        </div>

        {/* ===============================
            TITLE
        ================================ */}

        <h1 className="hero-animate">

          Intelligent Industrial
          Manufacturing Experience

        </h1>

        {/* ===============================
            DESCRIPTION
        ================================ */}

        <p className="hero-animate">

          Explore enterprise-grade
          manufacturing visualization,
          AI-powered analytics, industrial
          process intelligence, and digital
          twin experiences designed for the
          next generation of smart factories.

        </p>

        {/* ===============================
            BUTTONS
        ================================ */}

        <div className="hero-buttons hero-animate">

          <button>

            Explore Platform

          </button>

          <button className="secondary-button">

            Digital Twin

          </button>

        </div>

      </div>

      {/* ===================================
          SCROLL INDICATOR
      ==================================== */}

      <div className="scroll-indicator">

        <div className="scroll-line"></div>

      </div>

    </section>
  );
}

export default Hero;