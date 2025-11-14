import React from 'react';
import mhf from '../assets/mhf.jpg';
import day from '../assets/day.jpg';
import mone from '../assets/mone.jpg';
import sart from '../assets/sart.jpg';
import sway from '../assets/sway.jpg';
import say from '../assets/say.jpg';
import fly from '../assets/fly.jpg';
import elect from '../assets/elect.jpg';
import gallery from '../assets/gallery.jpg';

export default function GalleryPage() {
  const IMAGES = [
    { src: mhf, alt: "Plumbing work", category: "Plumbing" },
    { src: day, alt: "Electrical work", category: "Electrical" },
    { src: mone, alt: "Construction project", category: "Construction" },
    { src: sart, alt: "Piping installation", category: "Plumbing" },
    { src: sway, alt: "Wiring setup", category: "Electrical" },
    { src: say, alt: "Building construction", category: "Construction" },
    { src: fly, alt: "Water fitting", category: "Plumbing" },
    { src: elect, alt: "Sewage piping", category: "Plumbing" },
    { src: mhf, alt: "Earthworks project", category: "Construction" },
  ];

  const [activeCategory, setActiveCategory] = React.useState("All");
  const [lightboxIndex, setLightboxIndex] = React.useState(null);

  const categories = React.useMemo(() => [
    "All",
    ...Array.from(new Set(IMAGES.map(i => i.category))),
  ], []);

  const filtered = React.useMemo(() => {
    if (activeCategory === "All") return IMAGES;
    return IMAGES.filter(i => i.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = idx => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = e => {
    e?.stopPropagation?.();
    setLightboxIndex(i => (i === 0 ? filtered.length - 1 : i - 1));
  };
  const nextImage = e => {
    e?.stopPropagation?.();
    setLightboxIndex(i => (i === filtered.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative h-[80vh] md:h-[90vh] flex items-center justify-center bg-cover bg-center md:bg-top animate-fade-in"
        style={{ backgroundImage: `url(${gallery})` }} // ✅ Hero uses gallery image
      >
        {/* Dark overlay for text visibility */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Text Content */}
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <h2 className="text-base md:text-lg font-light tracking-wide">
            Welcome to Buildlinks
          </h2>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-3 leading-tight">
            OUR GALLERY
          </h1>
          <p className="text-lg md:text-xl mt-6 leading-relaxed max-w-3xl mx-auto">
            Certified builders, plumbers, and electricians across Zimbabwe —{" "}
            <span className="text-blue-400 font-semibold">compare, connect</span>, 
            and hire with confidence.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 md:py-16 px-4 md:px-6 lg:px-20">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-8 md:mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 md:px-4 py-2 text-sm md:text-base rounded-full border transition-colors shadow-sm ${
                activeCategory === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white/80 text-gray-800 border-gray-200 hover:bg-blue-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto">
          {filtered.map((img, idx) => (
            <button
              key={img.src + idx}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-xl overflow-hidden shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label={`Open ${img.alt} image`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="object-cover w-full h-48 md:h-64 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
              <span className="absolute bottom-2 md:bottom-3 left-2 md:left-3 text-white text-xs md:text-sm font-medium px-2 py-1 rounded bg-black/50 backdrop-blur">
                {img.category}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-2 md:p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-w-6xl w-full max-h-full" onClick={e => e.stopPropagation()}>
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].alt}
              className="w-full max-h-[85vh] md:max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />

            {/* Controls */}
            <button
              onClick={closeLightbox}
              className="absolute top-2 md:top-3 right-2 md:right-3 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 md:p-2.5 text-lg md:text-xl"
              aria-label="Close"
            >
              ✕
            </button>
            <button
              onClick={prevImage}
              className="absolute left-1 md:left-2 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 md:p-3 text-xl md:text-2xl"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              onClick={nextImage}
              className="absolute right-1 md:right-2 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 md:p-3 text-xl md:text-2xl"
              aria-label="Next image"
            >
              ›
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-2 md:bottom-3 left-1/2 -translate-x-1/2 text-white bg-black/50 backdrop-blur rounded-full px-3 py-1 text-sm">
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
