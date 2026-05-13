import { Canvas } from "@react-three/fiber";

import {
  OrbitControls,
  Environment,
  ContactShadows,
  Html,
  useGLTF,
} from "@react-three/drei";

import Navbar from "../components/Navbar/Navbar";

import Reveal from "../components/Reveal/Reveal";

import {

  FaMicrochip,
  FaIndustry,
  FaTemperatureHigh,
  FaBolt,

} from "react-icons/fa";

/* =========================================
   INDUSTRIAL MODEL
========================================= */

function FactoryModel() {

  const model = useGLTF("/models/factory.glb");

  return (

    <primitive
      object={model.scene}
      scale={1.5}
      position={[0, -1.5, 0]}
    />
  );
}

/* =========================================
   DIGITAL TWIN PAGE
========================================= */

function DigitalTwin() {

  return (

    <div className="digital-twin-page">

      {/* ===================================
          NAVBAR
      ==================================== */}

      <Navbar />

      {/* ===================================
          HERO OVERLAY
      ==================================== */}

      <div className="digital-overlay">

        {/* ===============================
            LEFT PANEL
        ================================ */}

        <Reveal>

          <div className="digital-left-panel">

            <div className="digital-badge">

              AI DIGITAL TWIN

            </div>

            <h1>
              Enterprise Industrial
              Visualization Platform
            </h1>

            <p>
              Real-time industrial monitoring,
              AI-driven manufacturing analytics,
              and intelligent operational
              visualization platform.
            </p>

            {/* ===========================
                STATS
            ============================ */}

            <div className="digital-stats-grid">

              <div className="digital-stat-card">

                <FaIndustry />

                <span>
                  Production
                </span>

                <strong>
                  6.2M Tons
                </strong>

              </div>

              <div className="digital-stat-card">

                <FaTemperatureHigh />

                <span>
                  Furnace
                </span>

                <strong>
                  2200°C
                </strong>

              </div>

              <div className="digital-stat-card">

                <FaBolt />

                <span>
                  Energy
                </span>

                <strong>
                  87%
                </strong>

              </div>

              <div className="digital-stat-card">

                <FaMicrochip />

                <span>
                  AI Status
                </span>

                <strong>
                  Online
                </strong>

              </div>

            </div>

          </div>

        </Reveal>

        {/* ===============================
            RIGHT FLOATING PANEL
        ================================ */}

        <Reveal delay={0.2}>

          <div className="digital-right-panel">

            <div className="system-title">

              Operational Systems

            </div>

            {/* ===========================
                SYSTEM ITEM
            ============================ */}

            <div className="system-item">

              <div className="system-dot">

              </div>

              Blast Furnace AI Monitoring

            </div>

            <div className="system-item">

              <div className="system-dot">

              </div>

              Production Optimization Active

            </div>

            <div className="system-item">

              <div className="system-dot">

              </div>

              Predictive Maintenance Running

            </div>

            <div className="system-item">

              <div className="system-dot">

              </div>

              Smart Energy Distribution Online

            </div>

          </div>

        </Reveal>

      </div>

      {/* ===================================
          FULLSCREEN 3D CANVAS
      ==================================== */}

      <div className="digital-canvas-container">

        <Canvas
          shadows
          camera={{
            position: [0, 3, 8],
            fov: 40,
          }}
        >

          {/* =============================
              BACKGROUND
          ============================== */}

          <color
            attach="background"
            args={["#e9eef5"]}
          />

          {/* =============================
              LIGHTS
          ============================== */}

          <ambientLight intensity={1.5} />

          <directionalLight
            position={[5, 10, 5]}
            intensity={2}
            castShadow
          />

          <spotLight
            position={[-5, 8, 5]}
            intensity={2}
            angle={0.3}
            penumbra={1}
          />

          {/* =============================
              ENVIRONMENT
          ============================== */}

          <Environment preset="city" />

          {/* =============================
              MODEL
          ============================== */}

          <FactoryModel />

          {/* =============================
              FLOOR
          ============================== */}

          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -1.6, 0]}
            receiveShadow
          >

            <planeGeometry args={[50, 50]} />

            <meshStandardMaterial
              color="#f4f7fb"
            />

          </mesh>

          {/* =============================
              SHADOWS
          ============================== */}

          <ContactShadows
            position={[0, -1.59, 0]}
            opacity={0.25}
            scale={20}
            blur={2}
            far={4}
          />

          {/* =============================
              HOTSPOT LABEL
          ============================== */}

          <Html
            position={[0, 3, 0]}
            center
          >

            <div className="digital-model-label">

              Industrial AI Monitoring

            </div>

          </Html>

          {/* =============================
              CONTROLS
          ============================== */}

          <OrbitControls
            enablePan={false}
            minDistance={5}
            maxDistance={12}
            autoRotate
            autoRotateSpeed={0.5}
          />

        </Canvas>

      </div>

    </div>
  );
}

export default DigitalTwin;