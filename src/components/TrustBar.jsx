import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function Counter({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function TrustBar() {
  return (
    <section className="relative py-16 bg-[#1A1A1A] overflow-hidden">
      {/* Top/bottom gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="font-['Cinzel_Decorative'] text-3xl md:text-4xl font-black text-[#C9A84C] mb-2 tabular-nums">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="h-px w-10 bg-[#C9A84C]/40 mx-auto mb-2 group-hover:w-16 transition-all duration-500" />
              <div className="font-['Raleway'] text-xs tracking-widest uppercase text-[#A89E8E]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
