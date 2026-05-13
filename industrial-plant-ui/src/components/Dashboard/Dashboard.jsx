import {

  FaIndustry,
  FaTemperatureHigh,
  FaBolt,
  FaChartLine,
  FaCheckCircle,
  FaMicrochip,

} from "react-icons/fa";

import Reveal from "../Reveal/Reveal";

import useLiveData from "../../hooks/useLiveData";

function Dashboard() {

  /* =======================================
     LIVE SENSOR VALUES
  ======================================= */

  const production =
    useLiveData(6.2, 5.8, 6.5);

  const furnaceTemp =
    useLiveData(2200, 2100, 2250);

  const energyUsage =
    useLiveData(87, 82, 91);

  const aiEfficiency =
    useLiveData(96, 93, 99);

  const plantHealth =
    useLiveData(98, 95, 100);

  const productionGrowth =
    useLiveData(18, 14, 22);

  /* =======================================
     DASHBOARD DATA
  ======================================= */

  const dashboardData = [

    {
      id: 1,

      title: "Production Output",

      value: `${production}M Tons`,

      status: "Operational",

      icon: <FaIndustry />,
    },

    {
      id: 2,

      title: "Blast Furnace Temp",

      value: `${furnaceTemp}°C`,

      status: "Stable",

      icon: <FaTemperatureHigh />,
    },

    {
      id: 3,

      title: "Energy Usage",

      value: `${energyUsage}%`,

      status: "Optimized",

      icon: <FaBolt />,
    },

    {
      id: 4,

      title: "AI Efficiency",

      value: `${aiEfficiency}%`,

      status: "AI Active",

      icon: <FaMicrochip />,
    },

    {
      id: 5,

      title: "Plant Health",

      value: `${plantHealth}%`,

      status: "Healthy",

      icon: <FaCheckCircle />,
    },

    {
      id: 6,

      title: "Production Growth",

      value: `+${productionGrowth}%`,

      status: "Increasing",

      icon: <FaChartLine />,
    },
  ];

  return (

    <section className="dashboard-section">

      {/* ===================================
          HEADER
      ==================================== */}

      <Reveal>

        <div className="dashboard-header">

          <h2>
            Enterprise AI Monitoring Dashboard
          </h2>

          <p>
            Intelligent industrial analytics
            system with real-time monitoring,
            AI operational tracking, and
            enterprise manufacturing insights.
          </p>

        </div>

      </Reveal>

      {/* ===================================
          GRID
      ==================================== */}

      <div className="dashboard-grid">

        {dashboardData.map((item, index) => (

          <Reveal
            key={item.id}
            delay={index * 0.1}
          >

            <div className="dashboard-card">

              {/* ===========================
                  LIVE STATUS BAR
              ============================ */}

              <div className="live-bar"></div>

              {/* ===========================
                  ICON
              ============================ */}

              <div className="dashboard-icon">

                {item.icon}

              </div>

              {/* ===========================
                  TITLE
              ============================ */}

              <h3>
                {item.title}
              </h3>

              {/* ===========================
                  VALUE
              ============================ */}

              <div className="dashboard-value live-value">

                {item.value}

              </div>

              {/* ===========================
                  STATUS
              ============================ */}

              <div className="dashboard-status">

                <span className="status-dot">

                </span>

                {item.status}

              </div>

            </div>

          </Reveal>
        ))}

      </div>

    </section>
  );
}

export default Dashboard;