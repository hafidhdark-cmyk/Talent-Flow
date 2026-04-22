import dashboard from '../assets/dashboard.png'
import collaboration from '../assets/collaboration.png'

function ProductPreview() {
  return (
    <section className="bg-white py-20 px-6 md:px-16">
      {/* Badge */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex items-center gap-2 bg-[#E9EBF3] text-[#1E3A8A] font-semibold text-[10px] md:text-base px-4 py-2 rounded-full  mb-6 w-[60%] md:w-auto justify-center mx-auto">
          <span className="w-2 h-2 bg-[#1E3A8A] rounded-full"></span>
          PRODUCT PREVIEW
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-2xl md:text-4xl font-bold text-[#171B22] mb-4">
          Built to keep you in flow
        </h2>
        <p className="text-gray-900 text-sm max-w-lg mx-auto leading-relaxed">
          A clean, distraction-free interface designed around how you actually learn, not how software teams want you to use their tools
        </p>
      </div>

      {/* Dashboard Images */}
      <div className="flex flex-col md:flex-row gap-6 justify-center">
        {/* Dashboard Image */}
        <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 w-full md:w-[48%]">
          <img src={dashboard} alt="Dashboard" className="w-full h-full object-cover" />
        </div>

        {/* Collaboration Image */}
        <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 w-full md:w-[48%]">
          <img src={collaboration} alt="Collaboration" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  )
}

export default ProductPreview