import React from "react";
import BlueStrings from "../assets/Group 171.png";
import YellowStrings from "../assets/Group 172.png";
import OrangeStrings from "../assets/Group 173.png";
import GreenStrings from "../assets/Group 174.png";
import RedStrings from "../assets/Group 175.png";

import kly from "../assets/kly.jpg"; // ✅ replace with your actual image
import bgh from "../assets/bgh.jpg";
import man from "../assets/man.jpg";
import pep from "../assets/pep.jpg";

const Professionals = () => {
  const professionals = [
    {
      id: 1,
      name: "Samuel Moyo",
      title: "Construction Specialist",
      image: kly,
      description:
        "Specializes in residential and commercial construction, including roofing, tiling, and renovations.",
      string: YellowStrings,
    },
    {
      id: 2,
      name: "Grace Ncube",
      title: "Professional Plumber",
      image: pep,
      description:
        "Experienced in pipework, bathroom fitting, and water system repairs.",
      string: OrangeStrings,
    },
    {
      id: 3,
      name: "John Chikwara",
      title: "Certified Electrician",
      image: bgh,
      description:
        "Certified electrician offering wiring, lighting, and solar power installations.",
      string: GreenStrings,
    },
    {
      id: 4,
      name: "Buildwise Contractors",
      title: "Construction Company",
      image: man,
      description:
        "A trusted team of builders with a strong portfolio in housing development and structural renovations.",
      string: RedStrings,
    },
  ];

  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Blue background decoration */}
      <img
        src={BlueStrings}
        alt="Blue Strings"
        className="absolute top-0 right-0 w-[60%] md:w-[50%] opacity-90 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <div className="text-left max-w-4xl mb-12">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full mb-3">
            Featured Service Providers
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            Meet Top-Rated Professionals Ready{" "}
            <span className="text-blue-500">to Work With You</span>
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl">
            We highlight trusted and highly-rated service providers from across
            Zimbabwe. These professionals have demonstrated excellence in their
            work, received outstanding client reviews, and are verified by our
            team.
          </p>
        </div>

        {/* Professionals List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mt-10">
          {professionals.map((pro) => (
            <div
              key={pro.id}
              className="flex items-center gap-4 relative group hover:scale-[1.02] transition-all duration-300"
            >
              {/* Profile Image */}
              <div className="w-32 h-32 md:w-52 md:h-52 rounded-full overflow-hidden border-8 border-white shadow-2xl flex-shrink-0 z-10">
                <img
                  src={pro.image}
                  alt={pro.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card */}
              <div className="flex-1 bg-blue-600 rounded-2xl p-6 md:p-10 text-white relative md:-ml-14 md:pl-14 shadow-xl max-w-full md:max-w-xl border border-blue-700">
                {pro.string && (
                  <img
                    src={pro.string}
                    alt="Decorative String"
                    className="absolute top-0 right-0 w-[55%] opacity-50 pointer-events-none"
                  />
                )}

                <div className="relative z-10">
                  <h4 className="text-lg font-bold">{pro.name}</h4>
                  <p className="font-semibold opacity-90 text-sm">
                    {pro.title}
                  </p>
                  <p className="text-sm mt-2 opacity-90 leading-snug">
                    {pro.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition">
            View more
          </button>
        </div>
      </div>
    </section>
  );
};

export default Professionals;
