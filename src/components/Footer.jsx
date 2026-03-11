import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0A0A] border-t border-[#C9A84C]/20">
      {/* Top gold line */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4">
              <div className="font-['Cinzel_Decorative'] text-[#C9A84C] text-xl font-black tracking-wider">Decorprint</div>
              <div className="font-['Cinzel'] text-[#A89E8E] text-xs tracking-[0.4em] uppercase mt-1">Design Panama</div>
            </div>
            <div className="h-px w-10 bg-[#C9A84C]/40 mb-4" />
            <p className="font-['Raleway'] text-[#A89E8E] text-sm leading-relaxed">
              Imprenta y diseño gráfico con calidad premium y entrega rápida en Ciudad de Panamá.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="font-['Cinzel'] text-white text-sm tracking-widest uppercase mb-6">Navegación</div>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-['Raleway'] text-[#A89E8E] hover:text-[#C9A84C] text-sm transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-3 h-px bg-[#C9A84C]/30 group-hover:w-5 group-hover:bg-[#C9A84C] transition-all duration-300" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="font-['Cinzel'] text-white text-sm tracking-widest uppercase mb-6">Contacto</div>
            <div className="space-y-4 text-sm">
              <div>
                <div className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-widest uppercase mb-1">Teléfono</div>
                <a href={siteConfig.whatsapp} className="font-['Raleway'] text-[#A89E8E] hover:text-[#C9A84C] transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div>
                <div className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-widest uppercase mb-1">Dirección</div>
                <p className="font-['Raleway'] text-[#A89E8E] leading-relaxed text-xs">
                  {siteConfig.address}
                </p>
              </div>
              <div>
                <div className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-widest uppercase mb-1">Horario</div>
                <p className="font-['Raleway'] text-[#A89E8E] text-xs">Lun – Vie: 8:00 a.m. – 5:00 p.m.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C9A84C]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="font-['Raleway'] text-[#A89E8E]">
            © {new Date().getFullYear()} Decorprint Design Panama. Todos los derechos reservados.
          </p>
          <p className="font-['Raleway'] text-[#A89E8E]/60">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C]/70 hover:text-[#C9A84C] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
