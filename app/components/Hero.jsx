"use client";

import Image from "next/image";
import { useState } from "react";
import EnquiryModal from "./EnquiryModal";

const highlights = [
  "Tailored Solutions",
  "Industry Insights",
  "Expert Guidance",
];

function CheckIcon() {
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#1bb45e] text-[#1bb45e]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-3.5 w-3.5"
        aria-hidden="true"
      >
        <path
          d="M6 12.5 10 16l8-9"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <section
        id="home"
        className="mx-auto mt-5 w-full max-w-[1330px] px-4 sm:px-5  lg:px-0"
      >
        <div className="relative w-full overflow-hidden rounded-[28px] border border-[#d9e2ee] bg-[#eef4fb] px-6 py-12 shadow-[0_10px_30px_rgba(34,63,111,0.08)] sm:px-10 lg:min-h-[505px] lg:px-14 lg:py-0">
          <div className="grid items-center gap-8 lg:min-h-[505px] lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-[620px] py-4 lg:py-10">
              <h1 className="max-w-[620px] text-[44px] font-bold leading-[0.98] tracking-[-0.04em] text-black sm:text-[58px] lg:text-[64px]">
                Next-Gen <span className="text-[#2d6fe5]">Expertise</span>
                <br />
                For Your <span className="text-[#2d6fe5]">Enterprise</span>
              </h1>

              <p className="mt-10 max-w-[520px] text-[24px] leading-[1.35] tracking-[-0.02em] text-black">
                Cultivate high-performance
                <br className="hidden sm:block" /> teams through expert learning.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 text-[14px] font-medium text-black sm:text-[16px]">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckIcon />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="mt-12 inline-flex rounded-[10px] bg-[#2d6fe5] px-7 py-3.5 text-[18px] font-semibold text-white shadow-[0_10px_24px_rgba(45,111,229,0.34)] transition hover:bg-[#1f5ccc]"
              >
                Enquire Now
              </button>
            </div>

            <div className="relative flex min-h-[320px] items-end justify-center lg:min-h-[505px]">
              <div className="absolute right-14 top-14 h-48 w-48 rounded-full bg-[#cddff9] blur-3xl" />
              <div className="absolute bottom-12 left-12 h-36 w-36 rounded-full bg-white/70 blur-3xl" />
              <div className="relative h-[300px] w-full max-w-[610px] sm:h-[360px] lg:h-[505px] lg:max-w-[620px]">
                <Image
                  src="/hero.webp"
                  alt="Enterprise learning professionals"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryModal open={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
