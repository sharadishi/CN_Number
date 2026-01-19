import React from 'react';
import Image from 'next/image';

const BlogGridRow2 = () => {
  const posts = [
    {
      title: "AWS Cost Optimization Checklist: 20 Proven Ideas to Consider",
      excerpt: "Managing AWS costs can be tricky, especially when your cloud usage keeps growing, and you don’t always see where the money is going. Idle EC2 instances, oversized databases, unused storage, and constant data transfers can quietly push your bill up month after month. This blog gives you 20 practical and simple ways to optimize AWS ...",
      author: "Aniruddh Bhattacharya",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_AWS-Cost-Optimization-Checklist_20-5.png",
      url: "#",
      avatar: "https://www.capitalnumbers.com/blog/wp-content/uploads/2023/12/Aniruddh-Bhattacharya-150x150.jpg" // Fallback based on typical WP structure seen in screenshots
    },
    {
      title: "Capital Numbers at Seamless Saudi Arabia 2025: Innovation, Partnerships, and AI‑Powered Growth",
      excerpt: "We’re back from Riyadh after three energetic days at Seamless Saudi Arabia 2025, filled with meetings, ideas, and new partnerships. Hosted from November 17-19 in Riyadh, the event brought together businesses and technology leaders working toward a more digital, AI-ready future. The experience gave us better insight into what Saudi enterprises need most and how ...",
      author: "Ani Ray",
      role: "Content Editor",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Seamless-Riyadh-2025_V2-6.png",
      url: "#",
      avatar: "https://www.capitalnumbers.com/blog/wp-content/uploads/2024/01/Ani-Ray-150x150.jpg" // Fallback based on typical WP structure
    }
  ];

  return (
    <section className="bg-[#f2f2f2] py-[30px] md:py-[40px]">
      <div className="container mx-auto px-[15px] ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
          {posts.map((post, index) => (
            <div 
              key={index} 
              className="bg-white flex flex-col h-full shadow-[0_4px_15px_rgba(0,0,0,0.05)] transition-transform duration-300 ease-in-out hover:-translate-y-[5px]"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-[8px]">
                <a href={post.url} className="block w-full h-full">
                  <img
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 600px"
                  />
                </a>
              </div>

              {/* Content Area */}
              <div className="p-[30px] flex flex-col flex-grow">
                {/* Author Info */}
                <div className="flex items-center mb-[15px]">
                  <div className="w-[35px] h-[35px] rounded-full overflow-hidden mr-[10px] bg-gray-200">
                    <img 
                      src={post.avatar} 
                      alt={post.author} 
                      width={35} 
                      height={35} 
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-[#52b052] font-display font-semibold text-[13px] leading-[1.2]">
                      {post.author}
                    </span>
                    {post.role && (
                      <span className="block text-[#444444] text-[12px] opacity-80">
                        {post.role}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h2 className="mb-[15px] leading-[1.4]">
                  <a 
                    href={post.url} 
                    className="font-display font-bold text-[20px] text-[#222222] hover:text-[#52b052] transition-colors duration-300"
                  >
                    {post.title}
                  </a>
                </h2>

                {/* Excerpt */}
                <p className="text-[#444444] font-body text-[15px] line-height-[1.6] mb-auto">
                  {post.excerpt}
                </p>

                {/* Read More */}
                <div className="mt-[20px]">
                  <a 
                    href={post.url} 
                    className="read-more text-[#52b052] font-display font-bold text-[12px] uppercase tracking-[0.05em] hover:opacity-80 transition-all duration-300"
                  >
                    READ MORE
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGridRow2;
