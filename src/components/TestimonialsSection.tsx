"use client";

import { useState } from "react";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "I really enjoyed working with Hamed at Medtronic, where we both supported the team on an interim basis during the transition from departing to permanent staff. Hamed was extremely helpful during my onboarding, partly because he had started earlier and has significant experience in finance. He brought extensive knowledge of SAP and Power BI to the team, and was great at supporting me with Blackline. He works precisely and solves problems independently. On top of that, Hamed is a wonderful colleague: he connects easily with others, makes you feel welcome, and is always ready to help with questions.",
    author: "Lisa Linssen",
    role: "Junior Consultant @ Pragmatics \u2014 on assignment at Medtronic, General Ledger EMEA",
  },
  {
    quote:
      "Working alongside Hamed was a fantastic experience. He brings a strong analytical mindset, attention to detail, and a supportive team spirit to every project. I was especially impressed with his ability to simplify complex financial data and implement automation that saved us valuable time. Hamed is always willing to help others, shares knowledge generously, and is passionate about continuous improvement.",
    author: "Parastoo Dezyani",
    role: "PhD Candidate @ University of Massachusetts Amherst \u2014 Health Policy Management",
  },
  {
    quote:
      "I worked with Hamed on several cross-functional projects, and his organizational skills and ability to keep the team focused on project goals were impressive. He always approached challenges with a problem-solving mindset and was instrumental in integrating new financial processes that improved our workflow. Hamed stands out for his responsiveness and strong communication. He makes complex topics accessible to everyone in the team. I wholeheartedly recommend him for any finance or analytics-driven role.",
    author: "Uzair Saleem",
    role: "MSc Global Health \u2014 CSLA Grantee, Open Society Foundations Alumni",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goPrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => Math.min(testimonials.length - 1, prev + 1));
  };

  return (
    <section className="pt-[60px] pb-[80px] px-[3.5vw]">
      <div className="mx-[-3.5vw] relative z-[1] overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out cursor-grab"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="w-full flex-shrink-0 px-[3.5vw]">
              <blockquote className="text-[22px] md:text-[42px] font-[450] leading-[1.3] md:leading-[50.4px] mt-[42px] mb-[21px]">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="text-[20px] font-[450] leading-[30px]">
                {testimonial.author}
              </div>
              <div className="text-[16px] font-[450] leading-[24px] opacity-70 mt-1">
                {testimonial.role}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex gap-4 mt-6 px-0">
        <button
          onClick={goPrev}
          disabled={activeIndex === 0}
          className="text-[42px] transition-opacity duration-200"
          style={{ opacity: activeIndex === 0 ? 0.4 : 1 }}
        >
          &larr;
        </button>
        <button
          onClick={goNext}
          disabled={activeIndex === testimonials.length - 1}
          className="text-[42px] transition-opacity duration-200"
          style={{
            opacity: activeIndex === testimonials.length - 1 ? 0.4 : 1,
          }}
        >
          &rarr;
        </button>
      </div>
    </section>
  );
}
