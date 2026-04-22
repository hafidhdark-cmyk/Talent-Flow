function Stats() {
  const stats = [
    { value: '12,400+', label: 'Active Learners' },
    { value: '340+', label: 'Courses Available' },
    { value: '98%', label: 'Satisfaction Rate' }
  ]

  return (
    <section className="bg-[#F0F2F8] py-16 px-6 md:px-16">
      <div className="bg-[#1E3A8A] rounded-3xl py-6 md:py-12 px-6 md:px-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <h3 className="text-xs md:text-4xl font-bold text-white mb-2">{stat.value}</h3>
              <p className="text-[#B9C2DB] text-[10px] md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats