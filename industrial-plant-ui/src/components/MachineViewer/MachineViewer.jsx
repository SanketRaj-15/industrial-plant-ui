// import { Canvas } from "@react-three/fiber";

// import {
//   OrbitControls,
//   Environment,
//   ContactShadows,
//   useGLTF
// } from "@react-three/drei";

// import { Suspense } from "react";



// function Model({ modelPath }) {

//   const { scene } = useGLTF(modelPath);

//   return (
//     <primitive
//       object={scene}
//       scale={1.8}
//       position={[0, -1, 0]}
//     />
//   );
// }



// function MachineViewer({ selectedMachine }) {

//   if (!selectedMachine) return null;

//   return (

//     <section className="machine-viewer-section">

//       {/* =========================================
//           LEFT PANEL
//       ========================================= */}

//       <div className="machine-details-panel">

//         <div className="machine-tag">
//           LIVE AI SYSTEM
//         </div>

//         <h2>
//           {selectedMachine.title}
//         </h2>

//         <p>
//           {selectedMachine.description}
//         </p>

//         <div className="machine-stats-grid">

//           <div className="machine-stat-card">
//             <span>Temperature</span>
//             <h3>{selectedMachine.temperature}</h3>
//           </div>

//           <div className="machine-stat-card">
//             <span>Efficiency</span>
//             <h3>{selectedMachine.efficiency}</h3>
//           </div>

//           <div className="machine-stat-card">
//             <span>Production</span>
//             <h3>{selectedMachine.production}</h3>
//           </div>

//           <div className="machine-stat-card">
//             <span>Status</span>
//             <h3>{selectedMachine.status}</h3>
//           </div>

//         </div>

//       </div>



//       {/* =========================================
//           RIGHT PANEL
//       ========================================= */}

//       <div className="machine-3d-panel">

//         <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>

//           <ambientLight intensity={1} />

//           <directionalLight
//             position={[5, 5, 5]}
//             intensity={2}
//           />

//           <Suspense fallback={null}>

//             <Model modelPath={selectedMachine.model} />

//             <Environment preset="city" />

//             <ContactShadows
//               position={[0, -1.4, 0]}
//               opacity={0.4}
//               scale={10}
//               blur={2}
//               far={4}
//             />

//           </Suspense>

//           <OrbitControls
//             autoRotate
//             autoRotateSpeed={1}
//             enableZoom={true}
//           />

//         </Canvas>

//       </div>

//     </section>
//   );
// }

// export default MachineViewer;