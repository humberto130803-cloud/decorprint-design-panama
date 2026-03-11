import { motion } from 'framer-motion'

const items = [
  {
    src: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
    label: 'Diseño Gráfico',
  },
  {
    src: 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?w=600&q=80',
    label: 'Impresión Digital',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    label: 'Banners y Lonas',
  },
  {
    src: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80',
    label: 'Tarjetas de Presentación',
  },
  {
    src: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&q=80',
    label: 'Branding Corporativo',
  },
  {
    src: 'https://images.unsplash.com/photo-1637858868799-7f26a0640eb6?w=600&q=80',
    label: 'Stickers y Etiquetas',
  },
]

export default function Gallery() {
  return (
    <section
      className="relative py-24 bg-[#0A0A0A] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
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
            <span className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-[0.5em] uppercase">Nuestro trabajo</span>
            <span className="h-px w-12 bg-[#C9A84C]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-['Cinzel_Decorative'] text-3xl md:text-5xl font-black text-white"
          >
            Galería
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative group overflow-hidden aspect-square"
            >
              <img
                src={item.src}
                alt={item.label}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#0A0A0A]/60 group-hover:bg-[#C9A84C]/20 transition-all duration-500" />
              <div className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-[#0A0A0A]/80 px-4 py-2 border-l-2 border-[#C9A84C]">
                  <span className="font-['Cinzel'] text-white text-sm tracking-widest uppercase">{item.label}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
