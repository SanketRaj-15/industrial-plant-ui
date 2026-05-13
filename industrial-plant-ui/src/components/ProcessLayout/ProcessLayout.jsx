import { useState } from "react";

import Reveal from "../Reveal/Reveal";

import processData from "../../data/processData";

import plantImage from "../../assets/steel-layout.png";

function ProcessLayout() {

  /* =========================================
     ACTIVE PROCESS
  ========================================= */

  const [activeProcess, setActiveProcess] =
    useState(processData[0]);

  return (

    <Reveal>

      <section className="process-section">

        {/* =====================================
            HEADER
        ====================================== */}

        <div className="process-header">

          <h2>
            Interactive Steel Manufacturing System
          </h2>

          <p>
            Explore intelligent industrial
            production workflows through
            enterprise-grade visualization.
          </p>

        </div>

        {/* =====================================
            MAIN GRID
        ====================================== */}

        <div className="process-main-container">

          {/* =================================
              LEFT PANEL
          ================================== */}

          <div className="process-left-panel">

            <div className="panel-title">

              AI Process Intelligence

            </div>

            <div className="panel-subtitle">

              Real-time industrial production
              monitoring and process analytics.

            </div>

            {/* =================================
                PROCESS CARD
            ================================== */}

            <div className="process-info-card">

              <div className="process-badge">

                STEP {activeProcess.id}

              </div>

              <h3>
                {activeProcess.title}
              </h3>

              <p>
                {activeProcess.description}
              </p>

              {/* =============================
                  METRICS
              ============================== */}

              <div className="metrics-grid">

                <div className="metric-box">

                  <span>
                    Temperature
                  </span>

                  <strong>
                    {activeProcess.temperature}
                  </strong>

                </div>

                <div className="metric-box">

                  <span>
                    Efficiency
                  </span>

                  <strong>
                    {activeProcess.efficiency}
                  </strong>

                </div>

                <div className="metric-box">

                  <span>
                    Production
                  </span>

                  <strong>
                    {activeProcess.production}
                  </strong>

                </div>

                <div className="metric-box">

                  <span>
                    Status
                  </span>

                  <strong>
                    {activeProcess.status}
                  </strong>

                </div>

              </div>

            </div>

          </div>

          {/* =================================
              RIGHT PANEL
          ================================== */}

          <div className="process-right-panel">

            <div className="layout-wrapper">

              {/* =============================
                  IMAGE
              ============================== */}

              <img
                src={plantImage}
                alt="Steel Plant Layout"
                className="layout-image"
              />

              {/* =============================
                  FLOW SVG
              ============================== */}

              <svg
                className="flow-svg"
                viewBox="0 0 1000 700"
                preserveAspectRatio="none"
              >

                <path
                  d="
                    M220 170
                    C300 200,
                    320 250,
                    360 280
                  "
                  className="flow-path"
                />

                <path
                  d="
                    M360 280
                    C500 250,
                    560 200,
                    650 170
                  "
                  className="flow-path"
                />

                <path
                  d="
                    M650 170
                    C720 220,
                    740 250,
                    790 250
                  "
                  className="flow-path"
                />

                <path
                  d="
                    M790 250
                    C760 320,
                    720 360,
                    700 400
                  "
                  className="flow-path"
                />

                <path
                  d="
                    M700 400
                    C780 500,
                    820 560,
                    860 600
                  "
                  className="flow-path"
                />

              </svg>

              {/* =============================
                  ACTIVE FOCUS
              ============================== */}

              <div
                className="focus-highlight"
                style={{
                  top: activeProcess.top,
                  left: activeProcess.left,
                }}
              ></div>

              {/* =============================
                  HOTSPOTS
              ============================== */}

              {processData.map((process) => (

                <div
                  key={process.id}
                  className={`hotspot ${
                    activeProcess.id === process.id
                      ? "active-hotspot"
                      : ""
                  }`}
                  style={{
                    top: process.top,
                    left: process.left,
                  }}
                  onClick={() =>
                    setActiveProcess(process)
                  }
                >

                  <div className="hotspot-ring"></div>

                  <div className="hotspot-dot">

                    {process.id}

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

    </Reveal>
  );
}

export default ProcessLayout;