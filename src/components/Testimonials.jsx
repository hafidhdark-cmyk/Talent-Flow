function Testimonials() {
  const testimonials = [
    {
      stars: 5,
      quote: 'The collaboration channels made our team feel connected even though we were fully remote. We submitted better projects because we could actually discuss and iterate together in one place.',
      name: 'Sara Collins',
      role: 'Frontend Developer, Invoiced',
      avatarBg: '#1E3A8A',
      initials: 'SC'
    },
    {
      stars: 5,
      quote: 'TalentFlow\'s AI tutor saved me hours every week when I got stuck on web design concepts, the AI answered instantly, and when I needed more depth, the human tutor picked up seamlessly.',
      name: 'James Adewale',
      role: 'UI Design Intern, Lagos',
      avatarBg: '#1E3A8A',
      initials: 'JA'
    },
    {
      stars: 5,
      quote: 'Tracking my progress in real time kept me motivated. I could see exactly where I was in each module, which assignment was overdue and what to focus on next. No more guessing.',
      name: 'Amaka Osei',
      role: 'Product Manager, Acceso',
      avatarBg: '#1E3A8A',
      initials: 'AO'
    }
  ]

  return (
    <section className="bg-[#F0F2F8] py-20 px-6 md:px-16">
      {/* Badge */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex items-center gap-2 bg-[#E9EBF3] text-[#1E3A8A] font-semibold text-[10px] md:text-base px-4 py-2 rounded-full shadow-sm mb-6 w-[60%] md:w-auto justify-center mx-auto">
          <span className="w-2 h-2 bg-[#1E3A8A] rounded-full"></span>
          WHAT LEARNERS SAY
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-2xl md:text-4xl font-bold text-[#171B22] mb-4">
          Loved by thousands of learners
        </h2>
        <p className="text-gray-900 text-sm max-w-lg mx-auto leading-relaxed">
          From interns to senior professionals, TalentFlow has helped people grow at every stage level up their skills and careers.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {testimonials.map((t, index) => (
          <div key={index} className="bg-white rounded-2xl p-8 shadow-sm min-h-[350px] flex flex-col justify-between">
            {/* Stars */}
            <div className="text-[#DF900A] text-sm mb-4">
              {'★'.repeat(t.stars)}
            </div>

            {/* Quote */}
            <p className="text-sm text-gray-900 leading-relaxed mb-6">
              "{t.quote}"
            </p>

            {/* Reviewer */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: t.avatarBg }}
              >
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#171B22]">{t.name}</p>
                <p className="text-xs text-gray-400">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials