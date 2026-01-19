'use client';

import React, { useState } from 'react';
import { Plus, Minus, ArrowDown } from 'lucide-react';

const FAQ_DATA = [
  {
    question: "What Services Does Capital Numbers Offer?",
    answer: "Capital Numbers specializes in custom software development, including web and mobile app development, AI/ML solutions, e-commerce, cloud engineering, and UI/UX design, leveraging 50+ technologies."
  },
  {
    question: "How Experienced Is Capital Numbers?",
    answer: "With over 300+ 5-star reviews, a team of 500+ experts, and 50+ awards in 12 years, Capital Numbers is a leader in software development, serving 250+ clients globally."
  },
  {
    question: "What Sets Capital Numbers Apart?",
    answer: "Our commitment to excellence, recognized with numerous awards and certifications (ISO 9001 & ISO 27001), along with our customized staffing solutions and expertise in 50+ technologies, makes us unique."
  },
  {
    question: "How Do I Start a Project With Capital Numbers?",
    answer: "Initiate your project by scheduling a free consultation via our website or emailing info@capitalnumbers.com. Expect a prompt, confidential response within 8 hours."
  },
  {
    question: "Who Does Capital Numbers Serve?",
    answer: "We cater to Enterprises, SMEs, and Tech Companies globally, offering tailored solutions across various industries, evidenced by our work with clients like Thomson Reuters and Harvard."
  },
  {
    question: "How Do I Hire Developers from Capital Numbers?",
    answer: "Simply express your needs via our website or email. We'll discuss your project, offer solutions, and provide professional resumes, ensuring a seamless start with an NDA for confidentiality."
  },
  {
    question: "How Does Capital Numbers Ensure Quality and Security?",
    answer: "Through ISO certifications, rigorous QA testing, and best practices in cybersecurity, we ensure our projects meet the highest standards of quality and security."
  },
  {
    question: "What Industries Does Capital Numbers Serve?",
    answer: "We excel in technology, e-commerce, healthcare, finance, education, and media, offering customized solutions to meet industry-specific challenges and opportunities."
  },
  {
    question: "Why Choose Capital Numbers?",
    answer: "Our edge comes from continuous innovation, a commitment to client satisfaction, and staying ahead of technology trends, supported by a culture of learning and development."
  },
  {
    question: "Does Capital Numbers Have a Global Presence?",
    answer: "We serve clients globally, with a significant presence in the US, Europe, Australia, and Asia, supported by our global delivery center and local offices for seamless service."
  },
  {
    question: "Do You Work with Startups and Small Businesses?",
    answer: "Yes, we offer scalable, cost-effective solutions for startups and small businesses, providing flexible engagement models and a consultative approach to maximize value and support growth."
  }
];

function FAQContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const visibleCount = 4;
  const itemsToShow = isExpanded ? FAQ_DATA : FAQ_DATA.slice(0, visibleCount);

  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <h2 className="text-3xl md:text-[40px] font-bold text-center text-[#1F2937] mb-12 md:mb-16 leading-[1.2] -tracking-[0.02em]">
          What Makes Capital Numbers a Trusted <br className="hidden md:block" />
          Software Development Company?
        </h2>

        <div className="max-w-[900px] mx-auto relative">
          <div className="flex flex-col">
            {itemsToShow.map((faq, index) => (
              <div 
                key={index}
                className={`border-b border-[#D1D5DB] ${index === 0 ? 'border-t' : ''}`}
              >
                <div className={`transition-opacity duration-300 ${!isExpanded && index === visibleCount - 1 ? 'opacity-40 blur-[1px]' : 'opacity-100'}`}>
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full py-5 md:py-6 flex items-center justify-between group text-left focus:outline-none"
                    aria-expanded={openIndex === index}
                  >
                    <span className="text-lg md:text-[19px] font-semibold text-[#1F2937] pr-8 leading-snug">
                      {faq.question}
                    </span>
                    <span 
                      className={`
                        flex-shrink-0 w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center 
                        text-gray-500 transition-colors duration-200 group-hover:border-[#1F2937] group-hover:text-[#1F2937]
                        ${openIndex === index ? 'bg-transparent border-[#1F2937] text-[#1F2937]' : ''}
                      `}
                    >
                      {openIndex === index ? (
                        <Minus className="w-4 h-4" strokeWidth={2} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={2} />
                      )}
                    </span>
                  </button>
                  
                  <div 
                    className={`
                      grid transition-[grid-template-rows] duration-300 ease-out
                      ${openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}
                    `}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 pr-4 md:pr-12 text-[#4b5563] leading-relaxed text-[16px]">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mask and Button for collapsed state */}
          {!isExpanded && (
            <>
              {/* Soft gradient fade over the last visible item */}
              <div className="absolute bottom-0 left-0 w-full h-[180px] bg-gradient-to-t from-[#DBEAFE] via-[#DBEAFE]/80 to-transparent pointer-events-none z-10" />
              
              <div className="absolute -bottom-4 left-0 right-0 flex justify-center z-20">
                <button
                  onClick={() => setIsExpanded(true)}
                  className="bg-white hover:bg-gray-50 text-[#1F2937] px-10 py-3 rounded-[4px] shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col items-center justify-center gap-1 transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  <span className="text-[15px] font-bold leading-none">Click to Expand</span>
                  <ArrowDown className="w-3.5 h-3.5 mt-1 text-[#1F2937]" strokeWidth={2.5} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function FAQSection() {
  return (
    <div className="bg-[#DBEAFE] font-sans">
      <FAQContent />
    </div>
  );
}