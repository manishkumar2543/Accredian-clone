const domains = [
  {
    title: "Product & Innovation Hub",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
        <path
          d="M24 40h16M26 48h12M22 28c0-5.523 4.477-10 10-10s10 4.477 10 10c0 4.24-2.639 7.863-6.362 9.32A3 3 0 0 0 34 40h-4a3 3 0 0 0-1.638-2.68C24.64 35.863 22 32.24 22 28Z"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Gen-AI Mastery",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
        <path
          d="M24 18c0-3.314 2.686-6 6-6 1.83 0 3.468.82 4.568 2.113A7.981 7.981 0 0 1 38 13c4.418 0 8 3.582 8 8 0 .77-.109 1.514-.312 2.218C49.35 24.767 52 28.083 52 32c0 4.161-2.992 7.623-6.944 8.35A8 8 0 0 1 38 50c-2.279 0-4.335-.954-5.792-2.485A7.972 7.972 0 0 1 26 50a8 8 0 0 1-7.056-9.65C14.992 39.623 12 36.161 12 32c0-3.917 2.65-7.233 6.312-8.782A7.957 7.957 0 0 1 18 21c0-4.418 3.582-8 8-8 1.25 0 2.434.287 3.488.798"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M32 22v20M24 28l8 4 8-4M24 36l8 4 8-4"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Leadership Elevation",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
        <path
          d="M23 28a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM43 24a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM11 50c0-7.18 5.82-13 13-13h6c7.18 0 13 5.82 13 13M42 36h2c5.523 0 10 4.477 10 10v4"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Tech & Data Insights",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
        <path
          d="M16 42V30M28 42V20M40 42V12"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Operations Excellence",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
        <path
          d="M32 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM32 54a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM18 32a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM54 32a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM44.728 19.272a4 4 0 1 0-5.656-5.656 4 4 0 0 0 5.656 5.656ZM24.928 50.728a4 4 0 1 0-5.656-5.656 4 4 0 0 0 5.656 5.656ZM19.272 19.272a4 4 0 1 0 5.656-5.656 4 4 0 0 0-5.656 5.656ZM50.728 44.728a4 4 0 1 0-5.656 5.656 4 4 0 0 0 5.656-5.656Z"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="4" />
      </svg>
    ),
  },
  {
    title: "Digital Enterprise",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
        <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="4" />
        <path
          d="M8 32h48M32 8c7 7.5 10.5 15.5 10.5 24S39 48.5 32 56M32 8c-7 7.5-10.5 15.5-10.5 24S25 48.5 32 56"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Fintech Innovation Lab",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14" aria-hidden="true">
        <rect x="10" y="16" width="44" height="32" rx="6" stroke="currentColor" strokeWidth="4" />
        <circle cx="32" cy="32" r="5" stroke="currentColor" strokeWidth="4" />
        <path d="M16 32h4M44 32h4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
];

function DomainCard({ title, icon, centered = false }) {
  return (
    <div
      className={`rounded-[14px] border border-[#dce2ea] bg-white px-5 py-5 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ${
        centered ? "lg:col-start-2" : ""
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="text-[#3568e6]">{icon}</div>
        <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.03em] text-[#111827] sm:text-[18px]">
          {title}
        </h3>
      </div>
    </div>
  );
}

import { Check, X, GraduationCap, Briefcase } from "lucide-react";
export default function AccredianEdge() {
    const courses = [
  {
    title: "Program Specific",
    desc: "Certificate, Executive, Post Graduate Certificate",
    img: "/card-img/card1.webp"
  },
  {
    title: "Industry Specific",
    desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    img: "/card-img/card2.webp"
  },
  {
    title: "Topic Specific",
    desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    img: "/card-img/card3.webp"
  },
  {
    title: "Level Specific",
    desc: "Senior Leadership, Mid-Career Professionals, Freshers",
    img: "/card-img/card4.webp"
  }
];

  return (
    <section
      id="edge"
      className="mx-auto w-full max-w-[1365px] bg-white px-6 py-20 sm:px-10 lg:px-14 lg:py-24"
    >
      <div className="mx-auto max-w-[980px] text-center">
        <h2 className="text-[34px] font-bold tracking-[-0.04em] text-[#111827] sm:text-[42px]">
          Our <span className="text-[#2d6fe5]">Domain Expertise</span>
        </h2>
        <p className="mt-3 text-[18px] tracking-[-0.02em] text-[#1f2937]">
          <span className="text-[#2d6fe5]">Specialized Programs</span> Designed
          to Fuel Innovation
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[980px] gap-4 sm:gap-[18px] lg:mt-14 lg:grid-cols-3">
        {domains.slice(0, 6).map((domain) => (
          <DomainCard key={domain.title} title={domain.title} icon={domain.icon} />
        ))}
        <DomainCard
          key={domains[6].title}
          title={domains[6].title}
          icon={domains[6].icon}
          centered
        />
      </div>
    

    


    <div className="mt-12 bg-white px-2 sm:px-4">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">
          Tailored <span className="text-blue-600">Course Segmentation</span>
        </h2>
        <p className="text-gray-600 mt-2">
          Explore <span className="text-blue-600">Custom-fit Courses</span> Designed to Address Every Professional Focus
        </p>
      </div>

      {/* Cards */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 rounded-2xl sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        
        {courses.map((item, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:bg-gray-100 hover:shadow-xl lg:hover:scale-105"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-40 object-cover"
            />

            <div className="p-5 text-center">
              <h3 className="text-blue-600 font-semibold text-lg">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">
                {item.desc}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>

        
        <div className="px-0 py-12 sm:px-4">

      <div className="relative mx-auto flex max-w-6xl flex-col overflow-hidden rounded-[28px] bg-blue-600 px-5 py-8 text-white sm:px-8 sm:py-10 lg:flex-row lg:justify-between lg:px-12 lg:py-14">

        {/* LEFT SIDE */}
        <div className="max-w-md">
          <p className="mb-3 border-l-4 border-blue-300 pl-2 text-base sm:text-lg">
            Who Should Join?
          </p>

          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Strategic Skill <br /> Enhancement
          </h2>
        </div>

        {/* IMAGE */}
        <img
          src="/Skill.png"
          alt="img"
          className="mx-auto mt-8 w-full max-w-[260px] object-contain sm:max-w-[320px] lg:absolute lg:bottom-0 lg:left-8 lg:mt-0 lg:max-w-[340px]"
        />

        {/* RIGHT SIDE */}
        <div className="mt-10 flex w-full flex-col gap-6 lg:ml-auto lg:mt-0 lg:w-[52%]">

          {/* ROW 1 */}
          <div className="grid gap-6 sm:grid-cols-2">
            
            <div>
              <Check size={32} className="mb-2" />
              <h3 className="text-lg font-semibold sm:text-xl">Tech Professionals</h3>
              <p className="text-sm leading-6 opacity-90">
                Enhance expertise, embrace tech, drive innovation.
              </p>
            </div>

            <div>
              <X size={32} className="mb-2" />
              <h3 className="text-lg font-semibold sm:text-xl">Non-Tech Professionals</h3>
              <p className="text-sm leading-6 opacity-90">
                Adapt digitally, collaborate in tech environments.
              </p>
            </div>

          </div>

          {/* ROW 2 */}
          <div className="grid gap-6 sm:grid-cols-2">

            <div>
              <GraduationCap size={32} className="mb-2" />
              <h3 className="text-lg font-semibold sm:text-xl">Emerging Professionals</h3>
              <p className="text-sm leading-6 opacity-90">
                Develop powerful skills for rapid career growth.
              </p>
            </div>

            <div>
              <Briefcase size={32} className="mb-2" />
              <h3 className="text-lg font-semibold sm:text-xl">Senior Professionals</h3>
              <p className="text-sm leading-6 opacity-90">
                Strengthen leadership, enhance strategic decisions.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
    </section>
    
  );
}
