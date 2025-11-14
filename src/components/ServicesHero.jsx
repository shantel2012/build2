// // import React from 'react';
// // import ServicesHeroImage from '../assets/service-hero.jpg';

// // const ServicesHero = () => {
// //   return (
// //     <div
// //       className="bg-cover bg-center h-screen relative"
// //       style={{ backgroundImage: `url(${ServicesHeroImage})` }}
// //     >
// //       {/* Overlay for readability */}
// //       <div className="absolute inset-0 bg-black/40"></div>

// //       <div className="container mx-auto px-4 h-full flex flex-col justify-center items-start relative z-10 text-white">
// //         <h2 className="text-sm font-bold uppercase mb-2 text-gray-200">
// //           <span className='text-blue-500'>Welcome</span> to Buildlink
// //         </h2>
// //         <h1 className="text-5xl font-bold mb-4">
// //           Experts Near <span className='text-blue-500'>You</span>
// //         </h1>
// //         <p className="text-xl mb-8 max-w-xl">
// //           Where you find the best of the best certified featured service providers like Builder
// //         </p>
// //         <button className="bg-blue-500 text-white px-6 py-3 rounded-md hover:bg-blue-600 font-semibold">
// //           Explore More
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ServicesHero;







// import React from 'react';
// import { Play } from 'lucide-react';
// import ServicesHeroImage from '../assets/service-hero.jpg'; // your hero image

// const ServicesHero = () => {
//   return (
//     <div className="relative w-full h-screen overflow-hidden font-sans">
//       {/* Background Image */}
//       <img
//         src={ServicesHeroImage}
//         alt="Hero background"
//         className="absolute inset-0 w-full h-full object-cover"
//       />

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/40"></div>

//       {/* Hero Content */}
//       <div className="relative z-10 flex flex-col justify-center h-full px-10 md:px-20 text-white">
//         <h4 className="text-white-300 text-lg font-medium mb-2">
//           <span className="text-blue-500">Welcome</span> to Buildlink
//         </h4>
//         <h1 className="text-5xl md:text-6xl font-bold leading-tight">
//           Experts Near <span className="text-blue-500">You</span>
//         </h1>
//         <p className="text-gray-200 mt-3 text-lg max-w-2xl">
//           Where you find the best of the best certified featured service providers like Builder
//         </p>

//         {/* Button */}
//         <div className="flex items-center gap-3 mt-8">
//           <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full flex items-center gap-2 font-semibold transition">
//             Explore More <Play size={18} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ServicesHero;



import React from 'react';
import { Play } from 'lucide-react';
import ServicesHeroImage from '../assets/service-hero.jpg'; // your hero image
import workerImg from '../assets/hero-image.png';
import water from "../assets/water.jpg";
import water2 from "../assets/water2.jpg"


const ServicesHero = () => {
  return (
    <div className="relative w-full min-h-[85vh] md:min-h-screen overflow-hidden font-sans">
      {/* Background Image covering the entire hero */}
      <img
        src={ServicesHeroImage}
        alt="Hero background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      {/* Bottom blue gradient accent */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-sky-600/50 via-sky-500/20 to-transparent"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col justify-center min-h-[85vh] md:min-h-screen px-6 md:px-10 lg:px-20 text-white pt-16 md:pt-0">
        <h4 className="text-sm md:text-base font-medium mb-2">
          <span className="text-blue-500">Welcome</span> to Buildlinks
        </h4>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Experts Near <span className="text-blue-500">You</span>
        </h1>
        <p className="text-sky-300 mt-2 md:mt-3 text-sm md:text-base max-w-2xl">
          Where you find the best of the best certified featured service
          providers like :
        </p>
        <p className="mt-2 text-xl md:text-2xl font-bold">Builder</p>

        {/* Button */}
        <div className="flex items-center gap-3 mt-5 md:mt-6">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 md:px-6 py-2 md:py-2.5 rounded-md flex items-center gap-2 font-semibold transition">
            Explore more <Play size={16} />
          </button>
        </div>

        {/* Floating media cards and dots */}
        <div className="absolute left-1/2 -translate-x-1/2 md:left-auto md:right-12 bottom-8 flex items-center gap-3 md:gap-4">
          {/* Main card */}
          <div className="bg-white/95 backdrop-blur rounded-2xl shadow-lg p-1 md:p-1.5 border border-white/50">
            <img src={workerImg} alt="featured" className="h-20 w-28 md:h-24 md:w-32 object-cover rounded-xl" />
          </div>
          {/* Small chips */}
          <img src={water} alt="chip" className="h-12 w-12 md:h-14 md:w-14 object-cover rounded-2xl border-2 border-white/60 shadow" />
          <img src={water2} alt="chip" className="h-12 w-12 md:h-14 md:w-14 object-cover rounded-2xl border-2 border-white/60 shadow" />
        </div>

        {/* Slider dots */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-4 flex items-center gap-2 opacity-80">
          <span className="h-1.5 w-6 rounded-full bg-white/60"></span>
          <span className="h-1.5 w-1.5 rounded-full bg-white/40"></span>
          <span className="h-1.5 w-1.5 rounded-full bg-white/40"></span>
        </div>
      </div>
    </div>
  );
}
;

export default ServicesHero;
