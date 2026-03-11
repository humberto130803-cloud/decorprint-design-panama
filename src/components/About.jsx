import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const values = [
  { icon: '⚡', title: 'Rapidez', desc: 'Entregamos a tiempo sin sacrificar calidad.' },
  { icon: '✦', title: 'Calidad', desc: 'Materiales premium y tecnología de punta.' },
  { icon: '◈', title: 'Precisión', desc: 'Cada detalle importa en cada impresión.' },
  { icon: '◉', title: 'Confianza', desc: 'Relaciones duraderas con cada cliente.' },
]

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative py-24 bg-[#1A1A1A] overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&q=80')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/90 to-[#1A1A1A]/70" />

      {/* Gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden">
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#C9A84C]/60 z-10" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#C9A84C]/60 z-10" />

              <img
                src="/maps_photo_1.jpg"
                alt="Decorprint Design Panama — nuestro taller"
                className="w-full h-80 md:h-[480px] object-cover grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />

              {/* Badge */}
              <div className="absolute bottom-6 left-6 bg-[#0A0A0A]/90 border border-[#C9A84C]/40 px-6 py-4 backdrop-blur-sm">
                <div className="font-['Cinzel_Decorative'] text-[#C9A84C] text-2xl font-black">5★</div>
                <div className="font-['Raleway'] text-[#F0EDE8] text-xs tracking-wider mt-1">Calificación Google</div>
              </div>
            </div>
          </motion.div>

          {/* Right — text side */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="h-px w-12 bg-[#C9A84C]" />
                <span className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-[0.5em] uppercase">Quiénes somos</span>
              </div>
              <h2 className="font-['Cinzel_Decorative'] text-3xl md:text-4xl font-black text-white leading-tight mb-6">
                Tu socio en<br />
                <span className="text-[#C9A84C]">impresión y diseño</span>
              </h2>
              <p className="font-['Raleway'] text-[#A89E8E] leading-relaxed mb-4">
                Somos <span className="text-[#F0EDE8] font-medium">Decorprint Design Panama</span>, una imprenta de
                servicio completo ubicada en Juan Díaz, Ciudad de Panamá. Nos especializamos en brindar
                soluciones visuales de alta calidad para empresas, emprendedores y marcas que buscan
                destacar en el mercado.
              </p>
              <p className="font-['Raleway'] text-[#A89E8E] leading-relaxed">
                Desde tarjetas de presentación hasta vallas publicitarias de gran formato, combinamos
                tecnología de impresión de última generación con un equipo apasionado por el diseño
                para entregar resultados que impresionan.
              </p>
            </motion.div>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-[#0A0A0A]/60 border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 p-5 transition-all duration-300 group"
                >
                  <div className="text-[#C9A84C] text-xl mb-2">{v.icon}</div>
                  <div className="font-['Cinzel'] text-white text-sm font-semibold tracking-wider mb-1 group-hover:text-[#C9A84C] transition-colors">{v.title}</div>
                  <div className="font-['Raleway'] text-[#A89E8E] text-xs leading-relaxed">{v.desc}</div>
                </motion.div>
              ))}
            </div>

            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              href={siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#C9A84C] hover:bg-[#D4AF6A] text-[#0A0A0A] font-['Cinzel'] text-xs font-bold tracking-widest uppercase px-8 py-4 transition-all duration-300 hover:shadow-lg hover:shadow-[#C9A84C]/30"
            >
              Hablemos de tu proyecto
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  )
}
