import { Award, Zap, Trees, Smile } from 'lucide-react'
import { motion } from 'framer-motion'
import CountUp from '../../components/CountUp'

export default function ProjectsStats() {
  const stats = [
    {
      value: 4.8,
      suffix: ' MW+',
      label: 'Installed Capacity',
      description: 'Clean energy generation capability',
      icon: Zap,
      color: 'text-[#FCC200]',
    },
    {
      value: 1550,
      suffix: '+',
      label: 'Completed Systems',
      description: 'Residential & commercial installs',
      icon: Award,
      color: 'text-[#1B74BB]',
    },
    {
      value: 6240,
      suffix: ' Tons',
      label: 'CO2 Offset Annually',
      description: 'Equivalent to 103k trees planted',
      icon: Trees,
      color: 'text-emerald-600',
    },
    {
      value: 1200,
      suffix: '+',
      label: 'Happy Families',
      description: 'Secured lower electricity bills',
      icon: Smile,
      color: 'text-[#2AA9E4]',
    },
  ]

  return (
    <section className="py-12 md:py-16 relative bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-center">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center hover:shadow-md hover:border-[#1B74BB]/30 transition-all duration-300 shadow-xs"
              >
                {/* Icon */}
                <div className={`mb-3 ${stat.color} hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7 stroke-2" />
                </div>

                {/* Value */}
                <div className="flex items-baseline justify-center mb-1">
                  <CountUp
                    from={0}
                    to={stat.value}
                    separator=","
                    duration={1.8}
                    className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight"
                  />
                  <span className="text-xs sm:text-sm font-black text-slate-800 ml-0.5">
                    {stat.suffix}
                  </span>
                </div>

                {/* Label */}
                <h4 className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#1B74BB] mb-1">
                  {stat.label}
                </h4>

                {/* Description */}
                <p className="text-[10px] sm:text-[11px] text-slate-500 font-semibold max-w-[140px] sm:max-w-[200px] leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
