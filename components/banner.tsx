"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/images/homepage/1.png",
    alt: "SkillKwiz Banner 1",
  },
  {
    image: "/images/homepage/2.png",
    alt: "SkillKwiz Banner 2",
  },
  {
    image: "/images/homepage/3.png",
    alt: "SkillKwiz Banner 3",
  },
  {
    image: "/images/homepage/4.png",
    alt: "SkillKwiz Banner 4",
  },
];

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-white pt-[76px]">
      <div className="relative w-full">

        {/* Banner Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`transition-opacity duration-700 ${
              index === currentSlide
                ? "relative opacity-100"
                : "absolute inset-0 opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              width={1920}
              height={900}
              priority={index === 0}
              className="block w-full h-auto object-contain"
            />
          </div>
        ))}

        {/* Previous Button */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous banner"
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-[#00418d] p-2 md:p-3 rounded-full shadow-lg transition"
        >
          <ChevronLeft size={26} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next banner"
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-[#00418d] p-2 md:p-3 rounded-full shadow-lg transition"
        >
          <ChevronRight size={26} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-3">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to banner ${index + 1}`}
              className={`h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-8 bg-[#00418d]"
                  : "w-3 bg-gray-400 hover:bg-gray-600"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}