"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[480px] bg-[#00418d] text-white overflow-hidden pt-24">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="/images/homepage/banner_video.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 bg-[#00418d]/60 z-[1]" />

        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold text-center mb-6">
            ELEVATE YOUR BUSINESS
          </h1>

          <p className="text-center max-w-3xl mx-auto text-sm md:text-base leading-relaxed mb-8">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>

          <div className="flex justify-center">
            <Link
              href="/signup"
              className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-[#e52d4d] transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>

        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 pointer-events-none z-[2]">
          <Image
            src="/images/homepage/home_globe.gif"
            alt="SkillKwiz assessment platform"
            width={600}
            height={400}
            className="w-full h-full object-contain"
          />
        </div>
      </section>

      {/* Vision, Mission and Purpose */}
      <section className="w-full bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">

            {/* Vision */}
            <div className="group bg-white p-7 rounded-xl shadow-lg border border-gray-100 hover:bg-[#00418d] hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center min-h-[300px]">
              <Image
                src="/images/aboutpage/eye.gif"
                alt="Our Vision"
                width={200}
                height={200}
                className="w-auto h-32 object-contain mb-5"
              />

              <h3 className="text-[#272727] font-bold text-xl group-hover:text-white transition-colors">
                OUR VISION
              </h3>

              <p className="text-sm text-gray-600 group-hover:text-white leading-relaxed mt-4">
                We envision a future where skill assessments empower companies
                to grow confidently by hiring and developing talent based on
                data, not guesswork.
              </p>
            </div>

            {/* Mission */}
            <div className="group bg-white p-7 rounded-xl shadow-lg border border-gray-100 hover:bg-[#00418d] hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center min-h-[300px]">
              <Image
                src="/images/aboutpage/mission.gif"
                alt="Our Mission"
                width={200}
                height={200}
                className="w-auto h-32 object-contain mb-5"
              />

              <h3 className="text-[#272727] font-bold text-xl group-hover:text-white transition-colors">
                OUR MISSION
              </h3>

              <p className="text-sm text-gray-600 group-hover:text-white leading-relaxed mt-4">
                We envision a future where skill assessments empower companies
                to grow confidently by hiring and developing talent based on
                data, not guesswork.
              </p>
            </div>

            {/* Purpose */}
            <div className="group bg-white p-7 rounded-xl shadow-lg border border-gray-100 hover:bg-[#00418d] hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center min-h-[300px]">
              <Image
                src="/images/aboutpage/purpose.gif"
                alt="Our Purpose"
                width={200}
                height={200}
                className="w-auto h-32 object-contain mb-5"
              />

              <h3 className="text-[#272727] font-bold text-xl group-hover:text-white transition-colors">
                OUR PURPOSE
              </h3>

              <p className="text-sm text-gray-600 group-hover:text-white leading-relaxed mt-4">
                We envision a future where skill assessments empower companies
                to grow confidently by hiring and developing talent based on
                data, not guesswork.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full bg-white py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-10 items-center">

            {/* About Text */}
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-6">
                Who We Are?
              </h2>

              <p className="text-[#272727] mb-6 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>

              <p className="text-sm text-[#272727] mb-4 leading-relaxed">
                "SkillKwiz has a single purpose and that is to create
                stakeholder value..."
              </p>

              <p className="text-sm text-[#272727]">
                - Venugopal B A
                <br />
                CEO, SkillKwiz
              </p>
            </div>

            {/* About Images */}
            <div className="w-full md:w-1/2 grid grid-cols-3 gap-3 items-center">
              <Image
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team collaboration"
                width={250}
                height={350}
                className="rounded-lg w-full h-auto object-cover animate-float-delay-2"
              />

              <Image
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Team collaboration"
                width={250}
                height={350}
                className="rounded-lg w-full h-auto object-cover animate-float-delay-1"
              />

              <Image
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Team collaboration"
                width={250}
                height={350}
                className="rounded-lg w-full h-auto object-cover animate-float-delay-2"
              />
            </div>

          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-10 items-center">

            {/* CEO Image */}
            <div className="w-full md:w-1/3 max-w-sm">
              <div className="relative">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="CEO Venugopal B A"
                    width={300}
                    height={300}
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-xl">
                  CEO
                </div>
              </div>
            </div>

            {/* CEO Description */}
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-6 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the
                services sector gave birth to the vision that is SkillKwiz
                today.
              </p>

              <p className="text-[#272727] leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="w-full bg-white py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#00418d] text-center mb-8">
            Discover SkillKwiz
          </h2>

          <div className="relative w-full overflow-hidden rounded-xl shadow-xl bg-black">
            <video
              className="w-full aspect-video object-contain"
              controls
              playsInline
              preload="metadata"
              poster="/images/aboutpage/about_video.png"
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />

              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}