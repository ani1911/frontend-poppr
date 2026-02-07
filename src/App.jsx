import Header from "./components/Header";
import Hero from "./components/Hero";
import Insights from "./components/Insights";
import PreFooter from "./components/PreFooter";
import Work from "./components/Work";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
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
