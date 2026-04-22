import { Icon } from '@iconify/react';

function Hero() {
    return (
        <section
            className="min-h-screen px-6 md:px-16 py-20 flex flex-col md:flex-row items-center justify-between relative overflow-hidden gap-10"
            style={{
                background: `
    radial-gradient(ellipse at 60% 50%, #3152AD 0%, #082B8E 60%, #082B8E 100%)
  `,
                backgroundImage: `
    radial-gradient(ellipse at 60% 50%, #3152AD 0%, #082B8E 60%, #082B8E 100%),
    radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)
  `,
                backgroundSize: `100% 100%, 22px 22px`
            }}
        >
            {/* Dotted Overlay */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)`,
                    backgroundSize: '22px 22px'
                }}
            ></div>

            {/* Left Content */}
            <div className="max-w-lg z-10 text-left md:text-left">
                {/* Badge */}
                <div className="inline-flex items-center gap-4 bg-[#4B61A1] text-white font-semibold text-xs px-4 py-2 rounded-full mb-6">
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                    NOW WITH AI TUTOR SUPPORT
                </div>

                {/* Headline */}
                <h1 className="text-5xl font-bold text-white leading-tight mb-4">
                    Learn Faster. <br />
                    <span className="text-green-400">Collaborate Better.</span> <br />
                    Grow Smarter.
                </h1>

                {/* Subtext */}
                <p className="text-[#B9C2DB] text-sm leading-relaxed mb-8">
                    TalentFlow Brings Courses, Teamwork And AI-Powered Tutoring Into One Seamless Learning Platform, Built For Interns And Professionals Who Want Results.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap md:flex-nowrap items-center gap-4 mb-10">
                    <button className="bg-[#1E3A8A] text-white font-semibold text-sm px-6 py-3 rounded-full hover:opacity-90">
                        Get Started — It's Free →
                    </button>
                    <button className=" bg-[#4B61A1] text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-white/10 flex items-center gap-2">
                        Continue Learning
                        <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">
                            <Icon icon="mdi:play" className="text-white text-xs" />
                        </span>
                    </button>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                        <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center text-white text-xs font-semibold">JD</div>
                        <div className="w-8 h-8 rounded-full bg-[#14B8A6] border-2 border-white flex items-center justify-center text-white text-xs font-semibold ">MK</div>
                        <div className="w-8 h-8 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center text-white text-xs font-semibold">TL</div>
                        <div className="w-8 h-8 rounded-full bg-[#9D4CC3] border-2 border-white flex items-center justify-center text-white text-xs font-semibold">AR</div>
                        <div className="w-8 h-8 rounded-full bg-[#D04D8E] border-2 border-white flex items-center justify-center text-white text-xs font-semibold">+</div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-yellow-400 text-xs">★★★★★</span>
                        <span className="text-[#B9C2DB] text-xs">Trusted by 12,400+ learners worldwide</span>
                    </div>
                </div>
            </div>

            {/* Right Content - Floating Cards Hidden on mobile */}
            <div className="hidden md:block relative z-10 w-[500px] h-72">

                {/* Web Development Card - Bottom Left */}
                <div className="absolute bottom-0 left-0 bg-[#152962] rounded-2xl p-4 shadow-lg w-72">
                    <div className="flex items-center gap-2 mb-2">
                        <Icon icon="mdi:code-tags" className="text-[#1E3A8A] bg-[#687BB1] text-lg rounded-lg" />
                        <div>
                            <p className="text-xs font-semibold text-white">Web Development Co</p>
                            <p className="text-xs text-[#B9C2DB]">Module 4 of 9 · In progress</p>
                        </div>
                    </div>
                    <div className="w-full bg-[#B9C2DB] rounded-full h-1.5 mt-2">
                        <div className="bg-[#1E3A8A] h-1.5 rounded-full w-[65%]"></div>
                    </div>
                    <p className="text-xs text-[#B9C2DB] mt-1">65% Comp.</p>
                </div>

                {/* Team Discussion Card - Top Right */}
                <div className="absolute top-0 right-0 bg-[#152962] rounded-2xl p-4 shadow-lg w-72">
                    <div className="flex items-center gap-2 mb-2">
                        <Icon icon="mdi:account-group" className="text-[#1B357E] text-lg" />
                        <div>
                            <p className="text-xs font-semibold text-white">Team Discussion</p>
                            <p className="text-xs text-gray-400">UI/UX Design Course</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-1">
                            <div className="w-5 h-5 rounded-full bg-[#323B4A] border border-white"></div>
                            <div className="w-5 h-5 rounded-full bg-[#F59E0B] border border-white"></div>
                            <div className="w-5 h-5 rounded-full bg-[#1B357E] border border-white"></div>
                        </div>
                        <div className="bg- text-[#14B8A6] text-xs px-2 py-0.5 rounded-full">
                            Collaboration in progress
                        </div>
                    </div>
                </div>

                {/* TalentFlow AI Card - Bottom Right */}
                <div className="absolute bottom-0 right-0 bg-[#152962] rounded-2xl p-4 shadow-lg w-72">
                    <p className="text-xs font-bold text-white mb-2">✦ TALENTFLOW AI</p>
                    <p className="text-xs text-gray-500 bg-[#98A4C9] rounded-xl px-3 py-2">
                        How can I assist you today?
                    </p>
                </div>

            </div>

        </section>
    )
}

export default Hero