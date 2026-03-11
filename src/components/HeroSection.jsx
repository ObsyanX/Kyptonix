import React from "react";

const HeroSection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-lg font-bold mb-4 uppercase text-white">
          Hello, new Friend
        </h1>
        <p className="text-5xl mb-8 text-white">Reserve Your Table</p>
        <div className="flex justify-center space-x-4">
          <button className="bg-[#D68240] hover:bg-orange-800 text-white font-bold py-2 px-4 rounded">
            Book a Table
          </button>
          <button className="bg-[#D68240] hover:bg-orange-800 text-white font-bold py-2 px-4 rounded">
            Open Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
