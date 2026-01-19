import Image from 'next/image';

/**
 * SecondaryFeatured component
 * 
 * Clones the secondary wide-layout post for "The Role of DevOps in Full Stack Development"
 * featuring text content and author on the left and a technical graphic on the right.
 * 
 * @returns {JSX.Element} The SecondaryFeatured section.
 */
export default function SecondaryFeatured() {
  return (
    <section className="bg-[#F2F2F2] py-10 md:py-2 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 ">
        <div className="bg-white rounded-[8px] overflow-hidden flex flex-col md:flex-row shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-none">
          {/* Left Side: Text Content & Author */}
          <div className="w-full md:w-[41.5%] p-6 md:p-10 lg:p-[50px] flex flex-col justify-center">
            {/* Author Attribution */}
            <div className="flex items-center gap-[10px] mb-6 md:mb-7">
              <div className="relative w-9 h-9 md:w-[38px] md:h-[38px] rounded-full overflow-hidden flex-shrink-0 border border-gray-100">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Giri-Orsu-Image-1-150x150-5.jpg"
                  alt="Giri Orsu"
                  className="object-cover"
                />
              </div>
              <span className="text-[#3C835D] text-[13px] font-semibold hover:underline cursor-pointer font-body leading-[1.4]">
                Giri Orsu
              </span>
            </div>

            {/* Post Heading */}
            <h2 className="font-display text-[#00234B] text-[22px] md:text-[24px] lg:text-[28px] font-bold leading-[1.3] mb-5 md:mb-6">
              <a 
                href="#" 
                className="hover:text-[#FF5E00] transition-colors duration-300"
              >
                The Role of DevOps in Full Stack Development
              </a>
            </h2>

            {/* Post Description / Excerpt */}
            <p className="text-[#333333] text-[14px] md:text-[16px] leading-[1.6] mb-8 md:mb-10 font-body">
              The software industry is undergoing a significant transformation driven by the demand for faster releases, higher reliability, and seamless user experiences. Full Stack Development has played a central role in this shift by enabling developers to work across both frontend and backend layers of an application. However, as applications scale and environments become more dynamic, ...
            </p>

            {/* Navigation: Read More Link */}
            <div className="mt-auto">
              <a
                href="#"
                className="text-[#3C835D] text-[13px] font-bold uppercase tracking-[0.05em] hover:underline font-body inline-block"
              >
                READ MORE
              </a>
            </div>
          </div>

          {/* Right Side: Visual Graphic Asset */}
          <div className="w-full md:w-[58.5%] relative min-h-[300px] md:min-h-[460px]">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/24_In-House-Banner_The-Role-of-DevOps-in-Full-Stac-7.png"
              alt="Technical DevOps Graphic with servers and network lines"
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}