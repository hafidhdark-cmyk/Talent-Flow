import logo from '../assets/Frame.png'

function Footer() {
  return (
    <footer className="bg-[#171B22] py-8 px-6 md:px-16">
  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
    
    {/* Logo */}
    <div className="flex items-center">
      <img src={logo} alt="TalentFlow Logo" className="w-28 h-10 object-contain" />
    </div>

    {/* Copyright */}
    <p className="text-[#B9C2DB] text-xs">
      © 2026 TalentFlow. All rights reservered.
    </p>

    {/* Links */}
    <div className="flex items-center gap-6">
      <a href="#" className="text-[#B9C2DB] text-xs hover:text-white">Privacy</a>
      <a href="#" className="text-[#B9C2DB] text-xs hover:text-white">Terms</a>
      <a href="#" className="text-[#B9C2DB] text-xs hover:text-white">Support</a>
    </div>

  </div>
</footer>
  )
}

export default Footer