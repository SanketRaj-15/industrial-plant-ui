import {
  FaIndustry,
  FaBolt,
  FaTemperatureHigh,
  FaMicrochip,
} from "react-icons/fa";

function HUDOverlay() {

  return (

    <section className="hud-section">

      {/* =====================================
          TOP HUD BAR
      ====================================== */}

      <div className="hud-top-bar">

        <div className="hud-logo">

          INDUSTRIAL AI CORE

        </div>

        <div className="hud-status">

          SYSTEM ONLINE

        </div>

      </div>

      {/* =====================================
          MAIN HUD GRID
      ====================================== */}

      <div className="hud-grid">

        {/* =================================
            CARD 1
        ================================== */}

        <div className="hud-card">

          <FaIndustry className="hud-icon" />

          <h3>
            Production Capacity
          </h3>

          <h2>
            12.4K Tons
          </h2>

          <p>
            Real-time production throughput
            across active steel plants.
          </p>

        </div>

        {/* =================================
            CARD 2
        ================================== */}

        <div className="hud-card">

          <FaBolt className="hud-icon" />

          <h3>
            Power Consumption
          </h3>

          <h2>
            78%
          </h2>

          <p>
            Current industrial energy
            utilization and optimization.
          </p>

        </div>

        {/* =================================
            CARD 3
        ================================== */}

        <div className="hud-card">

          <FaTemperatureHigh className="hud-icon" />

          <h3>
            Furnace Temperature
          </h3>

          <h2>
            2100°C
          </h2>

          <p>
            Live thermal monitoring for
            blast furnace operations.
          </p>

        </div>

        {/* =================================
            CARD 4
        ================================== */}

        <div className="hud-card">

          <FaMicrochip className="hud-icon" />

          <h3>
            AI Optimization
          </h3>

          <h2>
            ACTIVE
          </h2>

          <p>
            Intelligent manufacturing
            analysis system operational.
          </p>

        </div>

      </div>

      {/* =====================================
          BOTTOM ANALYTICS
      ====================================== */}

      <div className="analytics-panel">

        <div className="analytics-header">

          LIVE SYSTEM ANALYTICS

        </div>

        {/* =================================
            GRAPH BARS
        ================================== */}

        <div className="analytics-bars">

          <div className="bar-container">

            <div
              className="bar-fill"
              style={{ height: "85%" }}
            ></div>

          </div>

          <div className="bar-container">

            <div
              className="bar-fill"
              style={{ height: "60%" }}
            ></div>

          </div>

          <div className="bar-container">

            <div
              className="bar-fill"
              style={{ height: "95%" }}
            ></div>

          </div>

          <div className="bar-container">

            <div
              className="bar-fill"
              style={{ height: "72%" }}
            ></div>

          </div>

          <div className="bar-container">

            <div
              className="bar-fill"
              style={{ height: "88%" }}
            ></div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HUDOverlay;