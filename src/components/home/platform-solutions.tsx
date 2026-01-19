'use client';
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export default function PlatformSolutions() {
  return (
    <section className="bg-[var(--color-background)] py-16 lg:py-24">
      <div className="container mx-auto px-4 md:px-8 ">
        {/* Heading Section */}
        <div className="text-center mb-12">
          <h2 className="text-[2rem] md:text-[2.25rem] font-bold text-[#1F2937] leading-[1.2] mb-4 font-display">
            Platform Solutions and Services
          </h2>
          <p className="text-[#10B981] text-lg md:text-xl font-medium font-body">
            We drive your business forward with innovative solutions
          </p>
        </div>

        {/* Partner Logos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {/* Salesforce Card */}
          <div className="bg-white rounded-lg p-8 md:p-12 flex items-center justify-center border border-gray-100 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] transition-shadow duration-300 min-h-[140px]">
            <div className="relative w-full h-16 flex items-center justify-center">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/salesforce-24.svg"
                alt="Salesforce Partner"
                width={200}
                height={64}
                className="object-contain max-h-16 w-auto"
              />
            </div>
          </div>

          {/* Microsoft Card */}
          <div className="bg-white rounded-lg p-8 md:p-12 flex items-center justify-center border border-gray-100 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] transition-shadow duration-300 min-h-[140px]">
             <div className="relative w-full h-16 flex items-center justify-center">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/microsoft-partner-25.svg"
                alt="Microsoft Solutions Partner"
                width={200}
                height={64}
                className="object-contain max-h-16 w-auto"
               />
            </div>
          </div>

          {/* Adobe Card */}
          <div className="bg-white rounded-lg p-8 md:p-12 flex items-center justify-center border border-gray-100 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] transition-shadow duration-300 min-h-[140px]">
             <div className="relative w-full h-16 flex items-center justify-center">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/adobe-26.svg"
                alt="Adobe Solution Partner"
                width={200}
                height={64}
                className="object-contain max-h-16 w-auto"
              />
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
          <Button
            // onClick={() => window.location.href = "#"}
            variant='solid'
            size="lg"
            bgColor="primary"
          >
            Share Your Requirements
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          
          <Button
            // onClick={() => window.location.href = "#"}
            variant='outline'
            size="lg"
            bgColor="secondary"
          >
            Explore More
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}