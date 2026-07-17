import { useState } from "react";
import { Routes, Route } from "react-router";
import "./App.css";
import HomePage from "../HomePage/HomePage";
import Projects from "../Projects/Projects";
import Experience from "../Experience/Experience";
import Skills from "../Skills/Skills";
import Contact from "../Contact/Contact";
import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import ScrollToTop from "../../components/ScrollToTop/ScrollToTop";

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <>
      <div
        className={`appContainer ${
          isSidebarCollapsed ? "sidebarCollapsed" : ""
        }`}
      >
        <NavBar
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        <div className="pageContent">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="*"
              element={
                <h2 style={{ textAlign: "center", fontSize: "2rem" }}>
                  Whoops, nothing here!
                </h2>
              }
            />
          </Routes>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
