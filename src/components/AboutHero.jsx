import React from "react";
import workerImg from "../assets/hero-image.png"; // 🧱 change this to your actual image path

const AboutUs = () => {
  return (
    <section className="bg-white text-gray-900 py-16 px-6 md:px-12 lg:px-24 font-[Satoshi] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
        
        {/* Left Text */}
        <div className="space-y-5 z-10">
          <p className="text-sm text-blue-500 font-medium">
            Welcome to Buildlinks
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            About <span className="text-blue-600">Us</span>
          </h2>
          <h3 className="text-2xl font-semibold text-blue-700">
            Where <span className="text-gray-900">Our links</span>
          </h3>
          <p className="text-gray-600 leading-relaxed max-w-md">
            Certified builders, plumbers, and electricians across Zimbabwe — 
            compare, connect, and hire with confidence.
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2 rounded-md transition">
            Learn More
          </button>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center lg:justify-end">
          <img
            src={workerImg}
            alt="Builder"
            className="w-[320px] md:w-[420px] lg:w-[460px] object-contain z-0 select-none drop-shadow-lg"
          />
          <div className="absolute top-10 right-0 w-[300px] h-[300px] bg-blue-100 rounded-full blur-3xl opacity-40 -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
