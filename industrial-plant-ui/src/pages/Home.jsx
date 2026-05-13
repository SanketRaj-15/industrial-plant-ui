import Navbar from "../components/Navbar/Navbar";

import Hero from "../components/Hero/Hero";

// import ProcessLayout from "../components/ProcessLayout/ProcessLayout";

import ThreeScene from "../components/ThreeScene/ThreeScene";

import Dashboard from "../components/Dashboard/Dashboard";

function Home() {

  return (

    <>

      <Navbar />

      <Hero />

      {/* <ProcessLayout /> */}

      <ThreeScene />

      <Dashboard />

    </>
  );
}

export default Home;