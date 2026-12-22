"use client";

import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* Homepage Banner */}
      <section className="pt-20 pb-4 md:pt-24 md:pb-6">
        <LetterCarousel />
      </section>

      {/* Authenticate Skills */}
      <AuthenticateSkillsSection />

      {/* Why Choose SkillKwiz */}
      <WhyChooseSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Login Section */}
      <LoginSection />
    </main>
  );
}