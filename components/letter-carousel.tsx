"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { image: "/images/homepage/1.png", title: "Skill Assessment", subtitle: "The World's Largest Skill Assessment Library" },
  { image: "/images/homepage/2.png", title: "Hiring Simplified", subtitle: "Authenticate skills and make confident hiring decisions" },
  { image: "/images/homepage/3.png", title: "Verified Skills", subtitle: "Identify talent through trusted skill assessments" },
  { image: "/images/homepage/4.png", title: "Skill Excellence", subtitle: "Discover the difference SkillKwiz can make in your organization" },
];

export default function LetterCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = (direction: number) => setActive((current) => (current + direction + slides.length) % slides.length);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section aria-label="SkillKwiz featured banners" className="mx-auto w-full max-w-7xl px-4 md:px-6">
      <div className="relative isolate overflow-hidden rounded-2xl bg-[#06234d] shadow-xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="relative h-[300px] sm:h-[380px] md:h-[470px]">
          {slides.map((slide, index) => (
            <div key={slide.image} className={`absolute inset-0 transition-opacity duration-700 ${index === active ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={index !== active}>
              <Image src={slide.image} alt={slide.title} fill priority={index === 0} sizes="(max-width: 768px) 100vw, 1200px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#001b42]/70 via-[#001b42]/25 to-transparent" />
              <div className="absolute bottom-10 left-8 right-8 md:bottom-14 md:left-16 max-w-xl text-white">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#f6c648]">SkillKwiz</p>
                <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">{slide.title}</h2>
                <p className="mt-3 max-w-lg text-sm sm:text-base md:text-lg text-white/95">{slide.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => move(-1)} aria-label="Previous banner" className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#00418d] shadow hover:bg-white"><ChevronLeft /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next banner" className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#00418d] shadow hover:bg-white"><ChevronRight /></button>
        <div className="absolute bottom-4 right-6 z-20 flex gap-2">
          {slides.map((slide, index) => <button key={slide.image} type="button" aria-label={`Show banner ${index + 1}`} aria-current={index === active} onClick={() => setActive(index)} className={`h-2.5 rounded-full transition-all ${index === active ? "w-8 bg-[#f6c648]" : "w-2.5 bg-white/75"}`} />)}
        </div>
      </div>
    </section>
  );
}
