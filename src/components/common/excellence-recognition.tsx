import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export default function ExcellenceRecognition() {
  const awards = [
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/nasscom-sme-inspire-2025-4.png",
      alt: "NASSCOM SME Inspire 2025",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/times-business-awards-2025-11.svg",
      alt: "Times Business Awards 2025",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/clutch-1000-2024-12.svg",
      alt: "Clutch 1000 2024",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/btb-2025-13.svg",
      alt: "Best Tech Brands 2025",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/new-award-8-14.svg",
      alt: "Dun & Bradstreet",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/ft-award-2024-15.svg",
      alt: "FT High Growth Companies",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/new-award-9-16.svg",
      alt: "Clutch Global Spring",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/soc2-logo-17.svg",
      alt: "SOC 2 Type II",
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/times-brand-2024-18.svg",
      alt: "Times Brand Icons",
    },
  ];

  const stats = [
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/public-listed-19.svg",
      title: "Public Listed",
      subtitle: "BSE",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/established-20.svg",
      title: "2012",
      subtitle: "Established",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/meets-icon2-21.svg",
      title: "500+",
      subtitle: "Skilled Employees",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/technologies-22.svg",
      title: "50+",
      subtitle: "Technologies",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/worldwide-clients-23.svg",
      title: "250+",
      subtitle: "Clients Worldwide",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/meets-icon5-24.svg",
      title: "50+",
      subtitle: "Awards in the Last 12 Years",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/meets-icon3-25.svg",
      title: "02",
      subtitle: "Development Centers",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/meets-icon1-26.svg",
      title: "ISO 9001 & ISO 27001",
      subtitle: "Certified",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/soc-white-27.svg",
      title: "SOC 2 Type II",
      subtitle: "Certified",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/salesforce-white-28.svg",
      title: "Salesforce",
      subtitle: "Partner",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/adobe-29.svg",
      title: "Adobe",
      subtitle: "Partner",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/microsoft-30.svg",
      title: "Microsoft",
      subtitle: "Partner",
    },
  ];

  const gallery = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/office-front_sm-6.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/normar-work-days_sm-7.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/awards_sm-8.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/pm-zone_sm-9.jpg",
  ];

  return (
    <section className="bg-white py-16 md:py-20 lg:py-24 border-t border-gray-300">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column: Awards & Recognition */}
          <div className="w-full lg:w-4/12 flex-shrink-0">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-tight mb-4">
              Where Excellence Meets Recognition
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-8 md:mb-12 border-l-4 border-[#1FBC6E] pl-4">
              Consistently Recognized as an Industry Leader for Our Commitment
              to Excellence. Join Our Journey of Distinction
            </p>

            <div className="grid grid-cols-2 md:grid-cols-2 gap-y-8 gap-x-6">
              {awards.map((award, index) => (
                <div key={index} className="flex items-center justify-center">
                  <img
                    src={award.src}
                    alt={award.alt}
                    className="max-h-[80px] md:max-h-[100px] w-auto h-auto object-contain transition-transform hover:scale-105 duration-300"
                  />
                </div>
              ))}
            </div>
            
             <p className="text-gray-500 text-sm mt-8 font-medium">
              +25 More Awards In Past Decade
            </p>
          </div>

          {/* Right Column: Capital Numbers Card */}
          <div className="w-full lg:w-8/12">
            <div className="bg-[#3665bf] rounded-2xl p-6 md:p-8 lg:p-12 shadow-xl text-white relative overflow-hidden">
               {/* Background Decorative Element (Optional subtle gradient or pattern can be added here) */}
               
              <div className="relative z-10">
                <div className="mb-10 flex flex-col items-start">
                  <h3 className="text-3xl md:text-4xl lg:text-[42px] font-bold mb-1">
                    Meet
                  </h3>
                   <div className="flex items-center gap-2">
                     <h3 className="text-3xl md:text-4xl lg:text-[42px] font-bold">
                        Capital Numbers
                     </h3>
                     {/* Decorative lines often found in their branding */}
                      <span className="inline-block mt-2">
                        <svg width="34" height="24" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.44304 23.36L22.88 0H14.88L0 23.36H7.44304Z" fill="#F05A28"/>
                            <path d="M18.557 23.36L34 0H26L11.12 23.36H18.557Z" fill="#71BC44"/>
                        </svg>
                     </span>
                   </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-6 mb-12">
                  {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col items-start gap-3 group">
                      <div className="h-10 w-auto flex items-center justify-start">
                         <img 
                           src={stat.icon} 
                           alt={stat.title} 
                           className="h-full w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity"
                         />
                      </div>
                      <div className="mt-1">
                        <div className="text-xl md:text-2xl font-bold leading-none mb-1">
                          {stat.title}
                        </div>
                        <div className="text-xs md:text-sm text-blue-100 font-medium leading-tight opacity-90">
                          {stat.subtitle}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="h-px w-full bg-white/20 mb-8"></div>

                {/* Bottom Section: Real Offices */}
                <div className="mb-6">
                    <p className="text-blue-100 font-medium mb-4">Real Offices, Real Experts, Real Results</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {gallery.map((img, idx) => (
                          <div key={idx} className="aspect-[4/3] rounded-lg overflow-hidden border border-white/20 hover:border-white/50 transition-colors">
                              <img src={img} alt="Office Gallery" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                          </div>
                        ))}
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
                  {/* <a
                    href="/contact"
                    className="w-full sm:w-auto px-8 py-3.5 bg-[#FF6633] hover:bg-[#E55A1F] text-white font-semibold rounded transition-colors text-center flex items-center justify-center gap-2 group"
                  >
                    Talk To Us
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
                        <path d="M5 12h14"></path>
                        <path d="m12 5 7 7-7 7"></path>
                     </svg>
                  </a> */}
                  <Button variant='solid' size="lg" iconPosition="right"  bgColor="primary">
                    Talk To Us
                    <ArrowRight className="size-5" />
                  </Button>
                  {/* <a
                    href="/virtual-tour"
                    className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-white hover:bg-white/10 text-white font-semibold rounded transition-colors text-center flex items-center justify-center gap-2 group"
                  >
                    
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
                        <path d="M5 12h14"></path>
                        <path d="m12 5 7 7-7 7"></path>
                     </svg>
                  </a> */}
                  <Button variant='outline' size="lg" iconPosition="right" bgColor="secondary" className="border-white text-white hover:bg-white hover:text-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 3h6v18h-6M10 17l5-5-5-5M13.8 12H3" />
                    </svg>
                    Take A Virtual Tour
                    <ArrowRight className="size-5" />
                  </Button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}