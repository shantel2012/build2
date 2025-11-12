import React from 'react';
import { Play } from 'lucide-react';
import heroImage from '../assets/hero-bg.jpg'; // replace with your image path

export default function Hero() {
  return (
    <div className="relative w-full min-h-[85vh] md:min-h-screen overflow-hidden font-sans">
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Hero background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col justify-center min-h-[85vh] md:min-h-screen px-4 md:px-10 lg:px-20 text-white pt-16 md:pt-0">
        <h4 className="text-white-300 text-base md:text-lg font-medium mb-2">Welcome to Buildlinks</h4>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Experts Near <span className="text-sky-400">You</span>
        </h1>
        <p className="text-gray-200 mt-3 text-base md:text-lg max-w-2xl">
          Certified builders, plumbers, and electricians across Zimbabwe — compare, connect, and hire with confidence.
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3 mt-6 md:mt-8">
          <button className="bg-sky-500 hover:bg-sky-600 text-white px-4 md:px-6 py-2 md:py-3 rounded-full flex items-center gap-2 text-sm md:text-base font-semibold transition">
            Explore more <Play size={16} className="md:w-[18px] md:h-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
