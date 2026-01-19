export default function LeadershipTeam() {
  const teamMembers = [
    {
      name: "Mukul Gupta",
      role: "CEO",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/mukul-gupta-24.png"
    },
    {
      name: "Sanket Harlalka",
      role: "CFO",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/sanket-hallalka-25.png"
    },
    {
      name: "Pushpal Mazumder",
      role: "CTO",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/pushpal-mazumder-26.png"
    },
    {
      name: "Anindya Mukherjee",
      role: "Director of Operations",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/anindya-mukherjee-27.png"
    },
    {
      name: "Subhrajit Das",
      role: "Director of HR & Compliances",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/subhrajit-das-28.png"
    },
    {
      name: "Vipul Gupta",
      role: "Executive Director",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/vipul-gupta-29.png"
    },
    {
      name: "Jose Espinoza",
      role: "Director of Client Service (EU)",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/jose-espinoza-30.png"
    },
    {
      name: "Souvik Mukherjee",
      role: "Head of Marketing",
      image: null
    },
    {
      name: "Subhankar Mukherjee",
      role: "Director of Sales",
      image: null
    },
    {
      name: "Shubhang Malviya",
      role: "Director - AI Solutions & Modeling",
      image: null
    },
    {
      name: "Abhideep Bhattarcharjee",
      role: "Head of Channel Partnership",
      image: null
    },
    {
      name: "Paromita Biswas Panja",
      role: "Manager - HR & PR",
      image: null
    },
    {
      name: "Souvik Chowdhury",
      role: "Delivery Manager (Digital)",
      image: null
    },
    {
      name: "Abhijit Sarkar",
      role: "Delivery Manager (UI/UX)",
      image: null
    },
    {
      name: "Subhajit Das",
      role: "Delivery Manager (Managed Services)",
      image: null
    }
  ];

  const linkedinIcon = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/linkedin-78.svg";

  return (
    <section className="bg-white py-20 px-6 sm:px-10">
      <div className="container mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-[36px] font-bold text-[#1A1A1A] mb-4 leading-[1.3]">
            Leadership Team
          </h2>
          <p className="text-[16px] text-[#1A1A1A] max-w-[900px] mx-auto leading-[1.6]">
            Everyone in our leadership team has been with the organization for over ten years. They built their own teams and know the trade better than anyone. Our company leaders are executive sponsors in our client relationships and are prominent experts in technology, finance, and offshore delivery.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 mb-16">
          {teamMembers.map((member, index) => (
            <div key={index} className="flex flex-col items-center group">
              {/* Image Container with LinkedIn Overlay */}
              <div className="relative mb-5">
                <div className="w-[140px] h-[140px] rounded-full overflow-hidden border border-gray-100 shadow-sm relative bg-gray-50 flex items-center justify-center">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      width={140}
                      height={140}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-gray-400 uppercase">
                      {member.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  )}
                </div>
                
                {/* LinkedIn Badge */}
                <a 
                  href="#"
                  className="absolute bottom-1 right-1 w-9 h-9 rounded-full shadow-md z-10 block transition-transform hover:scale-110"
                  aria-label={`LinkedIn for ${member.name}`}
                >
                  <img 
                    src={linkedinIcon} 
                    alt="LinkedIn" 
                    width={36} 
                    height={36}
                    className="w-full h-full"
                  />
                </a>
              </div>

              {/* Text Info */}
              <div className="text-center">
                <h3 className="text-[18px] sm:text-[20px] font-bold text-[#1A1A1A] mb-1 leading-tight">
                  {member.name}
                </h3>
                <p className="text-[14px] text-[#666666] leading-tight">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <button className="bg-[#FF6633] hover:bg-[#E55A1F] text-white font-semibold py-4 px-10 rounded-[4px] inline-flex items-center gap-2 transition-all duration-300 text-[16px]">
            Meet The Innovators
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="w-5 h-5"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}