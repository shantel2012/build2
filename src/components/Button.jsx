import React from "react";

const ButtonLayout = () => {
  return (
    <div className="flex flex-col items-center gap-3 p-4 w-full">
      {/* Top row */}
      <div className="flex gap-3 flex-wrap justify-center">
        <button className="bg-[#00B7FF] text-white font-semibold px-5 py-2 rounded-full shadow-sm">
          All
        </button>
        <button className="border border-[#00B7FF] text-[#00B7FF] bg-white font-semibold px-5 py-2 rounded-full hover:bg-[#00B7FF] hover:text-white transition">
          Builders
        </button>
        <button className="border border-[#00B7FF] text-[#00B7FF] bg-white font-semibold px-5 py-2 rounded-full hover:bg-[#00B7FF] hover:text-white transition">
          Plumber
        </button>
        <button className="border border-[#00B7FF] text-[#00B7FF] bg-white font-semibold px-5 py-2 rounded-full hover:bg-[#00B7FF] hover:text-white transition">
          Company
        </button>
      </div>

      {/* Bottom row */}
      <div className="flex gap-3 justify-center">
        <button className="border border-[#00B7FF] text-[#00B7FF] bg-white font-semibold px-5 py-2 rounded-full hover:bg-[#00B7FF] hover:text-white transition">
          Plumber
        </button>
        <button className="border border-[#00B7FF] text-[#00B7FF] bg-white font-semibold px-5 py-2 rounded-full hover:bg-[#00B7FF] hover:text-white transition">
          Party tome
        </button>
        <button className="border border-[#00B7FF] text-[#00B7FF] bg-white font-semibold px-5 py-2 rounded-full hover:bg-[#00B7FF] hover:text-white transition">
          Job
        </button>
      </div>
    </div>
  );
};

export default ButtonLayout;
