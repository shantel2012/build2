// import React from 'react';
// import AboutHeroImage from '../assets/about-us-hero.png';

// const AboutHero = () => {
//   return (
//     <section className="bg-white pt-20 pb-10">
//       <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
//         <div className="md:w-1/2 text-left">
//           <h2 className="text-sm font-bold text-blue-500 uppercase mb-2">Welcome to Buildlinks</h2>
//           <h1 className="text-5xl font-bold mb-4">About Us</h1>
//           <h3 className="text-2xl font-semibold text-gray-700 mb-4">Where Our links</h3>
//           <p className="text-gray-600 mb-8 max-w-lg">
//             Certified builders, plumbers, and electricians across Zimbabwe — compare, connect, and hire with confidence.
//           </p>
//           <button className="bg-blue-500 text-white px-8 py-3 rounded-md hover:bg-blue-600 font-semibold">
//             Learn More
//           </button>
//         </div>
//         <div className="md:w-1/2 mt-8 md:mt-0">
//           <img src={AboutHeroImage} alt="Worker" className="w-full h-auto" />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutHero;


import React from 'react';
import AboutHeroImage from '../assets/hero-image.png';

const AboutHero = () => {
  return (
    <section className="relative bg-white min-h-[80vh] md:min-h-[90vh] flex items-center pt-20 md:pt-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between w-full h-full">
        
        {/* Left Text Section */}
        <div className="md:w-1/2 text-left space-y-3 md:space-y-4">
          <h2 className="text-xs md:text-sm font-bold text-blue-500 uppercase">Welcome to Buildlinks</h2>
          <h1 className="text-3xl md:text-5xl font-bold">About Us</h1>
          <h3 className="text-lg md:text-2xl font-semibold text-gray-700">Where Our Links</h3>
          <p className="text-gray-600 max-w-md text-sm md:text-base">
            Certified builders, plumbers, and electricians across Zimbabwe — compare, connect, and hire with confidence.
          </p>
          <button className="bg-blue-500 text-white px-6 md:px-8 py-2 md:py-3 rounded-md hover:bg-blue-600 font-semibold transition">
            Learn More
          </button>
        </div>

        {/* Right Image Section */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src={AboutHeroImage}
            alt="Worker"
            className="w-full max-w-md md:max-w-xl h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
