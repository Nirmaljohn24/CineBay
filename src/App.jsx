import React, { Suspense, lazy } from "react";
import "./index.css";
import LogoSpin from "./assets/Cinema_factory.logo.png";

// Utility function to add delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Lazy load with artificial delay (5 seconds here)
const Navbar = lazy(() =>
  delay(2000).then(() => import("./components/Navbar"))
);

const Banner = lazy(() =>
  delay(2000).then(() => import("./pages/Banner"))
);

const Content = lazy(() =>
  delay(2000).then(() => import("./pages/Content"))
);

const Program = lazy(() =>
  delay(2000).then(() => import("./pages/Program"))
);

const Mentors = lazy(() =>
  delay(2000).then(() => import("./pages/Mentors"))
);

const Faq = lazy(() =>
  delay(2000).then(() => import("./pages/Faq"))
);

const Contact = lazy(() =>
  delay(2000).then(() => import("./pages/Contact"))
);

const Footer = lazy(() =>
  delay(2000).then(() => import("./components/Footer"))
);

// Custom fallback (Cinema Logo + Cinematic Spinner)
const LoadingLogo = () => (
  <div className="flex flex-col justify-center items-center h-screen bg-white">
    <div className="flex flex-col items-center">
      {/* Logo */}
      <img
        src={LogoSpin}
        alt="Loading..."
        className="w-40 h-40 md:w-60 md:h-60 lg:w-72 lg:h-72 object-contain"
      />

      {/* Cinematic spinner */}
      <div className="mt-3 w-10 h-10 border-4 border-gray-300 border-t-[#FFD700] rounded-full animate-spin"></div>
    </div>
  </div>
);

function App() {
  return (
    <div>
      {/* Suspense wrapping ALL pages */}
      <Suspense fallback={<LoadingLogo />}>
        <main>
          <Navbar />
          <Banner />
          <Content />
          <Program />
          <Faq/>
          <Mentors/>
          <Contact/>
          <Footer/>
        </main>
      </Suspense>
    </div>
  );
}

export default App;
