"use client";

import Image from "next/image";

const domains = [
  "Select Domain",
  "Data Science",
  "Product Management",
  "Cloud Computing",
  "Cyber Security",
];

const deliveryModes = [
  "Select Mode of Delivery *",
  "Online",
  "Offline",
  "Hybrid",
];

const durations = [
  "Enter Course Duration",
  "4 Weeks",
  "8 Weeks",
  "12 Weeks",
  "24 Weeks",
];

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IndiaFlag() {
  return (
    <span className="inline-flex h-4 w-6 overflow-hidden rounded-[2px] border border-slate-200">
      <span className="h-full flex-1 bg-[#ff9933]" />
      <span className="h-full flex-1 bg-white" />
      <span className="h-full flex-1 bg-[#138808]" />
    </span>
  );
}

export default function EnquiryModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
      <div className="relative flex max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_rgba(18,37,63,0.28)]">
        <div className="relative hidden min-h-[640px] flex-1 overflow-hidden bg-[#dfe9f7] lg:block">
          <Image
            src="/Enquire.webp"
            alt="Business team in office"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 0px, 50vw"
          />
        </div>

        <div className="relative w-full max-w-2xl overflow-y-auto bg-white px-6 py-6 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 text-slate-500 transition hover:text-slate-800"
            aria-label="Close enquiry form"
          >
            <CloseIcon />
          </button>

          <div className="mt-2 inline-block bg-[#2d6fe5] px-1.5 py-0.5 text-[17px] font-bold text-white sm:text-[19px]">
            Enquire Now
          </div>

          <form
            className="mt-10 space-y-7"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="block">
              <input
                type="text"
                placeholder="Enter Name"
                className="w-full border-b border-slate-300 pb-3 text-[15px] text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#2d6fe5]"
              />
            </label>

            <label className="block">
              <input
                type="email"
                placeholder="Enter Email"
                className="w-full border-b border-slate-300 pb-3 text-[15px] text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#2d6fe5]"
              />
            </label>

            <label className="block">
              <div className="flex items-center gap-3 border-b border-slate-300 pb-3">
                <IndiaFlag />
                <span className="text-[15px] text-slate-900">+91</span>
                <input
                  type="tel"
                  placeholder="Enter Phone Number"
                  className="min-w-0 flex-1 text-[15px] text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
            </label>

            <label className="block">
              <input
                type="text"
                placeholder="Enter company name"
                className="w-full border-b border-slate-300 pb-3 text-[15px] text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#2d6fe5]"
              />
            </label>

            <label className="block">
              <select className="w-full border-b border-slate-300 pb-3 text-[15px] text-slate-500 outline-none focus:border-[#2d6fe5]">
                {domains.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <input
                type="number"
                placeholder="Enter No. of candidates"
                className="w-full border-b border-slate-300 pb-3 text-[15px] text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#2d6fe5]"
              />
            </label>

            <label className="block">
              <select className="w-full border-b border-slate-300 pb-3 text-[15px] text-slate-500 outline-none focus:border-[#2d6fe5]">
                {deliveryModes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <select className="w-full border-b border-slate-300 pb-3 text-[15px] text-slate-500 outline-none focus:border-[#2d6fe5]">
                {durations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="block">
              <textarea
                rows={4}
                placeholder="Tell us about your learning goals"
                className="w-full resize-none border-b border-slate-300 pb-3 text-[15px] text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#2d6fe5]"
              />
            </label>

            <button
              type="submit"
              className="inline-flex rounded-xl bg-[#2d6fe5] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(45,111,229,0.3)] transition hover:bg-[#1f5ccc]"
            >
              Submit Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
