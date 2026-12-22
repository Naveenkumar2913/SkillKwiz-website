import Link from "next/link";

export default function WhyChooseSection() {
  const cards = [
    {
      title: "Skill Library",
      description:
        "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
      image: "/images/homepage/books.gif",
      rotation: "md:-rotate-3",
    },
    {
      title: "Secure Testing",
      description:
        "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition and security numbers, which are periodically validated throughout the test.",
      image: "/images/homepage/guard.gif",
      rotation: "",
    },
    {
      title: "Flexible Pricing",
      description:
        "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
      image: "/images/homepage/dollar.gif",
      rotation: "md:rotate-3",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#00418d] py-16 md:py-20">
      {/* Background Images */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-1/2">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-70"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 h-1/2">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-70"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="/images/homepage/home_globe.gif"
              alt=""
              aria-hidden="true"
              className="w-full max-w-2xl object-contain opacity-40"
            />
          </div>
        </div>

        <div className="absolute inset-0 bg-[#003875]/40" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        {/* Heading */}
        <div className="mb-12 text-center text-white md:mb-14">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
            Why Choose Skill
            <span className="text-[#f73e5d]">Kwiz</span>?
          </h2>

          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-white/95 md:text-base">
            Discover our unique value propositions designed to enhance your
            recruitment strategy. Experience the difference SkillKwiz can
            make in your organization.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 items-stretch justify-items-center gap-8 py-4 md:grid-cols-3 md:gap-7 lg:gap-10">
          {cards.map((card, index) => (
            <div
              key={card.title}
              className={`why-card ${card.rotation} flex min-h-[370px] w-full max-w-[380px] flex-col items-center rounded-2xl border border-white/60 bg-white p-7 text-center shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl md:min-h-[400px]`}
              style={{
                animationDelay: `${index * 0.5}s`,
              }}
            >
              {/* Icon */}
              <div className="mb-6 flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#c3dfff] p-2 shadow-md">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>

              {/* Title */}
              <h3 className="mb-4 text-xl font-bold text-[#00418d] md:text-2xl">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-7 text-gray-700">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="relative z-20 mt-14 text-center text-white md:mt-20">
          <h3 className="mb-4 text-2xl font-bold md:text-3xl">
            Join the Talent Revolution
          </h3>

          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed md:text-base">
            Take the first step towards transforming your hiring process.
            Make selections in line with our tried and tested platform.
          </p>

          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-md bg-[#f7d03e] px-8 py-3 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-300"
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* Floating Card Animation */}
      <style jsx>{`
        .why-card {
          animation: floatCard 5s ease-in-out infinite;
          will-change: transform;
        }

        @keyframes floatCard {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .why-card {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}