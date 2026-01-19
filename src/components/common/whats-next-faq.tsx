"use client";

import React, { useState } from 'react';
import { Mail, Plus, Minus, ArrowDown } from 'lucide-react';
import Link from 'next/link';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_DATA = [
  {
    question: "What are your key services?",
    answer: "We offer a wide range of services, including custom software development, web development, mobile app development, and quality assurance, leveraging the latest technologies and frameworks to deliver tailored solutions for your business needs."
  },
  {
    question: "What delivery models do you offer?",
    answer: "We offer two distinct engagement models: Project-Based Development for concise, goal-oriented projects with defined deliverables, and Dedicated Development Teams that function as a scalable, integrated extension of your own workforce for long-term support."
  },
  {
    question: "Where are your clients?",
    answer: "We have clients in various countries across the globe, including the USA, UK, Australia, Europe, and the Middle East, ranging from large Enterprises and SMEs to innovative Tech Companies and Startups."
  },
  {
    question: "What awards and recognition have you received?",
    answer: "We have received numerous awards, including Clutch Global Leaders 2024, Times Business Awards 2025, NASSCOM SME Inspire 2025, Financial Times High-Growth Companies, and are ISO 9001 & ISO 27001 certified for quality and security."
  },
  {
    question: "When was Capital Numbers founded?",
    answer: "Capital Numbers was founded in 2012. Since then, we have grown from a small team to over 500+ skilled employees, established multiple development centers, and successfully served 250+ clients worldwide."
  }
];

// export default function WhatsNextFaq() {
//   const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

//   const toggleFaq = (index: number) => {
//     setOpenFaqIndex(openFaqIndex === index ? null : index);
//   };

//   return (
//     <div className="flex flex-col w-full font-body">
//       <section className="bg-[#003D5B] text-white py-16 md:py-24">
//         <div className="container mx-auto px-6 md:px-10 lg:px-12 ">
//           <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12 lg:gap-8">
//             <div className="flex flex-col max-w-2xl">
//               <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
//                 What&apos;s Next?
//               </h2>
//               <p className="text-xl md:text-2xl font-light opacity-90 leading-relaxed max-w-lg">
//                 Our Consultants Will Reply Back to You Within 8 Hours or Less
//               </p>
//             </div>

//             <div className="flex flex-col lg:items-end gap-8 pb-2">
//               <div className="flex flex-col lg:items-end gap-2">
//                  <div className="flex flex-row items-center lg:flex-row-reverse gap-4">
//                    <div className="w-14 h-14 rounded-full bg-[#FF6633] flex items-center justify-center text-white shrink-0 shadow-lg">
//                      <Mail size={28} strokeWidth={1.5} />
//                    </div>
//                    <div className="flex flex-col lg:items-end">
//                      <span className="text-sm font-bold uppercase tracking-wider text-gray-300 mb-1">
//                        Or, Email Us Your Needs At
//                      </span>
//                      <Link href="mailto:info@capitalnumbers.com" className="text-white hover:text-[#FF6633] transition-colors text-xl md:text-2xl font-bold border-b border-transparent hover:border-[#FF6633]">
//                        info@capitalnumbers.com
//                      </Link>
//                    </div>
//                  </div>
//               </div>

//               <div className="flex flex-col lg:items-end gap-1">
//                  <p className="text-sm md:text-base font-medium text-gray-200 inline-block border-l-4 lg:border-l-0 lg:border-r-4 border-[#FF6633] pl-4 lg:pl-0 lg:pr-4 py-1">
//                     Expert Guidance You Can Trust. No Pitch, Just Expert Solutions.
//                  </p>
//               </div>

//               <div className="mt-2 flex flex-col lg:items-end">
//                  <p className="text-xs font-semibold uppercase tracking-wide mb-3 text-gray-400">+25 More Awards in Past Decade</p>
//                  <div className="flex flex-wrap lg:justify-end gap-3">
//                     <div className="bg-white text-[#003D5B] rounded p-2 w-[88px] h-[72px] flex flex-col items-center justify-center text-center shadow-sm">
//                        <span className="text-xl font-bold leading-none mb-1">4.9</span>
//                        <span className="text-[9px] font-bold uppercase leading-tight">Google<br/>Reviews</span>
//                     </div>
//                      <div className="bg-white text-[#003D5B] rounded p-2 w-[88px] h-[72px] flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden">
//                        <div className="absolute top-0 right-0 w-3 h-3 bg-[#FF6633] rounded-bl"></div>
//                        <span className="text-lg font-bold leading-none mb-1">#1</span>
//                        <span className="text-[9px] font-bold uppercase leading-tight">Ranked<br/>Developer</span>
//                     </div>
//                      <div className="bg-white text-[#003D5B] rounded p-2 w-[88px] h-[72px] flex flex-col items-center justify-center text-center shadow-sm">
//                        <span className="text-sm font-bold leading-none mb-1">Clutch</span>
//                        <span className="text-[8px] font-bold uppercase leading-tight text-gray-600">Global<br/>Leader</span>
//                     </div>
//                  </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-[#E8F4F8] py-20 md:py-28">
//          <div className="container mx-auto px-6 md:px-10 lg:px-12 ">
//             <div className="text-center mb-16">
//                <h2 className="text-3xl md:text-[40px] font-bold text-[#1A1A1A] mb-6 leading-tight">
//                  Frequently Asked Questions
//                </h2>
//                <p className="text-[#666666] text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
//                  Based on the information provided about Capital Numbers, here are five frequently asked questions (FAQs) and their answers
//                </p>
//             </div>

//             <div className="flex flex-col gap-4">
//               {faqs.map((faq, index) => {
//                  const isOpen = openFaqIndex === index;
//                  return (
//                    <div 
//                      key={index} 
//                      className={`bg-white rounded-lg border border-[#E0E0E0] overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-md border-transparent' : 'shadow-sm hover:shadow-md'}`}
//                    >
//                       <button 
//                         onClick={() => toggleFaq(index)}
//                         className={`w-full flex items-center justify-between p-6 md:p-8 text-left cursor-pointer transition-colors ${isOpen ? 'bg-white' : 'hover:bg-gray-50'}`}
//                         aria-expanded={isOpen}
//                       >
//                          <span className={`text-base md:text-lg font-semibold pr-8 transition-colors ${isOpen ? 'text-[#003D5B]' : 'text-[#1A1A1A]'}`}>
//                            {faq.question}
//                          </span>
//                          <span className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${isOpen ? 'bg-[#FF6633] border-[#FF6633] text-white rotate-180' : 'bg-transparent border-[#CCCCCC] text-[#003D5B]'}`}>
//                             {isOpen ? <Minus size={18} /> : <Plus size={18} />}
//                          </span>
//                       </button>
                      
//                       <div 
//                         className={`overflow-hidden transition-all duration-500 ease-in-out`}
//                         style={{ maxHeight: isOpen ? '500px' : '0px', opacity: isOpen ? 1 : 0 }}
//                       >
//                         <div className="p-6 md:p-8 pt-0 text-[#666666] leading-relaxed text-base">
//                           {faq.answer}
//                         </div>
//                       </div>
//                    </div>
//                  );
//               })}
//             </div>

//             <div className="mt-12 flex justify-center">
//                <button 
//                  className="group flex flex-col items-center gap-3 text-[#666666] text-sm font-semibold uppercase tracking-wider hover:text-[#003D5B] transition-colors focus:outline-none"
//                  aria-label="Scroll for more"
//                >
//                   <span>Click to Expand</span>
//                    <div className="w-10 h-10 rounded-full border border-[#CCCCCC] bg-white flex items-center justify-center group-hover:border-[#003D5B] group-hover:text-[#003D5B] transition-all duration-300 animate-bounce">
//                       <ArrowDown size={16} />
//                    </div>
//                </button>
//             </div>
//          </div>
//       </section>
//     </div>
//   );
// }



function WhatsNextFaq() {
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
      <WhatsNextFaq />
    </div>
  );
}
