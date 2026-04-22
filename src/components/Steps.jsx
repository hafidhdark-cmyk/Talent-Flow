import { Icon } from '@iconify/react'

function Steps() {
  const steps = [
    {
      number: '1',
      numberBg: '#1E3A8A',
      icon: 'mdi:account',
      iconBg: '#B9C2DB',
      iconColor: '#1E3A8A',
      title: 'Create your account',
      description: 'Sign up in seconds - no credit card are needed. Tell us your goals and we\'ll personalise your experience immediately.'
    },
    {
      number: '2',
      numberBg: '#DF900A',
      icon: 'mdi:tablet',
      iconBg: '#FAD28F',
      iconColor: '#AE7008',
      title: 'Pick your courses',
      description: 'Browse curated learning paths tailored to your industry. Enroll in one course or build a complete curriculum.'
    },
    {
      number: '3',
      numberBg: '#14B8A6',
      icon: 'mdi:trending-up',
      iconBg: '#93DED6',
      iconColor: '#0E8376',
      title: 'Learn and grow',
      description: 'Work through lessons, submit assignments, collaborate with teammates and get instant support whenever you are stuck.'
    }
  ]

  return (
    <section className="bg-[#F0F2F8] py-20 px-6 md:px-16">
      {/* Header */}
      <div className="text-center mb-16">
        {/* Badge */}
        <div className="inline-flex items-center bg-[#E9EBF3] gap-2  text-[#1E3A8A] text-[10px] md:text-base font-semibold  px-5 py-3 shadow-sm rounded-full mb-6 w-[90%] md:w-auto justify-center mx-auto">
          <span className="w-2 h-2 bg-[#1E3A8A] rounded-full"></span>
          NOW WITH AI TUTOR SUPPORT
        </div>

        <h2 className="text-2xl md:text-4xl font-bold text-[#171B22] mb-4">
          Up and running in three steps
        </h2>
        <p className="text-gray-900 text-sm max-w-md mx-auto">
          We've removed every point of friction between you and learning. Getting started takes less than 60 seconds
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mx-auto">
        {steps.map((step, index) => (
          <div key={index} className="bg-white rounded-2xl p-8 shadow-sm flex flex-col items-center text-center">
            {/* Number */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm mb-4"
              style={{ backgroundColor: step.numberBg }}
            >
              {step.number}
            </div>

            {/* Icon */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
              style={{ backgroundColor: step.iconBg }}
            >
              <Icon icon={step.icon} style={{ color: step.iconColor }} className="text-2xl" />
            </div>

            {/* Title */}
            <h3 className="text-base font-bold text-[#171B22] mb-3">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-900 leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Steps