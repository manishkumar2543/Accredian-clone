"use client";
import { useState } from "react";
import { Headset, ArrowRight } from "lucide-react";
import EnquiryModal from "./EnquiryModal";

const footerLinks = [
  { label: "About", href: "https://accredian.com/About" },
  { label: "Blog", href: "https://blog.accredian.com/" },
  { label: "Why Accredian", href: "https://accredian.com/whyaccredian" },
];

const socialIcons = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/accredianlearn",
    viewBox: "0 0 24 24",
    path: "M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v4h4v-4h3l1-4h-4v-2c0-1.1.9-2 2-2Z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/accredianedu/",
    viewBox: "0 0 24 24",
    path: "M6.5 8.5A1.5 1.5 0 1 0 6.5 5.5a1.5 1.5 0 0 0 0 3ZM5 10h3v9H5zm5 0h2.9v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.6 2 3.6 4.7V19h-3v-3.9c0-.9 0-2.2-1.4-2.2s-1.6 1-1.6 2.1V19h-3z",
  },
  {
    label: "Twitter",
    href: "https://x.com/accredianedu",
    viewBox: "0 0 24 24",
    path: "M19.4 7.6c-.5.2-1 .4-1.6.4.6-.4 1-.9 1.2-1.6-.5.3-1.2.6-1.8.7A2.8 2.8 0 0 0 12.4 9c0 .2 0 .4.1.6-2.3-.1-4.4-1.2-5.8-2.9-.2.4-.4.9-.4 1.4 0 1 .5 1.9 1.3 2.4-.5 0-.9-.1-1.3-.3 0 1.4 1 2.6 2.3 2.9-.2.1-.5.1-.7.1-.2 0-.4 0-.5-.1.4 1.1 1.4 2 2.7 2A5.7 5.7 0 0 1 6 17.3 8 8 0 0 0 10.3 18.5c5.2 0 8.1-4.3 8.1-8v-.4c.5-.4 1-.8 1.4-1.4Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/accredian_edu",
    viewBox: "0 0 24 24",
    path: "M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm0 2a2 2 0 0 0-2 2v8c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm8.5 1.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCE0L_4ADPU2iyKnDJ0xRzyA",
    viewBox: "0 0 24 24",
    path: "M21.6 8.2a2.8 2.8 0 0 0-2-2C17.8 5.7 12 5.7 12 5.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 3.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-3.8ZM10 15.2V8.8l5.2 3.2Z",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const data = [
    [
      {
        logo: "/company/adp.svg",
        text: "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
      },
      {
        logo: "/company/bayer.svg",
        text: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
      },
    ],
    [
      {
        logo: "/company/ibm.png",
        text: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.",
      },
      {
        logo: "/company/crif.png",
        text: "Choosing Accredian for the learning & development of our employees was a beneficial decision. The value derived from the course is immense & their support team is always there to help our employees.",
      },
    ],
  ];

  return (
    <section id="testimonials" className="overflow-x-hidden bg-gray-100 pb-14 pt-16 text-center">
      <h2 className="text-3xl font-bold">
        Testimonials from <span className="text-blue-600">Our Partners</span>
      </h2>

      <p className="mt-2 text-gray-600">
        What <span className="text-blue-600">Our Clients</span> Are Saying
      </p>

      <div className="mx-auto mt-12 max-w-6xl overflow-hidden px-4 sm:px-0">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {data.map((group, i) => (
            <div
              key={i}
              className="flex min-w-full flex-col justify-center gap-6 md:flex-row"
            >
              {group.map((item, j) => (
                <div
                  key={j}
                  className="w-full rounded-xl bg-white p-8 text-left shadow-sm md:w-1/2 md:p-10"
                >
                  <img src={item.logo} alt="logo" className="mb-4 w-16" />
                  <p className="text-[16px] text-gray-700">"{item.text}"</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {data.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 cursor-pointer rounded-full ${
              index === i ? "bg-blue-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-[1240px] px-4 sm:px-6 lg:px-0">
        <div className="relative overflow-hidden rounded-2xl bg-[#2d6fe5] px-6 py-7 text-left text-white sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute -right-16 -top-32 h-[360px] w-[360px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-6 -top-16 h-[280px] w-[280px] rounded-full border border-white/12" />
          <div className="pointer-events-none absolute right-10 top-2 h-[190px] w-[190px] rounded-full border border-white/15" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-center gap-6">
              <div className="grid h-[82px] w-[82px] place-items-center rounded-2xl bg-white/95 text-[#2d6fe5] shadow-lg">
                <Headset size={40} strokeWidth={2.2} />
              </div>

              <div>
                <h3 className="text-3xl font-bold leading-tight tracking-[-0.02em]">
                  Want to Learn More About Our Training Solutions?
                </h3>
                <p className="mt-2 text-2xl font-semibold leading-snug">
                  Get Expert Guidance for Your Team&apos;s Success!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-10 py-5 text-[20px] font-semibold text-[#2d6fe5] transition hover:bg-blue-50"
            >
              Contact Us <ArrowRight size={28} />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-[1240px] px-4 text-left text-[#0f2544] sm:px-6 lg:px-0">
        <div className="flex flex-col justify-between gap-8 pb-6 md:flex-row md:items-start">
          <div>
            <a href="#home" className="inline-block leading-none">
              <div className="text-[28px] font-bold tracking-[-0.04em] text-[#2d6fe5] sm:text-[34px]">
                accredian
              </div>
              <div className="pl-[4px] pt-1 text-[11px] font-medium tracking-[0.18em] text-neutral-500">
                credentials that matter
              </div>
            </a>

            <div className="mt-6 flex items-center gap-4">
              {socialIcons.map((icon) => (
                <a
                  key={icon.label}
                  href={icon.href}
                  aria-label={icon.label}
                  className="grid h-7 w-7 place-items-center rounded-[4px] bg-[#3f4858] text-white transition-colors duration-200 hover:bg-[#2d6fe5]"
                >
                  <svg
                    viewBox={icon.viewBox}
                    className="h-[15px] w-[15px] fill-current"
                    aria-hidden="true"
                  >
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="text-left md:text-center">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="rounded-[8px] bg-[#2d6fe5] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(45,111,229,0.22)] transition hover:bg-[#1f5ccc]"
            >
              Enquire Now
            </button>
            <p className="mt-3 text-[15px] text-[#16325c]">Speak with our Advisor</p>
          </div>
        </div>

        <div className="border-t border-slate-400/80 pt-7">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="min-w-0">
              <h3 className="text-[18px] font-semibold text-black">Accredian</h3>
              <div className="mt-3 flex flex-col gap-3">
                {footerLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-[16px] text-[#16325c] transition-colors duration-200 hover:text-[#2d6fe5]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="max-w-[600px]">
              <h3 className="text-[18px] font-semibold text-black">Contact Us</h3>
              <p className="mt-3 text-[16px] leading-8 text-[#16325c]">
                Email us:{" "}
                <a
                  href="#"
                  className="text-[#2563eb] transition-colors duration-200 hover:text-[#1d4ed8]"
                >
                  enterprise@accredian.com
                </a>
              </p>
              <p className="text-[16px] leading-8 text-[#16325c]">
                Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18,
                Gurugram, Haryana
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[1240px] border-t border-slate-400/80 px-4 py-4 sm:px-6 lg:px-0">
        <p className="text-center text-[16px] text-[#16325c]">
          © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
        </p>
      </div>

      <EnquiryModal open={isOpen} onClose={() => setIsOpen(false)} />
    </section>
  );
}
