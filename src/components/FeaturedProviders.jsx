import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import worker1 from "../assets/worker1.png";
import worker2 from "../assets/worker2.png";
import worker3 from "../assets/worker3.png";
import build from "../assets/workerImg.jpg";
import wave1 from "../assets/Group 171.png";
import curveBg from "../assets/Group 171.png";
import wave2 from "../assets/Group 172.png";
import wave3 from "../assets/Group 173.png";
import wave4 from "../assets/Group 174.png";

const providers = [
  {
    name: "Samuel Moyo",
    role: "Specializes in residential and commercial construction, including roofing, finishes, and renovations.",
    img: worker1,
    wave: wave1,
  },
  {
    name: "Grace Ncube",
    role: "Experienced in plumbing, bathroom upgrades, leak detections, and water system repairs.",
    img: worker2,
    wave: wave2,
  },
  {
    name: "John Chikwara",
    role: "Certified electrician offering wiring, lighting, and solar power installations.",
    img: worker3,
    wave: wave3,
  },
  {
    name: "Buildwise Contractors",
    role: "A national building development company, portfolio: housing developments and structured renovations.",
    img: build,
    wave: wave4,
  },
];

export default function FeaturedProviders() {
  return (
    <section className="relative bg-white px-4 md:px-10 lg:px-20 py-12 md:py-16 overflow-hidden">
      <img src={curveBg} alt="decor" className="pointer-events-none select-none absolute -right-8 md:-right-12 top-[-80px] h-[160%] opacity-60 -z-10" />
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center text-sm font-medium bg-blue-600 text-white px-3 py-1 rounded-full shadow-sm">
            Featured Service Providers
          </span>
          <div className="hidden sm:flex items-center gap-3 text-gray-700">
            <button className="h-9 w-9 rounded-full bg-white shadow border hover:bg-gray-50 grid place-items-center">
              <FaArrowLeft size={14} />
            </button>
            <button className="h-9 w-9 rounded-full bg-white shadow border hover:bg-gray-50 grid place-items-center">
              <FaArrowRight size={14} />
            </button>
          </div>
        </div>

        <h2 className="mt-4 text-2xl md:text-4xl font-bold text-gray-900">
          Meet Top-Rated Professionals Ready
        </h2>
        <h3 className="text-2xl md:text-4xl font-bold text-blue-600">to Work With You</h3>
        <p className="mt-3 text-gray-600 max-w-3xl text-sm md:text-base">
          We highlight trusted and high-rated service providers from across Zimbabwe. These professionals have
          demonstrated excellence in their work, received outstanding client reviews, and are ready to start. Whether
          you’re building a home, fixing a leak, or installing power systems — you’re in good hands.
        </p>

        <div className="relative">
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {providers.map((p, idx) => (
              <div key={p.name + idx} className="flex items-center gap-3">
                <div className="shrink-0 h-24 w-24 md:h-28 md:w-28 rounded-full overflow-hidden ring-4 ring-white shadow-md">
                  <img src={p.img} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="relative flex-1 bg-gradient-to-r from-sky-700 to-sky-900 text-white rounded-2xl shadow-lg p-4 pl-5 md:p-5 overflow-hidden">
                  <img src={p.wave} alt="decor" className="pointer-events-none absolute inset-y-0 right-0 h-full opacity-60" />
                  <div className="relative">
                    <p className="font-semibold text-base md:text-lg">{p.name}</p>
                    <p className="mt-1 text-xs md:text-sm text-blue-100 leading-relaxed pr-8">{p.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm md:text-base px-5 py-2 rounded-md shadow">
              View more
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
