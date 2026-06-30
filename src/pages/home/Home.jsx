import React from "react";

import Navbar from "../../components/headers/Navbar";
import Footer from "../../components/footers/Footer";
import Hero from "../../components/hero/Hero";
import Education from "../../components/education/Education";
import Hobbies from "../../components/hobbies/Hobbies";
import Projects from "../projects/Projects";
const Home = () => {
  return (
    <div>
      {/* <Navbar /> */}
      <Hero />
      <Education />
      <Hobbies />
      {/* <Projects /> */}
      {/* <Footer /> */}
    </div>
  );
};

export default Home;
