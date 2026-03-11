import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="border border-[#C9A84C]/15 hover:border-[#C9A84C]/30 transition-colors duration-300"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
        aria-expanded={open}
      >
        <span className="font-['Cinzel'] text-sm text-[#F0EDE8] tracking-wider group-hover:text-[#C9A84C] transition-colors pr-4">
          {q}
        </span>
        <span className={`text-[#C9A84C] text-xl transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-0 border-t border-[#C9A84C]/10">
              <p className="font-['Raleway'] text-[#A89E8E] text-sm leading-relaxed pt-4">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="relative py-24 bg-[#0A0A0A]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <span className="h-px w-12 bg-[#C9A84C]" />
            <span className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-[0.5em] uppercase">Preguntas frecuentes</span>
            <span className="h-px w-12 bg-[#C9A84C]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-['Cinzel_Decorative'] text-3xl md:text-5xl font-black text-white"
          >
            FAQ
          </motion.h2>
        </div>

        {/* FAQ items */}
        <div className="space-y-2">
          {siteConfig.faq.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} index={i} />
          ))}
        </div>

        {/* More questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12 p-8 border border-[#C9A84C]/15"
        >
          <p className="font-['Raleway'] text-[#A89E8E] mb-4 text-sm">¿Tienes otra pregunta?</p>
          <a
            href={siteConfig.whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#C9A84C] hover:text-[#D4AF6A] font-['Cinzel'] text-sm tracking-widest uppercase transition-colors"
          >
            Escríbenos por WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
