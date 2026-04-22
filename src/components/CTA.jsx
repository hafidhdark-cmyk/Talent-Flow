function CTA() {
  return (
    <section
      className="py-20 md:py-28 px-6 md:px-16 text-center relative overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at 60% 50%, #3152AD 0%, #082B8E 60%, #082B8E 100%)`,
        backgroundImage: `
          radial-gradient(ellipse at 60% 50%, #3152AD 0%, #082B8E 60%, #082B8E 100%),
          radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)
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

      <div className="relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-4 bg-[#4B61A1] text-white/70 text-[10px] md:text-base font-semibold px-5 py-3 rounded-full mb-8 w-[80%] md:w-auto justify-center mx-auto">
          <span className="w-3 h-3 bg-green-400 rounded-full"></span>
          START TODAY — IT'S FREE
        </div>

        {/* Heading */}
        <h2 className="text-2xl md:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight mb-6">
          Ready to accelerate your learning?
        </h2>

        {/* Subtext */}
        <p className="text-[#B9C2DB] text-sm max-w-md mx-auto mb-10">
          Join over 12,000 learners already growing on TalentFlow. Set up your account in under a minute.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-4 mb-4">
          <button className="bg-[#1E3A8A] text-white font-semibold text-sm px-6 py-3 rounded-full hover:opacity-90">
            Get Started — It's Free →
          </button>
          <button className="bg-[#4B61A1] text-white font-semibold text-sm px-6 py-3 rounded-full flex items-center gap-2">
            Continue Learning
            <span className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-xs">▶</span>
          </button>
        </div>

        {/* Note */}
        <p className="text-[#B9C2DB] text-xs">
          No credit card required · Free forever plan · Cancel anytime
        </p>
      </div>
    </section>
  )
}

export default CTA