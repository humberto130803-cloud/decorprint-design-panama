import { motion } from 'framer-motion'
import { MdLocationOn, MdPhone, MdAccessTime } from 'react-icons/md'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="relative py-24 bg-[#1A1A1A]">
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
            <span className="font-['Cinzel'] text-[#C9A84C] text-xs tracking-[0.5em] uppercase">Encuéntranos</span>
            <span className="h-px w-12 bg-[#C9A84C]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-['Cinzel_Decorative'] text-3xl md:text-5xl font-black text-white"
          >
            Ubicación
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative border border-[#C9A84C]/20 overflow-hidden">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C9A84C] z-10" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A84C] z-10" />
              <iframe
                title="Ubicación Decorprint Design Panama"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d-79.4837!3d9.0082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8de08be5c8b%3A0x0!2sAv.+Jos%C3%A9+Agust%C3%ADn+Arango+y+V%C3%ADa+Juan+D%C3%ADaz%2C+Panam%C3%A1!5e0!3m2!1ses!2spa!4v1"
                width="100%"
                height="400"
                style={{ border: 0, filter: 'grayscale(80%) invert(10%) contrast(110%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="bg-[#0A0A0A] border border-[#C9A84C]/15 p-6 flex gap-4">
              <div className="w-10 h-10 bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center flex-shrink-0">
                <MdLocationOn className="text-[#C9A84C] text-xl" />
              </div>
              <div>
                <div className="font-['Cinzel'] text-white text-sm tracking-wider mb-2">Dirección</div>
                <p className="font-['Raleway'] text-[#A89E8E] text-sm leading-relaxed">{siteConfig.address}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-[#0A0A0A] border border-[#C9A84C]/15 p-6 flex gap-4">
              <div className="w-10 h-10 bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center flex-shrink-0">
                <MdPhone className="text-[#C9A84C] text-xl" />
              </div>
              <div>
                <div className="font-['Cinzel'] text-white text-sm tracking-wider mb-2">Teléfono / WhatsApp</div>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Raleway'] text-[#C9A84C] hover:text-[#D4AF6A] text-sm transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Schedule */}
            <div className="bg-[#0A0A0A] border border-[#C9A84C]/15 p-6 flex gap-4">
              <div className="w-10 h-10 bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center flex-shrink-0 mt-1">
                <MdAccessTime className="text-[#C9A84C] text-xl" />
              </div>
              <div className="flex-1">
                <div className="font-['Cinzel'] text-white text-sm tracking-wider mb-4">Horario de atención</div>
                <div className="space-y-2">
                  {siteConfig.schedule.map((s, i) => (
                    <div key={i} className="flex justify-between items-center">
                      <span className="font-['Raleway'] text-[#A89E8E] text-xs">{s.day}</span>
                      <span className={`font-['Cinzel'] text-xs tracking-wider ${
                        s.hours === 'Cerrado' ? 'text-red-400/70' :
                        s.hours === 'Por confirmar' ? 'text-[#C9A84C]/60' :
                        'text-[#C9A84C]'
                      }`}>{s.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsappMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-['Cinzel'] text-xs font-bold tracking-widest uppercase px-6 py-4 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Escríbenos por WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
