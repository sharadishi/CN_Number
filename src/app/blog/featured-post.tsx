import React from 'react';
import Image from 'next/image';

/**
 * FeaturedPost Section
 * 
 * This component renders the large featured blog post section with a split layout:
 * text content and author info on the left, and a large illustration on the right.
 * 
 * Visual Specs:
 * - Layout: 2-column flex (col on mobile, row on desktop ~40/60 split)
 * - Container: 
 * - Colors: #FFFFFF card on #F2F2F2 canvas background
 * - Typography: Montserrat for headings, Inter for body
 */
const FeaturedPost = () => {
  return (
    <section className="bg-[#f2f2f2] py-[30px] md:py-[40px] lg:py-[50px]">
      <div className="container mx-auto px-[15px] ">
        <div className="bg-white flex flex-col-reverse lg:flex-row items-stretch shadow-[0_4px_15px_rgba(0,0,0,0.05)] overflow-hidden">
          
          {/* Text Content Area (Left on Desktop) */}
          <div className="w-full lg:w-[40.5%] p-[25px] md:p-[30px] lg:p-[40px] flex flex-col justify-center">
            
            {/* Author Meta */}
            <div className="flex items-center gap-[10px] mb-[15px] lg:mb-[20px]">
              <div className="relative w-[30px] h-[30px] rounded-full overflow-hidden flex-shrink-0">
                <img 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Shubendu-Biswas-150x150-1.jpeg"
                  alt="Shubendu Biswas"
                  className="object-cover"
                />
              </div>
              <span className="text-[#52b052] font-display font-semibold text-[13px] leading-[1.2]">
                Shubendu Biswas
              </span>
            </div>

            {/* Title */}
            <h2 className="text-[#222222] font-display text-[20px] md:text-[24px] lg:text-[26px] xl:text-[28px] font-bold leading-[1.3] mb-[15px] lg:mb-[20px]">
              <a href="#" className="hover:text-[#ff5c00] transition-standard">
                10 Must-Have AI Features for Modern E-commerce Apps
              </a>
            </h2>

            {/* Excerpt */}
            <p className="text-[#444444] font-body text-[15px] leading-[1.6] mb-[20px] lg:mb-[25px]">
              If you run an online store today, you can already feel it: Ads are more expensive. Customers compare you with Amazon-level experiences. Your team is stretched, trying to do “more with less”. In this environment, “adding AI” doesn’t just mean installing a chatbot or turning on product recommendations. The coming years will belong to brands …
            </p>

            {/* CTA */}
            <div className="mt-auto">
              <a 
                href="#" 
                className="read-more text-[#52b052] font-display font-bold text-[12px] uppercase tracking-[0.05em] hover:opacity-80 transition-standard inline-block"
              >
                READ MORE
              </a>
            </div>
          </div>

          {/* Featured Image Area (Right on Desktop) */}
          <div className="w-full lg:w-[59.5%] relative min-h-[280px] md:min-h-[400px] lg:min-h-auto overflow-hidden">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_10-Must-Have-AI-Features-for-Moder-1.png"
              alt="10 Must-Have AI Features for Modern E-commerce Apps Banner"
              className="object-cover object-center"
              
            />
            {/* Optional Overlay/Badge if needed by original design (though not explicitly shown in prompt instructions beyond split layout) */}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedPost;