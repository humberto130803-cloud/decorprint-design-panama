import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C9A84C]/20 shadow-lg shadow-black/40' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C9A84C]/50 group-hover:border-[#C9A84C] transition-colors">
            <img src="/maps_photo_1.jpg" alt="Decorprint" className="w-full h-full object-cover" />
          </div>
          <div className="leading-none">
            <div className="text-[#C9A84C] font-['Cinzel'] text-sm font-semibold tracking-widest uppercase">Decorprint</div>
            <div className="text-[#A89E8E] font-['Raleway'] text-[10px] tracking-[0.3em] uppercase">Design Panama</div>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-['Raleway'] text-sm font-medium tracking-widest uppercase text-[#A89E8E] hover:text-[#C9A84C] transition-colors duration-300 relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={siteConfig.whatsappMessage}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#C9A84C] hover:bg-[#D4AF6A] text-[#0A0A0A] font-['Cinzel'] text-xs font-bold tracking-widest uppercase px-5 py-2.5 transition-all duration-300 hover:shadow-lg hover:shadow-[#C9A84C]/30"
        >
          Cotizar
        </a>

        {/* Mobile burger */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-[#C9A84C] p-2" aria-label="Menú">
          <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all ${open ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-current transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0A0A0A] border-t border-[#C9A84C]/20 overflow-hidden"
          >
            <ul className="px-6 py-4 space-y-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block font-['Cinzel'] text-sm tracking-widest uppercase text-[#A89E8E] hover:text-[#C9A84C] transition-colors py-2 border-b border-[#1A1A1A]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.whatsappMessage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-[#C9A84C] text-[#0A0A0A] font-['Cinzel'] text-xs font-bold tracking-widest uppercase px-5 py-3 mt-2"
                >
                  Solicitar Cotización
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
