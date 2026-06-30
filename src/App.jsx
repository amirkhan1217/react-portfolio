import React from "react";
import Navbar from "./components/headers/Navbar";
import Footer from "./components/footers/Footer";
// import Hero from "./components/hero/Hero";
// import Education from "./components/education/Education";
// import Hobbies from "./components/hobbies/Hobbies";

import Home from "./pages/home/Home";
import Projects from "./pages/projects/Projects";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";

import { Route, Routes, BrowserRouter as Router } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Router>
        <Navbar />
        <div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>

          {/* <Navbar />
      <Hero />
      <Education />
      <Hobbies />
      <Projects />
      <Footer /> */}
        </div>
        <Footer />
      </Router>
    </div>
  );
};

export default App;
