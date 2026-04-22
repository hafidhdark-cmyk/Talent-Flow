import { Icon } from '@iconify/react'

function Features() {
    const features = [
        {
            icon: 'mdi:tablet',
            iconBg: '#E8EAF6',
            iconColor: '#5C6BC0',
            title: 'Learn at your pace',
            description: 'Structured courses with flexible scheduling and real progress tracking that adapts to your life'
        },
        {
            icon: 'mdi:account-multiple',
            iconBg: '#FFF3E0',
            iconColor: '#F59E0B',
            title: 'Collaborate with teams',
            description: 'Real-time channels, shared workspaces and project threads keep your cohort connected'
        },
        {
            icon: 'mdi:robot',
            iconBg: '#E0F2F1',
            iconColor: '#14B8A6',
            title: 'AI & tutor support',
            description: 'Instant answers from AI and seamless escalation to certified human tutors- always available'
        }
    ]

    return (
        <section className="bg-[#FFFFFF] py-16 px-git init6 md:px-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className={`p-8 min-h-[3    00px] shadow-md ${index !== features.length - 1 ? 'border-r border-gray-200' : ''}`}
                    >
                        {/* Icon + Title */}
                        <div className="flex items-center gap-3 mb-4">
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center"
                                style={{ backgroundColor: feature.iconBg }}
                            >
                                <Icon icon={feature.icon} style={{ color: feature.iconColor }} className="text-2xl" />
                            </div>
                            <h3 className="text-base font-bold text-[#171B22]">
                                {feature.title}
                            </h3>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-900 leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Features