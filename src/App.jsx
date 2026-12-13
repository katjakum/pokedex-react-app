import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import "./App.css";
import Pokedex from "./components/pokedex/Pokedex";
import Info from "./components/pokemon-info/Info";

// Old links to /pokedex still work and keep their filters.
function RedirectToHome() {
  const { search } = useLocation();
  return <Navigate to={`/${search}`} replace />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Pokedex />} />
        <Route path="/pokedex" element={<RedirectToHome />} />
        <Route path="/pokemon/:id" element={<Info />} />
      </Routes>
    </Router>
  );
}

export default App;
