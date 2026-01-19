'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Button } from '../ui/button';

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group h-fit"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <div className="relative w-9 h-9 flex-shrink-0">
            <img
              src={icon}
              alt={title}
              className="object-contain"
              sizes="36px"
            />
          </div>
          <h3 className="font-semibold text-[17px] md:text-lg text-gray-900 group-hover:text-[#FF6B35] transition-colors duration-300">
            {title}
          </h3>
        </div>
        <Plus
          className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 flex-shrink-0 ${
            isOpen ? 'rotate-45 text-[#FF6B35]' : 'rotate-0'
          }`}
        />
      </div>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] mt-3' : 'grid-rows-[0fr] mt-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-[#4B5563] text-[15px] leading-relaxed pr-2 pt-1 border-t border-gray-100 mt-2">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function SoftwareDevelopmentServices() {
  return (
    <section className="bg-[#F8F9FA] py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-[40px] font-bold text-[#1F2937] mb-6 leading-tight tracking-tight">
            Software Development and Consulting
          </h2>
          <p className="text-base md:text-lg text-[#4B5563] leading-relaxed">
            As a reliable software development company, we help startups and
            enterprises realize their business goals with our advanced software
            solutions. Our portfolio of custom software development services
            includes:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          <ServiceCard
            title="AI/ML/GenAI"
            description="Gain a competitive edge with AI-powered insights and automation."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/aiml-15.svg"
          />
          <ServiceCard
            title="Cloud Engineering"
            description="Scale and secure your business effortlessly with our advanced cloud solutions."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/cloud-18.svg"
          />
          <ServiceCard
            title="Software Development"
            description="Streamline operations with software perfectly aligned to your business goals."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/software-21.svg"
          />
          <ServiceCard
            title="E-commerce"
            description="Boost your sales with customized, user-friendly eCommerce platforms."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/ecommerece-16.svg"
          />
          <ServiceCard
            title="UI/UX"
            description="Captivate users with stunning designs and intuitive digital experiences."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/uiux-19.svg"
          />
          <ServiceCard
            title="QA"
            description="Guarantee flawless functionality with our comprehensive manual and automated quality assurance."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/qa-22.svg"
          />
          <ServiceCard
            title="Web Development"
            description="Enhance your brand with tailor-made websites that drive engagement and growth."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/web-17.svg"
          />
          <ServiceCard
            title="Mobile App Development"
            description="Engage customers anywhere with sleek, high-performance native and cross-platform mobile apps."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/mobile-20.svg"
          />
          <ServiceCard
            title="Dedicated Teams"
            description="Focus on strategy, not staffing. Scale your development power on-demand."
            icon="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/dedicated-23.svg"
          />
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
        <Button  variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}>
            Schedule A Free Consultation
            <ArrowIcon className="size-5" />
          </Button>
         <Button variant='outline' className='group' size="lg" iconPosition="right"  bgColor={"secondary"}>
            See All Services
            <ArrowIcon className="size-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}