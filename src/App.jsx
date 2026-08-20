import React  from "react";
import Hero from "./component/Hero";
import Stats from "./component/State";
import About from "./component/About";
import Services from "./component/Services";
import TechStack from "./component/TechStack";
import Projects from "./component/Project";
import Contact from "./component/Contact";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";
export default function App() {


  return (
    <div className="bg-black">
      <Navbar/>
      <Hero />
      <Stats />
      <About />
      <Services />
      <TechStack />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}