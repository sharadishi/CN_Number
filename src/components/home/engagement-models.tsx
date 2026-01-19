import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export default function EngagementModels() {
  const models = [
    {
      title: "Managed Team",
      description:
        "Your product, our dedicated team. From concept to completion, we handle it all.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/how-we-help-you-icon1-71.svg",
      borderColor: "border-[#3B82F6]", // Blue tint for Managed Team
      isPng: false,
    },
    {
      title: "Staff Augmentation",
      description:
        "Need extra hands? Our experts seamlessly join your team, providing the skills you need, when you need them.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/how-we-help-you-icon2-72.svg",
      borderColor: "border-[#10B981]", // Green accent for Staff Augmentation
      isPng: false,
    },
    {
      title: "Fixed Cost",
      description:
        "Upfront price, guaranteed delivery. Your project completed on time and within budget.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/icons/how-we-help-you-icon3-3.png",
      borderColor: "border-[#3B82F6]", // Blue tint for Fixed Cost
      isPng: true,
    },
  ];

  const approaches = [
    "Scope My Requirements",
    "I Have an RFI/RFP",
    "Existing Project Takeover",
    "Get Help With a Task",
  ];

  return (
    <section className="bg-[#0F3B5C] py-16 lg:py-24 font-sans relative overflow-hidden text-white">
      <div className="container mx-auto px-5 lg:px-8 ">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Flexible Engagement Models to Suit Your Needs
          </h2>
          <p className="text-lg text-gray-200 max-w-4xl mx-auto md:text-xl font-normal leading-relaxed">
            Find the Perfect Solution for Your Project, Whether You Need a Fully
            Managed Team, Staff Augmentation, or a Fixed-Price Approach.
          </p>
        </div>

        {/* Engagement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {models.map((model, index) => (
            <div
              key={index}
              className={`bg-white rounded-lg p-8 shadow-xl border-b-[3px] ${model.borderColor} flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1`}
            >
              <div className="h-20 flex items-center justify-center mb-6">
                <img
                  src={model.icon}
                  alt={`${model.title} Icon`}
                  width={70}
                  height={70}
                  className="object-contain max-h-[70px] w-auto"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {model.title}
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed flex-grow">
                {model.description}
              </p>
              <Button variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}>
                Contact Us For Details
                <ArrowRight className="w-5 h-5 ml-2 transform transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          ))}
        </div>

        {/* Different Approach Section */}
        <div className="border border-blue-400/30 rounded-xl p-8 md:p-12 bg-[#0F3B5C] relative max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h4 className="text-2xl font-bold mb-2">
              Need a Different Approach?
            </h4>
            <p className="text-gray-300 text-lg">
              Explore More Ways We Can Help.
            </p>
          </div>

          {/* Approach Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10 max-w-5xl mx-auto">
            {approaches.map((approach, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3.5 border border-gray-500/60 rounded cursor-pointer hover:border-white transition-colors duration-200 group bg-transparent"
              >
                <div className="min-w-[20px] h-[20px] rounded-full border border-gray-400 group-hover:border-white relative flex items-center justify-center">
                  {/* Radio visual indicator left empty as unselected state */}
                </div>
                <span className="text-sm md:text-[15px] font-medium text-gray-200 group-hover:text-white leading-tight">
                  {approach}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="flex flex-col items-center gap-2">
            <Button 
              variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}
            >
              Explore Your Options
              <ArrowRight className="w-5 h-5 ml-2 transform transition-transform group-hover:translate-x-1" />
            </Button>
            
            <a
              href="/contact"
              className="text-sm text-white hover:text-[#00b54a] transition-colors duration-200 font-medium underline"
            >
              Compare All Engagement Models
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}