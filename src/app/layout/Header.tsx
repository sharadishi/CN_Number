"use client"
import React, { useEffect, useState } from 'react'
import logo from '@/assets/logo.svg'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, ChevronRight, MoveRight, TextAlignStart, X, ChevronUp, CirclePlus, CircleX } from 'lucide-react'
import headerData from '@/data/header-data.json'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Button } from '@/components/ui/button'

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [openDropdowns, setOpenDropdowns] = useState<{ [key: string]: boolean }>({})
    const [isScrolled, setIsScrolled] = useState(false)

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const toggleMobileDropdown = (navLabel: string) => {
        setOpenDropdowns(prev => ({
            ...prev,
            [navLabel]: !prev[navLabel]
        }))
    }
    useEffect(()=>{
        window.addEventListener('scroll',()=>{
            if(window.scrollY > 0){
                setIsScrolled(true)
            }else{
                setIsScrolled(false)
            }
        })

    },[])


    return (
        <header className={`lg:min-h-[50px] lg:p-0 z-50 fixed top-0 left-0 right-0 w-full bg-white ${isScrolled && "border-b border-border"}`}>
            <div className="container px-3 py-2.5 lg:py-0 mx-auto">
                <div className='flex justify-between items-center'>
                    <div className='flex justify-start items-center'>
                        <Link href="/" className='py-2'>
                            <Image src={logo} alt="Logo" width={159} loading="eager" />
                        </Link>
                    </div>
                    <nav className='lg:block hidden'>
                        <ul className="flex justify-start ml-3 xl:ml-7 relative">
                            {headerData.navigationItems.map((navItem) => (
                                <li key={navItem.id} className="mx-2.5 py-6 relative group">
                                    <Link
                                        href={navItem.href}
                                        className="text-foreground font-medium group-hover:text-[#29ad95] transition-colors text-sm xl:text-base duration-300 flex items-center gap-1"
                                    >
                                        <span>{navItem.label}</span>
                                        {navItem.hasDropdown && <ChevronDown size={17} />}
                                    </Link>

                                    <div className="absolute left-0 right-0 bottom-0 mx-auto h-[4px] w-full bg-[#29ad95] scale-[1.2] opacity-0 invisible transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-hover:visible" />

                                    {navItem.hasDropdown && navItem.dropdownItems && (
                                        <ul className={`absolute opacity-0 invisible transition-all duration-300 group-hover:opacity-100 group-hover:visible translate-y-2.5 group-hover:translate-y-0 top-[81px] bg-white shadow-[1px_0_13px_7px_rgba(0,0,0,.1)] before:absolute before:h-[10px] before:top-[-10px] before:left-0 before:right-0 before:w-full before:content-[''] ${navItem.label === 'Industries'
                                            ? 'w-[500px] left-[-195px] flex flex-wrap'
                                            : 'w-[334px]'
                                            }`}>
                                            {navItem.dropdownItems.map((dropdownItem, index) => (
                                                <li
                                                    key={dropdownItem.id}
                                                    className={`relative cursor-pointer transition-all duration-300 hover:bg-[linear-gradient(120deg,#24cd7b_0%,#355fd5_60%)] group/item ${navItem.label === 'Industries' ? 'flex-[0_0_50%]' : ''
                                                        }`}
                                                >
                                                    <Link
                                                        href={dropdownItem.href}
                                                        className={`py-4 px-[30px] font-semibold block w-full text-foreground group-hover/item:text-white ${index < navItem.dropdownItems.length - 1
                                                            ? "after:content-[''] after:absolute after:top-inherit after:-bottom-px after:left-0 after:right-0 after:w-[82%] after:h-px after:mx-auto after:border-b after:border-dashed after:border-[#d9d9d9] after:bg-transparent"
                                                            : ''
                                                            }`}
                                                    >
                                                        {dropdownItem.label}
                                                        {dropdownItem.hasSubMenu && (
                                                            <ChevronRight
                                                                size={17}
                                                                className="absolute top-1/2 right-[15px] -translate-y-1/2 block text-[#0d6efd] group-hover/item:text-white"
                                                            />
                                                        )}
                                                    </Link>

                                                    {dropdownItem.hasSubMenu && dropdownItem.subMenuItems && (
                                                        <ul className="absolute invisible opacity-0 transition-all duration-300 group-hover/item:visible group-hover/item:opacity-100 group-hover/item:translate-x-0 -translate-x-[30px] top-0 right-[-303px] w-[303px] py-2.5 bg-[#355fd5]">
                                                            {dropdownItem.subMenuItems.map((subItem) => (
                                                                <li
                                                                    key={subItem.id}
                                                                    className="py-px px-[15px] group/sub relative"
                                                                >
                                                                    <Link
                                                                        href={subItem.href}
                                                                        className="py-2 px-[15px] font-medium rounded-[4px] group-hover/sub:bg-[#26459b] transition-colors duration-300 block text-white"
                                                                    >
                                                                        {subItem.label}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className='justify-self-end flex items-center gap-4 ml-3 xl:ml-7'>
                        <Button  variant={isScrolled ? "solid" : "outline"} size="lg" iconPosition="right"  bgColor={"primary"}>
                            Hire us
                            <MoveRight />
                        </Button>
                        <Button iconPosition="only" width="icon" size={"lg"} onClick={toggleMobileMenu} className='lg:hidden'>
                            {isMobileMenuOpen ? <X /> : <TextAlignStart />}
                        </Button>
                    </div>
                    <nav className={`lg:hidden fixed top-[75px] left-0 z-50 w-full h-[calc(100vh-75px)] right-0 bg-[linear-gradient(280deg,#24cd7b_0,#355fd5_70%)] transform transition-all duration-500 ease-in-out shadow-2xl ${isMobileMenuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"}`}>
                        <ScrollArea className='h-[calc(100vh-70px)]'>
                            <div className="p-[15px]">
                                {headerData.navigationItems.map((navItem) => (
                                    <div key={navItem.id} className="mb-2">
                                        {navItem.hasDropdown ? (
                                            <Collapsible
                                                open={openDropdowns[navItem.label]}
                                                onOpenChange={() => toggleMobileDropdown(navItem.label)}
                                            >
                                                <CollapsibleTrigger asChild>
                                                    <button className="text-white justify-between items-center text-base font-semibold flex gap-2 w-full text-left py-2.5 rounded-xl group">
                                                        <span className="flex items-center text-[21px] gap-3">
                                                            {navItem.label}
                                                        </span>
                                                        <div className={`transform transition-transform duration-300 ${openDropdowns[navItem.label] ? 'rotate-180' : ''}`}>
                                                            {openDropdowns[navItem.label] ? <CircleX size={28} /> : <CirclePlus size={28} />}
                                                        </div>
                                                    </button>
                                                </CollapsibleTrigger>
                                                <CollapsibleContent className="space-y-1 ">
                                                    {navItem.dropdownItems?.map((dropdownItem) => (
                                                        <div key={dropdownItem.id} className="">
                                                            {dropdownItem.hasSubMenu ? (
                                                                <div className=''>
                                                                    <button className="text-white font-medium flex mb-2.5 items-center gap-1 w-full text-left py-[5px] rounded-lg hover:bg-white/5 transition-all duration-300 group  ">
                                                                        <ChevronRight size={18} className=" transform transition-transform duration-300 group-hover:translate-x-1" />
                                                                        <span className='text-lg relative before:content-[""] before:absolute before:bottom-0 before:left-0 before:w-[35px] before:h-0.5 before:block before:bg-success'>{dropdownItem.label}</span>
                                                                    </button>
                                                                    <div className='relative mx-2.5 h-full after:content-[""] after:absolute after:left-0 after:top-0 after:w-px after:h-[90%] after:bg-white after:block'>

                                                                        {dropdownItem.subMenuItems?.map((subItem) => (

                                                                            <Link
                                                                                key={subItem.id}
                                                                                href={subItem.href}
                                                                                className="text-white relative before:content-[''] before:absolute before:left-0 before:top-[15px] before:w-[15px] before:h-px before:bg-white before:block text-base font-normal block py-[5px] pl-5 rounded-md hover:bg-white/5 transition-all duration-300 group"
                                                                                onClick={() => setIsMobileMenuOpen(false)}
                                                                            >
                                                                                <div className="flex items-center gap-2">
                                                                                    {subItem.label}
                                                                                </div>
                                                                            </Link>

                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                <Link
                                                                    href={dropdownItem.href}
                                                                    className="text-white font-medium flex mb-2.5 items-center gap-1 w-full text-left py-[5px] rounded-lg hover:bg-white/5 transition-all duration-300 group"
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                >
                                                                    <ChevronRight size={18} className=" transform transition-transform duration-300 group-hover:translate-x-1" />
                                                                    <span className='text-lg'>{dropdownItem.label}</span>
                                                                </Link>
                                                            )}
                                                        </div>
                                                    ))}
                                                </CollapsibleContent>
                                            </Collapsible>
                                        ) : (
                                            <Link
                                                href={navItem.href}
                                                className="text-white justify-between items-center text-base font-semibold flex gap-2 w-full text-left py-2.5 rounded-xl transition-all duration-300 group"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                <span className='text-[21px]'>{navItem.label}</span>
                                            </Link>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </nav>

                </div>
            </div>
        </header >
    )
}

export default Header