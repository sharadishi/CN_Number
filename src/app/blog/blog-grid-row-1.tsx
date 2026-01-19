import React from 'react';
import Image from 'next/image';

const BlogGridRow1 = () => {
  const blogPosts = [
    {
      title: "Top API Trends to Watch in 2026: Security, AI & Governance",
      excerpt: "APIs sit quietly in the background of almost every digital thing you use — payments, logins, deliveries, health apps, banking, you name it. If your business builds or uses software, you’re already relying on APIs more than you realize. But the way APIs are designed, secured, and managed is changing fast. In 2026, it’s not …",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Top-API-Trends-to-Watch-in-2026_Se-2.png",
      author: "Shubendu Biswas",
      role: "",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/aniruddh-bhattacharya-150x150-2.jpg", // Using available avatar as placeholder
      link: "#"
    },
    {
      title: "How US SMEs Can Reduce Software Development Costs by 30–50% with Indian Teams",
      excerpt: "For most US small and mid-sized businesses, software development has quietly become one of the biggest and fastest-rising operational expenses. Developer salaries climb every year, hiring is slow and competitive, and projects that should feel simple end up requiring a dozen specialized skills. The result? Higher costs, longer timelines, and frustrated internal teams. Yet there’s …",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_How-US-SMEs-Can-Reduce-Software-De-3.png",
      author: "Aniruddh Bhattacharya",
      role: "",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/aniruddh-bhattacharya-150x150-2.jpg",
      link: "#"
    },
    {
      title: "Django for E-commerce: When to Choose It Over Shopify or Magento",
      excerpt: "Choosing the right technology for your online store is a big decision. It affects how fast you can launch, how easily you can grow, and how much control you have over your business. Many brands start with popular platforms like Shopify or Magento. They are well-known and trusted, making it easy to go live quickly. …",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Django-for-E-commerce_When-to-Choo-4.png",
      author: "Subhajit Das",
      role: "Delivery Manager",
      avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/subhajit-das-3.png",
      link: "#"
    }
  ];

  return (
    <section className="bg-[#f2f2f2] py-[30px]">
      <div className="container mx-auto px-[15px] ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {blogPosts.map((post, index) => (
            <article 
              key={index} 
              className="blog-card flex flex-col h-full bg-white transition-standard hover:-translate-y-[5px]"
              style={{ boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)' }}
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-[8px]">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="object-cover"
                />
              </div>

              {/* Content Container */}
              <div className="flex flex-col flex-grow p-[30px]">
                {/* Author Info */}
                <div className="flex items-center mb-[15px]">
                  <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden mr-[10px]">
                    <img 
                      src={post.avatar} 
                      alt={post.author}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="author-name font-display font-semibold text-[13px] text-[#52b052] leading-[1.2]">
                      {post.author}
                    </span>
                    {post.role && (
                      <span className="meta-info text-[11px] text-[#444444] opacity-80 leading-[1.2]">
                        {post.role}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-[20px] text-[#222222] mb-[15px] leading-[1.4] line-clamp-3">
                  <a href={post.link} className="hover:text-[#52b052] transition-standard">
                    {post.title}
                  </a>
                </h3>

                {/* Excerpt */}
                <p className="font-body text-[15px] text-[#444444] leading-[1.6] mb-[20px] line-clamp-4">
                  {post.excerpt}
                </p>

                {/* Read More */}
                <div className="mt-auto">
                  <a 
                    href={post.link} 
                    className="read-more font-display font-bold text-[12px] text-[#52b052] uppercase tracking-[0.05em] hover:opacity-80 transition-standard"
                  >
                    READ MORE
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGridRow1;