import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function Stars({ count }) {
  return (
    <div className="flex gap-1 justify-center mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-[#C9A84C] text-lg">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="testimonios"
      className="relative py-24 bg-[#1A1A1A] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=1920&q=80')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A] via-[#1A1A1A]/95 to-[#1A1A1A]" />

      {/* Gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="h-px w-12 bg-[#C9A84C]" />
            <span className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-[0.5em] uppercase">Testimonios</span>
            <span className="h-px w-12 bg-[#C9A84C]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-['Cinzel_Decorative'] text-3xl md:text-5xl font-black text-white"
          >
            Lo que dicen
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-['Raleway'] text-[#A89E8E] mt-3 text-sm"
          >
            Clientes que confían en nuestra calidad
          </motion.p>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative bg-[#0A0A0A] border border-[#C9A84C]/15 hover:border-[#C9A84C]/40 p-8 transition-all duration-500 hover:shadow-xl hover:shadow-[#C9A84C]/10 group text-center"
            >
              {/* Decorative quote mark */}
              <div className="absolute top-4 left-6 font-['Cinzel_Decorative'] text-6xl text-[#C9A84C]/15 leading-none select-none group-hover:text-[#C9A84C]/25 transition-colors">
                "
              </div>

              <Stars count={r.rating} />

              <p className="font-['Raleway'] text-[#F0EDE8]/80 text-sm leading-relaxed italic mb-6 relative z-10">
                "{r.text}"
              </p>

              <div className="h-px w-12 bg-[#C9A84C]/40 mx-auto mb-4" />

              <div>
                <div className="font-['Cinzel'] text-[#C9A84C] text-sm tracking-wider">{r.name}</div>
                <div className="font-['Raleway'] text-[#A89E8E] text-xs mt-1">{r.role}</div>
              </div>

              {/* Corner accent */}
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A84C]/20 group-hover:border-[#C9A84C]/60 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Google rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <div className="flex items-center gap-4 bg-[#0A0A0A] border border-[#C9A84C]/20 px-8 py-4">
            <div className="text-center">
              <div className="font-['Cinzel_Decorative'] text-3xl font-black text-[#C9A84C]">5.0</div>
              <div className="flex gap-0.5 justify-center mt-1">
                {[1,2,3,4,5].map(n => <span key={n} className="text-[#C9A84C] text-sm">★</span>)}
              </div>
            </div>
            <div className="w-px h-12 bg-[#C9A84C]/20" />
            <div>
              <div className="font-['Cinzel'] text-white text-sm tracking-wider">Google Reviews</div>
              <div className="font-['Raleway'] text-[#A89E8E] text-xs mt-1">Calificación verificada</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
