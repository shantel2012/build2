import React from "react";
import Partner1 from "../assets/Partner 1.jpg";
import Partner2 from "../assets/Partner 2.jpg";
import Partner3 from "../assets/Partner 3.jpg";
import Partner4 from "../assets/Partner 4.jpg";

const Partners = () => {
  const logos = [
    { id: 1, src: Partner1, alt: "Partner 1" },
    { id: 2, src: Partner2, alt: "Partner 2" },
    { id: 3, src: Partner3, alt: "Partner 3" },
    { id: 4, src: Partner4, alt: "Partner 4" },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Left-aligned header */}
        <div className="text-left mb-8">
          <span className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-3 py-1 rounded-full mb-2">
            Featured Providers
          </span>

          <h2 className="text-2xl sm:text-3xl font-bold">
            Where <span className="text-blue-500">Our Links</span>
          </h2>
        </div>

        {/* Partner Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 justify-center">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 p-2 flex items-center justify-center"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;

