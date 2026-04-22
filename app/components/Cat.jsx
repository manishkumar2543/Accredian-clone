import { BarChart3, Monitor, PlayCircle } from "lucide-react";

const steps = [
  {
    id: "1",
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    icon: BarChart3,
  },
  {
    id: "2",
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    icon: Monitor,
  },
  {
    id: "3",
    title: "Flexible Program Delivery",
    description: "Deliver adaptable programs aligned with industry needs.",
    icon: PlayCircle,
  },
];

export default function Cat() {
  return (
    <section id="cat" className="mx-auto w-full bg-white px-4 py-14 sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center rounded-[28px] bg-[#EEF6FF] px-4 py-10 text-center sm:px-8 sm:py-12 lg:px-12">
        <h2 className="text-[28px] font-bold leading-tight text-[#111827] sm:text-[34px]">
          The <span className="text-blue-600">CAT Framework</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
          Our Proven Approach to{" "}
          <span className="text-blue-600">Learning Excellence</span>
        </p>

        <div className="mt-8 w-full sm:mt-10">
          <img
            src="/Cat-curve-img.svg"
            alt="framework"
            className="mx-auto w-full max-w-5xl object-contain"
          />
        </div>
      </div>

      <div className="mx-auto mt-14 flex w-full max-w-6xl flex-col items-center text-center sm:mt-16">
        <h2 className="max-w-3xl text-[28px] font-bold leading-tight text-[#111827] sm:text-[34px]">
          How We <span className="text-blue-600">Deliver Results</span> That
          Matter?
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
          A Structured Three-Step Approach to
          <span className="text-blue-600"> Skill Development</span>
        </p>

        <div className="mt-8 grid w-full gap-4 sm:mt-10 md:grid-cols-2 xl:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className="relative rounded-2xl border border-[#d6e3f5] bg-[#EFF6FF] px-5 py-6 shadow-[0_8px_24px_rgba(15,23,42,0.08)] sm:px-6"
              >
                <span className="absolute left-4 top-4 inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-white px-2 text-xs font-semibold text-[#4b5563] shadow-sm">
                  {step.id}
                </span>

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600">
                  <Icon className="text-white" size={26} />
                </div>

                <h3 className="text-lg font-semibold text-[#111827]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
