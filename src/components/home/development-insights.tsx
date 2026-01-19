import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

export default function DevelopmentInsights() {
  const articles = [
    {
      title: "IT Talent Management: Building a High-Performing IT Team",
      author: "Subhajit Das",
      role: "Delivery Manager",
    },
    {
      title: "Salesforce Lightning: Building Modern and Engaging User Experiences",
      author: "Aniruddh Bhattacharya",
      role: "Project Manager",
    },
    {
      title: "Accelerating Software Delivery: DevOps Best Practices for CTOs",
      author: "Arjun Sahadev Bandi",
      role: "Sr. Cloud System Engineer",
    },
  ];

  return (
    <section className="bg-white py-16 lg:py-24 font-sans">
      <div className="container mx-auto px-4 lg:px-8 ">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#1F2937] mb-3 leading-tight tracking-tight">
            Software Development Insights
          </h2>
          <p className="text-[#10B981] font-semibold text-lg md:text-xl">
            Expert Analyses and Top Trends
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Featured Article (Left Column) */}
          <div className="flex flex-col">
            <Link href="#" className="group block mb-6 overflow-hidden rounded-lg">
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg bg-gray-100">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/images/generative-ai-28.png"
                  alt="How Generative AI Is Transforming Businesses in 2025"
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </Link>
            
            <Link href="#" className="group">
              <h3 className="text-2xl lg:text-[28px] font-bold text-[#1F2937] mb-3 leading-snug group-hover:text-[#FF6B35] transition-colors">
                How Generative AI Is Transforming Businesses in 2025
              </h3>
            </Link>
            
            <p className="text-[#6B7280] text-sm font-medium mb-6">
              By <span className="text-[#374151]">Shubendu Biswas</span>, Sr. Software Engineer
            </p>

            <div>
              <Button
                variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}
              >
                Read More Blog Post
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={3} />
              </Button>
            </div>
          </div>

          {/* Article List (Right Column) */}
          <div className="flex flex-col">
            {articles.map((article, index) => (
              <div 
                key={index} 
                className={`flex flex-col py-8 first:pt-0 last:pb-0 ${
                  index !== 0 ? 'border-t border-dashed border-gray-300' : ''
                }`}
              >
                <Link href="#" className="group block mb-2">
                  <h4 className="text-xl lg:text-[22px] font-bold text-[#1F2937] leading-snug group-hover:text-[#FF6B35] transition-colors">
                    {article.title}
                  </h4>
                </Link>
                <p className="text-[#6B7280] text-xs font-medium mt-1 uppercase tracking-wide">
                  BY <span className="text-[#374151] font-bold">{article.author.toUpperCase()}</span>, {article.role.toUpperCase()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}