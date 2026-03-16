import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, Users, Wrench, Settings, MessageCircle } from 'lucide-react'

const menuItems = [
  { label: 'Inicio', url: '#inicio', Icon: Home },
  { label: 'Nosotros', url: '#nosotros', Icon: Users },
  { label: 'Servicios', url: '#servicios', Icon: Wrench },
  { label: 'Proceso', url: '#proceso', Icon: Settings },
  { label: 'Contacto', url: '#contacto', Icon: MessageCircle },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // IntersectionObserver for active section detection
  useEffect(() => {
    const sectionIds = menuItems.map((item) => item.url.replace('#', ''))
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id)
            }
          })
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="crk-navbar"
      data-scrolled={hasScrolled}
    >
      <div className="crk-navbar__container">
        {/* Logo */}
        <a href="#inicio" className="crk-navbar__logo">
          <img
            src={`${import.meta.env.BASE_URL}images/logo.jpg`}
            alt="Construcciones Romel Ampelio Aranda Pastor E.I.R.L."
            className="crk-navbar__logo-img"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="crk-navbar__nav">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.url}
              className={`crk-navbar__link ${activeSection === item.url.replace('#', '') ? 'crk-navbar__link--active' : ''}`}
            >
              <item.Icon size={15} className="crk-navbar__link-icon" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <a href="#contacto" className="crk-navbar__cta">
          <span>Cotizar</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="crk-navbar__mobile-btn"
          aria-label="Menú"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="crk-navbar__mobile"
          >
            <div className="crk-navbar__mobile-inner">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  onClick={() => setMobileOpen(false)}
                  className={`crk-navbar__mobile-link ${activeSection === item.url.replace('#', '') ? 'crk-navbar__mobile-link--active' : ''}`}
                >
                  <item.Icon size={18} />
                  <span>{item.label}</span>
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="crk-navbar__mobile-cta"
              >
                Cotizar Ahora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
