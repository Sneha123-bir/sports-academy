
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Trophy } from "lucide-react";

import Home from "./Pages/Home";
import Admission from "./Pages/Admission";

function App() {
  return (
    <BrowserRouter>

      <nav className="navbar">
        <Link to="/" className="brand">
          <Trophy size={30} />
          <span>OM SAI <strong>SPORTS</strong></span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/admission">Admission</Link>
        </div>

        <Link to="/admission" className="nav-apply">
          Join Academy
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admission" element={<Admission />} />
      </Routes>

      <footer className="footer">
        <h3>OM SAI SPORTS ACADEMY</h3>
        <p>Train Hard. Play Smart. Achieve More.</p>
        <p>© 2026 Om Sai Sports Academy. All Rights Reserved.</p>
      </footer>

    </BrowserRouter>
  );
}

export default App;
