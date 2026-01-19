// export interface BlogPost {
//     title: string;
//     excerpt: string;
//     image: string;
//     author: string;
//     role?: string;
//     avatar: string;
//     link: string;
// }

// interface BlogCardProps {
//     post: BlogPost;
//     className?: string;
//     layout?: '1-card' | '2-card' | '3-card';
// }

// interface BlogGridProps {
//     posts: BlogPost[];
//     layout: '1-card' | '2-card' | '3-card';
//     className?: string;
// }

// export const BlogCard = ({
//     post,
//     className = "",
//     layout = "3-card",
// }: BlogCardProps) => {
//     // 1-card layout (horizontal)
//     if (layout === '1-card') {
//         return (
//             <article
//                 className="blog-card flex flex-row-reverse h-full bg-white transition-standard hover:-translate-y-[5px]"
//                 style={{ boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)' }}
//             >
//                 {/* Image */}
//                 <div className="relative w-full overflow-hidden rounded-t-[8px]">
//                     <img
//                         src={post.image}
//                         alt={post.title}
//                         className="object-cover"
//                     />
//                 </div>

//                 {/* Content */}
//                 <div className="flex flex-col flex-grow p-[30px]">
//                     {/* Author */}
//                     <div className="flex items-center mb-[15px]">
//                         <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden mr-[10px]">
//                             <img
//                                 src={post.avatar}
//                                 alt={post.author}
//                                 className="object-cover"
//                             />
//                         </div>

//                         <div className="flex flex-col">
//                             <span className="font-display font-semibold text-[13px] text-[#52b052]">
//                                 {post.author}
//                             </span>
//                             {post.role && (
//                                 <span className="text-[11px] text-[#444444] opacity-80">
//                                     {post.role}
//                                 </span>
//                             )}
//                         </div>
//                     </div>

//                     {/* Title */}
//                     <h3 className="font-display font-bold text-[20px] text-[#222222] mb-[15px] leading-[1.4] line-clamp-3">
//                         <a
//                             href={post.link}
//                             className="hover:text-[#52b052] transition-standard"
//                         >
//                             {post.title}
//                         </a>
//                     </h3>

//                     {/* Excerpt */}
//                     <p className="font-body text-[15px] text-[#444444] leading-[1.6] mb-[20px] line-clamp-4">
//                         {post.excerpt}
//                     </p>

//                     {/* CTA */}
//                     <div className="mt-auto">
//                         <a
//                             href={post.link}
//                             className="font-display font-bold text-[12px] text-[#52b052] uppercase tracking-[0.05em]"
//                         >
//                             Read More
//                         </a>
//                     </div>
//                 </div>
//             </article>
//         );
//     }

//     // 2-card & 3-card layout (vertical)
//     return (
//         <article
//             className={`blog-card flex flex-col h-full bg-white transition-standard hover:-translate-y-[5px] ${className}`}
//             style={{ boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)' }}
//         >
//             {/* Image */}
//             <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-[8px]">
//                 <img
//                     src={post.image}
//                     alt={post.title}
//                     className="object-cover"
//                 />
//             </div>

//             {/* Content */}
//             <div className="flex flex-col flex-grow p-[30px]">
//                 {/* Author */}
//                 <div className="flex items-center mb-[15px]">
//                     <div className="relative w-[40px] h-[40px] rounded-full overflow-hidden mr-[10px]">
//                         <img
//                             src={post.avatar}
//                             alt={post.author}
//                             className="object-cover"
//                         />
//                     </div>

//                     <div className="flex flex-col">
//                         <span className="font-display font-semibold text-[13px] text-[#52b052]">
//                             {post.author}
//                         </span>
//                         {post.role && (
//                             <span className="text-[11px] text-[#444444] opacity-80">
//                                 {post.role}
//                             </span>
//                         )}
//                     </div>
//                 </div>

//                 {/* Title */}
//                 <h3 className="font-display font-bold text-[20px] text-[#222222] mb-[15px] leading-[1.4] line-clamp-3">
//                     <a
//                         href={post.link}
//                         className="hover:text-[#52b052] transition-standard"
//                     >
//                         {post.title}
//                     </a>
//                 </h3>

//                 {/* Excerpt */}
//                 <p className="font-body text-[15px] text-[#444444] leading-[1.6] mb-[20px] line-clamp-4">
//                     {post.excerpt}
//                 </p>

//                 {/* CTA */}
//                 <div className="mt-auto">
//                     <a
//                         href={post.link}
//                         className="font-display font-bold text-[12px] text-[#52b052] uppercase tracking-[0.05em]"
//                     >
//                         Read More
//                     </a>
//                 </div>
//             </div>
//         </article>
//     );
// };


// export const BlogGrid = ({
//     posts,
//     layout,
//     className = "",
// }: BlogGridProps) => {
//     const gridClasses = {
//         '1-card': 'grid grid-cols-1 gap-[30px]',
//         '2-card': 'grid grid-cols-1 md:grid-cols-2 gap-[30px]',
//         '3-card': 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]',
//     };

//     return (
//         <div className={`${gridClasses[layout]} ${className}`}>
//             {posts.map((post, index) => (
//                 <BlogCard
//                     key={`${post.title}-${index}`}
//                     post={post}
//                     layout={layout}
//                 />
//             ))}
//         </div>
//     );
// };
