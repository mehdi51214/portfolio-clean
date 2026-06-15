import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import Services from "./components/services";
import About from "./components/about";
import Journey from "./components/journey";
import Pricing from "./components/pricing";
import Project from "./components/project";
import FAQ from "./components/faq";
import Footer from "./components/footer";

import ServiceDetails from "./components/servicedetails";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Journey />
      <Pricing />
      <Project />
      <FAQ />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;