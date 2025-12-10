import BackgroundParticles from "./components/BackgroundParticles"; // <-- IMPORTANT
import "./styles.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Hero from "./components/Hero";
import AboutPage from "./pages/AboutPage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";

function App() {
  return (
    <BrowserRouter>
      
      {/* 🔹 Animated background */}
      <BackgroundParticles />

      {/* 🔹 Navigation */}
      <Navbar />

      {/* 🔹 Page Routing */}
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
      </Routes>

      {/* 🔹 Footer */}
      <Footer />

    </BrowserRouter>
  );
}

export default App;
