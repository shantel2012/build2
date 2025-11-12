// import React from 'react';
// import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

// const JobRequest = () => {
//   return (
//     <section className="py-12 sm:py-16 bg-white">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
//           <div className="lg:w-1/2 w-full">
//             <h2 className="text-xs sm:text-sm font-bold text-blue-500 uppercase mb-2">Get Started</h2>
//             <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">Post a Job Request</h3>
//             <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
//               <div className="relative">
//                 <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                 <input type="text" placeholder="Name" className="w-full pl-10 pr-4 py-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
//               </div>
//               <div className="relative">
//                 <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                 <input type="email" placeholder="Email" className="w-full pl-10 pr-4 py-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
//               </div>
//               <div className="relative">
//                 <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                 <input type="text" placeholder="Phone Number" className="w-full pl-10 pr-4 py-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
//               </div>
//               <div className="relative">
//                 <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
//                 <input type="text" placeholder="City" className="w-full pl-10 pr-4 py-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
//               </div>
//               <textarea placeholder="Describe Your Project" rows="4" className="sm:col-span-2 p-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
//               <div className="sm:col-span-2 text-center">
//                 <button type="submit" className="bg-blue-500 text-white px-8 py-3 rounded-md hover:bg-blue-600 font-semibold inline-flex items-center gap-2 transition">
//                   <FaPaperPlane />
//                   Submit Request
//                 </button>
//               </div>
//             </form>
//           </div>
//           <div className="lg:w-1/2 w-full mt-8 lg:mt-0">
//             <h4 className="font-bold text-lg sm:text-xl mb-4">Job Details</h4>
//             <ul className="space-y-3 text-sm sm:text-base text-gray-600">
//               <li className="flex items-center gap-2">
//                 <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
//                 <strong>Project Type:</strong> General Construction
//               </li>
//               <li className="flex items-center gap-2">
//                 <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
//                 <strong>Budget:</strong> $5,000 - $10,000
//               </li>
//               <li className="flex items-center gap-2">
//                 <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
//                 <strong>Timeline:</strong> 2-4 Weeks
//               </li>
//               <li className="flex items-center gap-2">
//                 <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
//                 <strong>Location:</strong> Harare, Zimbabwe
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default JobRequest;





import React, { useState } from "react";
import key from "../assets/key.png"; // ✅ make sure this file exists in src/assets/

const JobRequestForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    age: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting form:", form);
    alert("Form submitted! (Check console for details)");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-white p-4">
      <div className="w-full max-w-6xl bg-white shadow-lg rounded-xl p-8 border border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Left Section */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-medium">
                job post
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-8">
              Post a <span className="text-blue-600">Job Request</span>
            </h1>

            <form
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              onSubmit={handleSubmit}
            >
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Name"
                className="border rounded-md p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="Email"
                className="border rounded-md p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="text"
                placeholder="Phone Number"
                className="border rounded-md p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                type="text"
                placeholder="Location"
                className="border rounded-md p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                name="age"
                value={form.age}
                onChange={handleChange}
                type="number"
                placeholder="Age"
                className="border rounded-md p-3 w-full focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Detailed Description"
                rows={4}
                className="border rounded-md p-3 w-full md:col-span-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <div className="md:col-span-2 text-left">
                <button
                  type="submit"
                  className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 rounded-md font-semibold transition"
                >
                  Post now
                </button>
              </div>
            </form>
          </div>

          {/* Right Section */}
          <div className="w-full md:w-1/3">
            <div className="relative flex flex-col items-center">
              <div className="mb-4">
                <img
                  src={key}
                  alt="Job Illustration"
                  className="w-32 h-32 object-contain"
                />
              </div>

              <div className="w-full border rounded-xl shadow-sm p-4 bg-gray-50">
                <h2 className="font-semibold text-gray-800 mb-3 border-b pb-2">
                  Job Details
                </h2>
                <ul className="space-y-3 text-gray-600">
                  <li>Department</li>
                  <li>Job Type</li>
                  <li>Offered Salary</li>
                  <li>Portfolio</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobRequestForm;
