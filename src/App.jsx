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
    // Ensure the main app background is dark so the blend mode works
    <div className="relative bg-[#0d0d0d] min-h-screen w-full overflow-x-hidden">
      {/* The Cursor Component */}
      <SpotlightCursor />

      {/* Your Sections */}
      <Header />
      <Hero />
      <Work />
      <Insights />
      <PreFooter />
      <Footer />
    </div>
  );
}

export default App;
