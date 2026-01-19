"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';

interface CaseStudy {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 1,
    title: "Smart Invoice Processing (RPA)",
    description: "Robotic Process Automation helped this client reduce manual data entry and invoice errors - streamlining compliance and freeing up ops teams.",
    image: "https://picsum.photos/seed/invoice-processing/800/600",
    alt: "Smart Invoice Processing RPA Case Study"
  },
  {
    id: 2,
    title: "Tour Booking Platform for Global Travelers",
    description: "This user-friendly, mobile-first platform connected travelers to real-time bookings across destinations - boosting conversions and CX.",
    image: "https://picsum.photos/seed/tour-booking/800/600",
    alt: "Tour Booking Platform Case Study"
  },
  {
    id: 3,
    title: "Modernization for FinTech Platform",
    description: "We helped a fintech scale by modernizing their advisory app - implementing a modular architecture and performance optimization.",
    image: "https://picsum.photos/seed/fintech/800/600",
    alt: "FinTech Platform Modernization Case Study"
  },
  {
    id: 4,
    title: "AI-Powered Document Review Solution",
    description: "We built a secure AI-powered system for legal-grade document handling - combining LLMs, validation logic, and workflow-based redlining.",
    image: "https://picsum.photos/seed/ai-document/800/600",
    alt: "AI Powered Document Review Case Study"
  },
  {
    id: 5,
    title: "HR & Payroll System Modernization",
    description: "A Middle East-based enterprise streamlined its entire workforce and payroll operations using a secure, scalable HRMS platform we developed.",
    image: "https://picsum.photos/seed/hr-payroll/800/600",
    alt: "HR Payroll System Case Study"
  }
];

const AUTOPLAY_INTERVAL = 5000;

export default function CaseStudiesCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % CASE_STUDIES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(nextSlide, AUTOPLAY_INTERVAL);
      return () => clearInterval(timer);
    }
  }, [isPaused, nextSlide]);

  return (
    <section 
      className="relative w-full h-[600px] overflow-hidden bg-[#0F3B5C]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Case Studies Carousel"
    >
      {CASE_STUDIES.map((study, index) => (
        <div
          key={study.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          aria-hidden={index !== currentSlide}
        >
          <div className="absolute inset-0 w-full h-full">
            <img
              src={study.image}
              alt={study.alt}
              className="object-cover w-full max-w-full"
              // priority={index === 0}
            />
            <div className="absolute inset-0 bg-black/50 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          </div>

          <div className="relative z-20 container mx-auto h-full flex flex-col justify-center px-4 md:px-8">
            <div className="max-w-3xl">
            <div className="inline-block rounded-3xl p-[2px] mb-6  bg-gradient-to-r from-indigo-500 via-cyan-400 to-pink-500
                  bg-[length:300%_300%]
                  animate-[gradient_6s_ease_infinite]
                "
              >
  <div className="bg-white text-[#1F2937] text-2xl font-bold px-4 py-3 rounded-3xl tracking-wider">
    Case Studies
  </div>
</div>
              <h2 className="text-3xl md:text-5xl lg:text-[52px] font-bold text-white mb-6 leading-tight">
                {study.title}
              </h2>

              <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
                {study.description}
              </p>

              <Button
                variant='solid'
                size="lg"
                iconPosition="right"
                bgColor="primary"
              >
                Read More
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-12 left-0 right-0 z-30 container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-3">
            {CASE_STUDIES.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide
                    ? 'w-10 h-3 bg-[#FF6B35]'
                    : 'w-3 h-3 bg-white/60 hover:bg-white'
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentSlide ? 'true' : 'false'}
              />
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={prevSlide}
              className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-white/30 bg-black/20 text-white hover:bg-white hover:text-[#0F3B5C] transition-all duration-300 backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-white/30 bg-black/20 text-white hover:bg-white hover:text-[#0F3B5C] transition-all duration-300 backdrop-blur-sm"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="md:hidden absolute inset-y-0 left-0 z-30 flex items-center">
        <button
          onClick={prevSlide}
          className="p-2 text-white/70 hover:text-white bg-black/10 hover:bg-black/30 rounded-r transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
      </div>
      <div className="md:hidden absolute inset-y-0 right-0 z-30 flex items-center">
        <button
          onClick={nextSlide}
          className="p-2 text-white/70 hover:text-white bg-black/10 hover:bg-black/30 rounded-l transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
