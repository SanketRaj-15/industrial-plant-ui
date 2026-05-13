function Navbar() {

  return (

    <>

      {/* =====================================
          NAVBAR
      ====================================== */}

      <nav className="navbar">

        {/* =====================================
            LOGO
        ====================================== */}

        <div className="logo">

          SteelPlant UI

        </div>

        {/* =====================================
            NAVIGATION LINKS
        ====================================== */}

        <ul className="nav-links">

          <li>Home</li>

          <li>About</li>

          <li>Process</li>

          <li>Statistics</li>

          <li>Contact</li>

        </ul>

      </nav>

    </>
  );
}

export default Navbar;