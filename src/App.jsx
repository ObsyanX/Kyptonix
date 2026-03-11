import "./App.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";

import About from "./components/About";
import Features from "./components/Features";

const App = () => {
  return (
    <>
      <div
        className="bg-[url('./assets/72f147281e8822e31bf60deec87caeb24dd2a705.png')] fliter-blur-[8px] bg-center h-screen
       w-full "
      >
        <div className="sticky top-0">
          <Navbar />
        </div>
        <HeroSection />
      </div>
      <About />
      <Features />
    </>
  );
};
export default App;
