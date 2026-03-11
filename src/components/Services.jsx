import { motion } from 'framer-motion'
import {
  MdPrint, MdBrush, MdCreditCard, MdViewQuilt, MdBusinessCenter, MdLabel
} from 'react-icons/md'
import { siteConfig } from '../siteConfig'

const iconMap = { MdPrint, MdBrush, MdCreditCard, MdViewQuilt, MdBusinessCenter, MdLabel }

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 bg-[#0A0A0A] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background texture image with heavy overlay */}
      <div
        className="absolute inset-0 opacity-5 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=1920&q=80')` }}
      />

      {/* Decorative corner elements */}
      <div className="absolute top-12 left-12 w-16 h-16 border-t border-l border-[#C9A84C]/20 hidden lg:block" />
      <div className="absolute top-12 right-12 w-16 h-16 border-t border-r border-[#C9A84C]/20 hidden lg:block" />
      <div className="absolute bottom-12 left-12 w-16 h-16 border-b border-l border-[#C9A84C]/20 hidden lg:block" />
      <div className="absolute bottom-12 right-12 w-16 h-16 border-b border-r border-[#C9A84C]/20 hidden lg:block" />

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
            <span className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-[0.5em] uppercase">Lo que hacemos</span>
            <span className="h-px w-12 bg-[#C9A84C]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-['Cinzel_Decorative'] text-3xl md:text-5xl font-black text-white mb-4"
          >
            Nuestros Servicios
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-['Raleway'] text-[#A89E8E] max-w-xl mx-auto"
          >
            Soluciones completas de impresión y diseño para hacer crecer tu marca en Panamá.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-[#1A1A1A] border border-[#C9A84C]/10 hover:border-[#C9A84C]/40 p-8 transition-all duration-500 hover:shadow-xl hover:shadow-[#C9A84C]/10 hover:-translate-y-1"
              >
                {/* Gold corner accent */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C9A84C]/40 group-hover:border-[#C9A84C] transition-colors duration-500" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A84C]/40 group-hover:border-[#C9A84C] transition-colors duration-500" />

                {/* Icon */}
                <div className="w-14 h-14 bg-[#C9A84C]/10 group-hover:bg-[#C9A84C]/20 border border-[#C9A84C]/20 group-hover:border-[#C9A84C]/60 flex items-center justify-center mb-6 transition-all duration-500">
                  <Icon className="text-[#C9A84C] text-2xl" />
                </div>

                <h3 className="font-['Cinzel'] text-white font-semibold text-base tracking-wider mb-3 group-hover:text-[#C9A84C] transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="font-['Raleway'] text-[#A89E8E] text-sm leading-relaxed">
                  {s.description}
                </p>

                {/* Hover arrow */}
                <div className="mt-6 flex items-center gap-2 text-[#C9A84C]/0 group-hover:text-[#C9A84C] transition-all duration-500">
                  <span className="font-['Cinzel'] text-xs tracking-widest uppercase">Cotizar</span>
                  <span className="text-xs">→</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <a
            href={siteConfig.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A0A0A] font-['Cinzel'] text-xs font-bold tracking-widest uppercase px-10 py-4 transition-all duration-300"
          >
            Solicitar cotización personalizada
          </a>
        </motion.div>
      </div>
    </section>
  )
}
