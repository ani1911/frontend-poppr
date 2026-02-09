import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Insights from "./components/Insights";
import SpotlightCursor from "./components/SpotlightCursor";
import PreFooter from "./components/PreFooter";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#0d0d0d] overflow-x-hidden">
      <SpotlightCursor />

      <Header />

      <div data-scroll-section>
        <Hero />
      </div>

      <div data-scroll-section>
        <Work />
      </div>

      <div data-scroll-section>
        <Insights />
      </div>

      <div data-scroll-section>
        <PreFooter />
      </div>

      <div data-scroll-section>
        <Footer />
      </div>
    </div>
  );
}

export default App;
