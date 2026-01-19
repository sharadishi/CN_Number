import Link from 'next/link'
import React from 'react'
import facebook from '@/assets/facebook.svg'
import linkedin from '@/assets/linkedin.svg'
import x from '@/assets/x.svg'
import youtube from '@/assets/youtube.svg'
import Image from 'next/image'

const Footer = () => {
    return (
        <footer className='bg-[#04254a] pt-[50px] pb-[30px]'>
            <div className='container px-3 py-4 lg:py-0 mx-auto'>
                <div className='grid grid-cols-1 md:grid-cols-2 pb-10 lg:grid-cols-4 gap-6'>
                    <div className='lg:col-span-2'>
                        <h3 className='text-white text-base mb-[15px] font-semibold relative before:content-[""] before:absolute before:-bottom-1.5 before:left-0 before:w-[31px] before:h-0.5 before:block before:bg-[#14df7d]'>Company</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            <nav>
                                <ul className='flex flex-col gap-1'>
                                    <li>
                                        <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>About Us</Link>
                                    </li>
                                    <li>
                                        <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Careers</Link>
                                    </li>
                                    <li>
                                        <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Giving Back</Link>
                                    </li>
                                    <li>
                                        <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Referral Program</Link>
                                    </li>
                                </ul>
                            </nav>
                            <nav>
                                <ul className='flex flex-col gap-1'>
                                    <li>
                                        <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Services</Link>
                                    </li>
                                    <li>
                                        <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Technologies</Link>
                                    </li>
                                    <li>
                                        <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>How We Work</Link>
                                    </li>
                                </ul>
                            </nav>

                        </div>
                    </div>
                    <div>
                        <h3 className='text-white text-base mb-[15px] font-semibold relative before:content-[""] before:absolute before:-bottom-1.5 before:left-0 before:w-[31px] before:h-0.5 before:block before:bg-[#14df7d]'>Insights</h3>
                        <nav>
                            <ul className='flex flex-col gap-1'>
                                <li>
                                    <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Blog</Link>
                                </li>
                                <li>
                                    <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Case Studies</Link>
                                </li>
                                <li>
                                    <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Sitemap</Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    <div>
                        <h3 className='text-white text-base mb-[15px] font-semibold relative before:content-[""] before:absolute before:-bottom-1.5 before:left-0 before:w-[31px] before:h-0.5 before:block before:bg-[#14df7d]'>Policies</h3>
                        <nav>
                            <ul className='flex flex-col gap-1'>
                                <li>
                                    <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>T&C</Link>
                                </li>
                                <li>
                                    <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Privacy Policy</Link>
                                </li>
                                <li>
                                    <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Cookie Policy</Link>
                                </li>
                                <li>
                                    <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Refund Policy</Link>
                                </li>
                                <li>
                                    <Link href="/" className='text-[#c4e0f5] hover:text-white transition-colors duration-300 text-[15px]'>Disclaimer
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
                <hr className='mb-9 w-full border-[#15467e]' />
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 mb-3 lg:mb-0'>
                    <div className='lg:col-span-8'>
                        <p className='mb-[30px] text-sm text-[#aec7da] leading-[24px] text-center lg:text-left'>Copyright 2012 - 2026 Capital Numbers Infotech Limited. All Rights Reserved.
                            <br />CIN: L72200WB2012PLC183599
                        </p>
                    </div>
                    <div className='lg:col-span-4 flex items-center justify-center lg:justify-end gap-1.5'>
                        {[linkedin, facebook, x, youtube].map((item, index) => (
                            <Link href="/" key={index}>
                                <Image src={item} alt="Social Media Icon" width={35} height={35} className="w-[35px] rounded-full h-[35px] hover:opacity-80 transition-opacity duration-300" />
                            </Link>
                        ))}
                    </div>
                </div>
                <p className='text-[#5b7490] text-xs mb-6'>* All trademarks and logos are the property of their respective owners. Use is for identification and reference only and does not imply endorsement or affiliation. <Link href="/" className='underline hover:no-underline'>See disclaimer</Link></p>
            </div>
        </footer>
    )
}

export default Footer