import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="overflow-hidden bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3 lg:gap-12">
          {/* Left Images */}
          <div className="relative mx-auto h-[380px] w-full max-w-[380px] sm:h-[430px] md:h-[420px]">
            <div className="animate-float absolute left-0 top-2 z-10 h-[72%] w-[76%] -rotate-12 transition-transform duration-500 ease-out hover:-rotate-6">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                fill
                priority
                sizes="(max-width: 768px) 75vw, 30vw"
                className="rounded-xl object-cover shadow-xl"
              />
            </div>

            <div className="animate-float-delay absolute bottom-0 left-[18%] h-[72%] w-[76%] -rotate-6 transition-transform duration-500 ease-out hover:rotate-0">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in technology environment"
                fill
                sizes="(max-width: 768px) 75vw, 30vw"
                className="rounded-xl object-cover shadow-xl"
              />
            </div>
          </div>

          {/* Centre Content */}
          <div className="relative z-20 w-full py-6 text-center md:py-0">
            <h2 className="mb-5 text-3xl font-bold leading-tight text-[#00418d] lg:text-4xl">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>

            <p className="text-base leading-relaxed text-gray-700 lg:text-lg">
              SkillKwiz ensures professionals are evaluated accurately in
              their chosen fields. Our secure testing centers provide
              authenticated skill assessments, giving you instant access to
              verified reports—eliminating the need for lengthy technical
              interviews.
            </p>
          </div>

          {/* Right Images */}
          <div className="relative mx-auto h-[380px] w-full max-w-[380px] sm:h-[430px] md:h-[420px]">
            <div className="animate-float absolute right-0 top-2 z-10 h-[72%] w-[76%] rotate-6 transition-transform duration-500 ease-out hover:rotate-3">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                fill
                sizes="(max-width: 768px) 75vw, 30vw"
                className="rounded-xl object-cover shadow-xl"
              />
            </div>

            <div className="animate-float-delay absolute bottom-0 right-[18%] h-[72%] w-[76%] rotate-6 transition-transform duration-500 ease-out hover:rotate-0">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional using a digital interface"
                fill
                sizes="(max-width: 768px) 75vw, 30vw"
                className="rounded-xl object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}