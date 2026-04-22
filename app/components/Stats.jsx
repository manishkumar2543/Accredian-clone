const stats = [
  {
    value: "10K+",
    description: "Professionals Trained For Exceptional Career Success",
  },
  {
    value: "200+",
    description: "Sessions Delivered With Unmatched Learning Excellence",
  },
  {
    value: "5K+",
    description: "Active Learners Engaged In Dynamic Courses",
  },
];

export default function Stats() {
  return (
    <section
      id="stats"
      className="mx-auto w-full max-w-[1365px] bg-white px-6 py-24 sm:px-10 lg:px-14 lg:py-28"
    >
      <div className="mx-auto max-w-[980px] text-center">
        <h2 className="text-[36px] font-bold tracking-[-0.04em] text-[#111827] sm:text-[46px]">
          Our <span className="text-[#2d6fe5]">Track Record</span>
        </h2>
        <p className="mt-3 text-[20px] tracking-[-0.02em] text-[#1f2937]">
          The Numbers Behind <span className="text-[#2d6fe5]">Our Success</span>
        </p>
      </div>

      <div className="mx-auto mt-20 grid max-w-[1120px] gap-12 md:grid-cols-3 md:gap-0">
        {stats.map((stat, index) => (
          <div
            key={stat.value}
            className={`flex flex-col items-center px-6 text-center ${
              index < stats.length - 1 ? "md:border-r md:border-[#d9e2ef]" : ""
            }`}
          >
            <div className="inline-flex min-w-[98px] justify-center rounded-full bg-[#d8e7ff] px-6 py-3 text-[24px] font-bold tracking-[-0.03em] text-[#2d6fe5]">
              {stat.value}
            </div>
            <p className="mt-6 max-w-[285px] text-[19px] leading-[1.45] tracking-[-0.02em] text-black">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
