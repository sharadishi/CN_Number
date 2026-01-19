import React from 'react';
import Image from 'next/image';

const BlogGridTier2 = () => {
  const posts = [
    {
      id: 1,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_AWS-Cost-Optimization-Checklist_20-5.png",
      author: {
        name: "Aniruddh Bhattacharya",
        role: "",
        avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/aniruddh-bhattacharya-150x150-2.jpg"
      },
      title: "AWS Cost Optimization Checklist: 20 Proven Ideas to Consider",
      excerpt: "Managing AWS costs can be tricky, especially when your cloud usage keeps growing, and you don’t always see where the money is going. Idle EC2 instances, oversized databases, unused storage, and constant data transfers can quietly push your bill up month after month. This blog gives you 20 practical and simple ways to optimize AWS ...",
      link: "#"
    },
    {
      id: 2,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Seamless-Riyadh-2025_V2-6.png",
      author: {
        name: "Ani Ray",
        role: "Content Editor",
        avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/s-f-girl-4.png"
      },
      title: "Capital Numbers at Seamless Saudi Arabia 2025: Innovation, Partnerships, and AI‑Powered Growth",
      excerpt: "We’re back from Riyadh after three energetic days at Seamless Saudi Arabia 2025, filled with meetings, ideas, and new partnerships. Hosted from November 17-19 in Riyadh, the event brought together businesses and technology leaders working toward a more digital, AI-ready future. The experience gave us better insight into what Saudi enterprises need most and how ...",
      link: "#"
    }
  ];

  return (
    <section className="bg-[#F2F2F2] py-10 md:py-1 font-body">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
          {posts.map((post) => (
            <div 
              key={post.id} 
              className="bg-white rounded-[8px] overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
            >
              {/* Thumbnail */}
              <div className="relative w-full aspect-[16/9] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 585px"
                />
              </div>

              {/* Card Content */}
              <div className="p-[25px] flex flex-col flex-grow">
                {/* Author Meta */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden shrink-0 border border-gray-100">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-[13px] font-semibold text-[#3C835D] leading-tight">
                      {post.author.name}
                    </span>
                    {post.author.role && (
                      <span className="text-[11px] font-medium text-[#666666] leading-tight">
                        {post.author.role}
                      </span>
                    )}
                  </div>
                </div>

                {/* Post Title */}
                <h3 className="font-display text-[#00234B] text-[22px] font-bold leading-[1.3] mb-4 hover:text-[#FF5E00] transition-colors duration-300">
                  <a href={post.link}>{post.title}</a>
                </h3>

                {/* Excerpt */}
                <p className="text-[#666666] text-base leading-[1.6] mb-6 line-clamp-4">
                  {post.excerpt}
                </p>

                {/* Read More */}
                <div className="mt-auto">
                  <a 
                    href={post.link}
                    className="inline-block text-[#3C835D] text-[13px] font-bold uppercase tracking-[0.05em] hover:underline"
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

export default BlogGridTier2;