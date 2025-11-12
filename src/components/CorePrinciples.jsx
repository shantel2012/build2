import React from "react";
import { FaEye, FaTrophy } from "react-icons/fa";
import workerImg from "../assets/workerImg.jpg";
import bgRight from "../assets/bg.jpg";

const CorePrinciples = () => {
  return (
    <section className="relative overflow-hidden text-white pb-16 bg-[#00A9F4]">
      {/* Left angled blue background */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-[#00A9F4] clip-path-left z-[1]" />

      {/* Right background image */}
      <div
        className="absolute top-0 right-0 w-3/5 h-full bg-cover bg-center opacity-40 blur-[2px] z-0"
        style={{ backgroundImage: `url(${bgRight})` }}
      ></div>

      {/* Title */}
      <div className="relative z-10 px-4 md:px-8 mt-6">
        <h2 className="text-xs md:text-sm font-semibold uppercase mb-2">
          Our mission
        </h2>
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
          Discover the <span className="text-white">Core Principles</span> That Guide Us
        </h3>
      </div>

      {/* Main content */}
      <div className="relative z-20 flex flex-col lg:flex-row justify-center items-center mt-8 md:mt-10 px-4 gap-6 md:gap-10">
        <div className="w-full max-w-[280px] md:w-[260px] order-2 lg:order-1">
          <img
            src={workerImg}
            alt="worker"
            className="rounded-2xl object-cover w-full shadow-lg"
          />
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-4 md:gap-6 order-1 lg:order-2">
          {/* Vision card */}
          <div className="bg-white text-black rounded-xl p-4 md:p-6 w-full max-w-[320px] shadow-lg text-center relative">
            <div className="bg-[#00A9F4] text-white text-lg md:text-xl w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-md mx-auto mb-3">
              <FaEye />
            </div>
            <h3 className="text-[#00A9F4] font-bold text-base md:text-lg mb-2">Our Vision</h3>
            <p className="text-xs md:text-sm leading-relaxed">
              To be Zimbabwe's leading digital platform for connecting people
              with trusted, skilled service providers in the construction,
              plumbing, and electrical sectors—empowering communities through
              accessible, reliable, and professional services.
            </p>
            <span className="absolute bottom-2 right-4 text-[#00A9F4] text-lg md:text-xl font-bold">
              "
            </span>
          </div>

          {/* Mission card */}
          <div className="bg-white text-black rounded-xl p-4 md:p-6 w-full max-w-[320px] shadow-lg text-center relative">
            <div className="bg-[#00A9F4] text-white text-lg md:text-xl w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-md mx-auto mb-3">
              <FaTrophy />
            </div>
            <h3 className="text-[#00A9F4] font-bold text-base md:text-lg mb-2">Our Mission</h3>
            <ul className="text-xs md:text-sm leading-relaxed text-left list-disc list-inside">
              <li>
                To simplify the way Zimbabweans find and hire
                construction-related professionals through a smart,
                user-friendly online marketplace.
              </li>
              <li>
                To support tradespeople and companies by giving them tools to
                grow their visibility, manage leads, and build their
                reputations.
              </li>
            </ul>
            <span className="absolute bottom-2 right-4 text-[#00A9F4] text-lg md:text-xl font-bold">
              "
            </span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="relative z-20 mt-8 md:mt-12 mx-4 md:mx-8 bg-[#2e7695] rounded-[20px] md:rounded-[40px] flex flex-wrap justify-around items-center py-4 md:py-6 px-4 text-center shadow-lg">
        <div className="mb-4 md:mb-0">
          <h3 className="text-xl md:text-2xl font-bold">290k</h3>
          <p className="text-[#E6F9FF] text-xs md:text-sm">Years Of Experience</p>
        </div>
        <div className="mb-4 md:mb-0">
          <h3 className="text-xl md:text-2xl font-bold">1,550</h3>
          <p className="text-[#E6F9FF] text-xs md:text-sm">Project Done</p>
        </div>
        <div className="mb-4 md:mb-0">
          <h3 className="text-xl md:text-2xl font-bold">98%</h3>
          <p className="text-[#E6F9FF] text-xs md:text-sm">Success Rate</p>
        </div>
        <div className="mb-4 md:mb-0">
          <h3 className="text-xl md:text-2xl font-bold">25</h3>
          <p className="text-[#E6F9FF] text-xs md:text-sm">Years of Experience</p>
        </div>
      </div>
    </section>
  );
};

export default CorePrinciples;
