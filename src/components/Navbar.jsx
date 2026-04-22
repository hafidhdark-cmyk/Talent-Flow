import { useState } from "react"
import { Icon } from '@iconify/react'
import logo from '../assets/Frame.png'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="flex items-center justify-between px-10 py-4 bg-white shadow-sm  relative">
            {/* Logo */}
            <div className="flex items-center">
                <img src="/src/assets/Frame.png" alt="TalentFlow Logo" className="w-32 h-12" />
            </div>
            {/* Nav Links - Desktop */}
            <ul className="hidden md:flex gap-8 text-sm text-[#171B22] font-medium">
                <li className="cursor-pointer hover:text-[#1B357E]">Features</li>
                <li className="cursor-pointer hover:text-[#1B357E]">Preview</li>
                <li className="cursor-pointer hover:text-[#1B357E]">Pricing</li>
                <li className="cursor-pointer hover:text-[#1B357E]">About</li>
            </ul>

            {/* Buttons - Desktop */}
            <div className="hidden md:flex items-center gap-4">
                <button className="text-sm text-[#171B22] font-medium hover:text-[#1B357E]">
                    Login
                </button>
                <button className="bg-[#1E3A8A] text-white text-sm font-medium px-5 py-2 rounded-xl hover:opacity-90">
                    Get Started
                </button>
            </div>

            {/* Hamburger - Mobile */}
            <button
                className="md:hidden text-[#171B22]"
                onClick={() => setIsOpen(!isOpen)}
            >
                <Icon icon={isOpen ? 'mdi:close' : 'mdi:menu'} className="text-2xl" />
            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-16 left-0 w-full bg-white shadow-lg z-50 px-6 py-6 flex flex-col gap-4 md:hidden">
                    <ul className="flex flex-col gap-4 text-sm text-[#171B22] font-medium">
                        <li className="cursor-pointer hover:text-[#1B357E]">Features</li>
                        <li className="cursor-pointer hover:text-[#1B357E]">Preview</li>
                        <li className="cursor-pointer hover:text-[#1B357E]">Pricing</li>
                        <li className="cursor-pointer hover:text-[#1B357E]">About</li>
                    </ul>
                    <button className="text-sm text-[#171B22] font-medium hover:text-[#1B357E] text-left">
                        Login
                    </button>
                    <button className="bg-[#1E3A8A] text-white text-sm font-medium px-5 py-2 rounded-xl hover:opacity-90 w-full">
                        Get Started
                    </button>
                </div>
            )}
        </nav>
    )
}

export default Navbar