"use client";
import React from 'react'
import { useState } from "react";


const Fqs = () => {
     const [activeTab, setActiveTab] = useState("course");
    const [openIndex, setOpenIndex] = useState(null);

  const data = {
    course: [
      {
        q: "What types of corporate training programs does Accredian offer?",
        a: "Accredian provides industry-specific, customizable training programs tailored to your organization's needs.",
      },
      {
        q: "What domain specializations are available?",
        a: "We offer expertise in leadership, tech, data, fintech, and more.",
      },
    ],
    delivery: [
      {
        q: "Who are the instructors for these programs?",
        a: "Our courses are delivered by industry leaders, experienced mentors, and domain experts with real-world insights.",
      },
      {
        q: "Can Couress to be Customized for specific industries or teams?",
        a: "Absolutely! Our programs are fully customizable, including content, format, timing, and industry-specific focus, to align with your organization’s goals.",
      },
      {
        q:"What formate are the programs delivered in?",
        a:"Programs can be delivered in various formats, including online, offline, hybrid, and on-demand, based on your team's preferences and requirements."
      }
    ],
    misc: [
      {
        q: "What is the ideal team size for corporate training",
        a: "Our programs are flexible and can cater to teams of any size, from small groups to large organizational cohorts.",
      },
      {
        q: "How do we get started with Accredian?",
        a:"Get started with Accredian by contacting us or requesting a quote on our website. Our team will guide you through the process—from skill gap analysis to a custom program tailored to your needs."
      },
    ],
  };

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
      <div className="bg-gray-100 py-16 px-4">

      {/* Heading */}
      <h2 className="text-3xl font-bold text-center mb-10">
        Frequently Asked <span className="text-blue-600">Questions</span>
      </h2>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10">

        {/* LEFT BUTTONS */}
        <div className="flex flex-col gap-4 w-full md:w-1/3">
          
          <button
            onClick={() => { setActiveTab("course"); setOpenIndex(null); }}
            className={`p-4 rounded-lg text-xl font-bold border text-left ${
              activeTab === "course" ? "bg-blue-100 text-blue-600" : "bg-white"
            }`}
          >
            About the Course
          </button>

          <button
            onClick={() => { setActiveTab("delivery"); setOpenIndex(null); }}
            className={`p-4 rounded-lg border font-bold text-xl text-left ${
              activeTab === "delivery" ? "bg-blue-100 text-blue-600" : "bg-white"
            }`}
          >
            About the Delivery
          </button>

          <button
            onClick={() => { setActiveTab("misc"); setOpenIndex(null); }}
            className={`p-4 rounded-lg border font-bold text-xl text-left ${
              activeTab === "misc" ? "bg-blue-100 text-blue-600" : "bg-white"
            }`}
          >
            Miscellaneous
          </button>

        </div>

        {/* RIGHT FAQ */}
        <div className="w-full md:w-2/3">

          {data[activeTab].map((item, index) => (
            <div key={index} className="bg-white rounded-lg px-6 py-4">

              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => handleToggle(index)}
              >
                <h3 className=" active:text-blue-600 text-lg font-semibold" >{item.q}</h3>
                <span>{openIndex === index ? "▲" : "▼"}</span>
              </div>

              {openIndex === index && (
                <p className="text-gray-600 mt-2">{item.a}</p>
              )}

            </div>
          ))}

        </div>

      </div>

      {/* Button */}
      <div className="text-center mt-10">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
          Enquire Now
        </button>
      </div>

    </div>
  )
}

export default Fqs