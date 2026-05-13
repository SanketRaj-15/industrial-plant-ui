import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,

} from "recharts";

import CountUp from "react-countup";

import Reveal from "../components/Reveal/Reveal";

import Navbar from "../components/Navbar/Navbar";

/* =========================================
   CHART DATA
========================================= */

const productionData = [

  {
    month: "Jan",
    production: 4200,
    efficiency: 82,
  },

  {
    month: "Feb",
    production: 4600,
    efficiency: 85,
  },

  {
    month: "Mar",
    production: 5100,
    efficiency: 88,
  },

  {
    month: "Apr",
    production: 5400,
    efficiency: 90,
  },

  {
    month: "May",
    production: 6100,
    efficiency: 94,
  },

  {
    month: "Jun",
    production: 6800,
    efficiency: 96,
  },
];

/* =========================================
   ANALYTICS PAGE
========================================= */

function Analytics() {

  return (

    <>

      {/* ===================================
          NAVBAR
      ==================================== */}

      <Navbar />

      {/* ===================================
          ANALYTICS SECTION
      ==================================== */}

      <section className="analytics-page">

        {/* ===============================
            HEADER
        ================================ */}

        <Reveal>

          <div className="analytics-header">

            <h1>
              Enterprise Industrial Analytics
            </h1>

            <p>
              AI-powered operational analytics
              and manufacturing intelligence
              platform for real-time industrial
              monitoring and optimization.
            </p>

          </div>

        </Reveal>

        {/* ===============================
            KPI GRID
        ================================ */}

        <div className="analytics-kpi-grid">

          {/* KPI CARD */}

          <Reveal delay={0.1}>

            <div className="analytics-kpi-card">

              <h3>
                Production Output
              </h3>

              <div className="analytics-kpi-value">

                <CountUp
                  end={6.2}
                  duration={3}
                  decimals={1}
                />

                M Tons

              </div>

              <span>
                +18% Growth
              </span>

            </div>

          </Reveal>

          {/* KPI CARD */}

          <Reveal delay={0.2}>

            <div className="analytics-kpi-card">

              <h3>
                AI Efficiency
              </h3>

              <div className="analytics-kpi-value">

                <CountUp
                  end={96}
                  duration={3}
                />

                %

              </div>

              <span>
                Operational
              </span>

            </div>

          </Reveal>

          {/* KPI CARD */}

          <Reveal delay={0.3}>

            <div className="analytics-kpi-card">

              <h3>
                Energy Optimization
              </h3>

              <div className="analytics-kpi-value">

                <CountUp
                  end={87}
                  duration={3}
                />

                %

              </div>

              <span>
                AI Controlled
              </span>

            </div>

          </Reveal>

          {/* KPI CARD */}

          <Reveal delay={0.4}>

            <div className="analytics-kpi-card">

              <h3>
                Plant Health
              </h3>

              <div className="analytics-kpi-value">

                <CountUp
                  end={98}
                  duration={3}
                />

                %

              </div>

              <span>
                Stable Systems
              </span>

            </div>

          </Reveal>

        </div>

        {/* ===============================
            CHART SECTION
        ================================ */}

        <div className="analytics-chart-grid">

          {/* =============================
              PRODUCTION CHART
          ============================== */}

          <Reveal>

            <div className="chart-card">

              <div className="chart-title">

                Production Growth

              </div>

              <ResponsiveContainer
                width="100%"
                height={350}
              >

                <LineChart
                  data={productionData}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                  />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="production"
                    stroke="#24508a"
                    strokeWidth={4}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

          </Reveal>

          {/* =============================
              EFFICIENCY CHART
          ============================== */}

          <Reveal delay={0.2}>

            <div className="chart-card">

              <div className="chart-title">

                AI Efficiency Tracking

              </div>

              <ResponsiveContainer
                width="100%"
                height={350}
              >

                <AreaChart
                  data={productionData}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                  />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="efficiency"
                    stroke="#183153"
                    fill="#24508a"
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </Reveal>

        </div>

      </section>

    </>
  );
}

export default Analytics;