import React from 'react';
import Image from 'next/image';

interface BlogPost {
  title: string;
  excerpt: string;
  author: string;
  authorRole?: string;
  authorAvatar: string;
  image: string;
  link: string;
}

const blogPosts: BlogPost[] = [
  {
    title: "Top 10 AI Development Companies for Your Custom Software Project",
    excerpt: "The AI question has changed: It’s no longer “Should we use it?” but “Who can build it right?” Whether it’s adding intelligent search to your platform, automating document processing, personalizing user journeys, or building an AI-powered product from scratch, the execution matters as much as the idea. And execution is where the right development partner ...",
    author: "Shubendu Biswas",
    authorAvatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Shubendu-Biswas-150x150-1.jpeg",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_-Top-10-AI-Development-Companies-f-8.png",
    link: "#"
  },
  {
    title: "Full Stack Development in the Age of AI: Building Intelligent Applications",
    excerpt: "The landscape of full-stack development has shifted considerably over the past two years. What started as experimental integrations of machine learning models has evolved into a fundamental rethinking of how we architect and build applications. I’ve spent the better part of eighteen months working with teams transitioning from traditional full-stack patterns to AI-enhanced architectures, and ...",
    author: "Ipsita Rout",
    authorAvatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Ipsita-Rout-150x150-6.jpg",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_-Full-Stack-Development-in-the-Age-9.png",
    link: "#"
  },
  {
    title: "Capital Numbers at Web Summit 2025: Building Global Partnerships in Lisbon",
    excerpt: "The Capital Numbers team has just wrapped up an inspiring week at Web Summit Lisbon 2025, one of the world’s largest and most influential technology conferences. Held from November 10–13, 2025, the event brought together thousands of innovators, entrepreneurs, and global leaders to discuss the future of technology, digital transformation, and business growth. Key Highlights ...",
    author: "Ani Ray",
    authorRole: "Content Editor",
    authorAvatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/s-f-girl-4.png", // Using the provided asset as instructed despite naming mismatch
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Websummit-2025_Lisbon-1-10.png",
    link: "#"
  }
];

const BlogCard = ({ post }: { post: BlogPost }) => {
  return (
    <article className="flex flex-col bg-white rounded-[8px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] h-full">
      <div className="relative aspect-[370/215] w-full">
        <img 
          src={post.image} 
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="p-[25px] flex flex-col flex-grow">
        <div className="flex items-center gap-[10px] mb-[15px]">
          <div className="relative w-[35px] h-[35px] rounded-full overflow-hidden flex-shrink-0">
            <img 
              src={post.authorAvatar} 
              alt={post.author}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[13px] font-semibold text-[#3C835D] leading-[1.4] font-body">
              {post.author}
            </span>
            {post.authorRole && (
              <span className="text-[11px] font-normal text-[#666666] leading-[1.2] font-body">
                {post.authorRole}
              </span>
            )}
          </div>
        </div>

        <h3 className="text-[22px] font-bold text-[#00234B] leading-[1.3] mb-[15px] font-display line-clamp-3">
          <a href={post.link} className="hover:text-[#FF5E00] transition-colors">
            {post.title}
          </a>
        </h3>

        <p className="text-[15px] leading-[1.6] text-[#666666] font-body mb-[20px] line-clamp-5">
          {post.excerpt}
        </p>

        <div className="mt-auto">
          <a 
            href={post.link} 
            className="text-[13px] font-semibold text-[#3C835D] uppercase tracking-[0.05em] hover:underline font-body flex items-center gap-1"
          >
            READ MORE
          </a>
        </div>
      </div>
    </article>
  );
};

export default function BlogGridTier3() {
  return (
    <section className="bg-[#F2F2F2] py-[40px] md:py-[60px]">
      <div className="container px-4 mx-auto ">
        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] mb-[50px]">
          {blogPosts.map((post, index) => (
            <BlogCard key={index} post={post} />
          ))}
        </div>

        {/* Load More Button Container */}
        <div className="flex justify-center">
          <button 
            className="bg-[#FF5E00] text-white text-[16px] font-bold py-[18px] px-[40px] rounded-[8px] uppercase tracking-[0.025em] transition-all duration-300 hover:translate-y-[-2px] hover:brightness-110 shadow-lg min-w-[280px] sm:min-w-[350px] font-display"
          >
            CLICK TO LOAD MORE
          </button>
        </div>
      </div>
    </section>
  );
}

// Inline styles for the component if globals weren't sufficient, 
// though global utility classes were prioritized here.
const styles = {
  cardShadow: {
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
  }
};