import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import veroLogo from '@/assets/logo/verologo-cropped.png'
import { Button } from '@/components/ui/button'

interface LandingPageProps {
  onNavigateLogin: () => void
}

const navItems = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Alur Kerja', href: '#alur-kerja' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
]

export function LandingPage({ onNavigateLogin }: LandingPageProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen w-full bg-[#17433F] text-white font-sans">
      {/* Transparent-to-Colored Fixed Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#17433F]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.2)] border-b border-[#EFEABB]/15 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-6">
          {/* Brand Lockup */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center rounded-xl bg-white/95 px-2 py-1 shadow-sm transition-transform group-hover:scale-105">
              <img
                src={veroLogo}
                alt="Vero Logo"
                className="h-8 w-auto object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-white">
                Vero
              </span>
              <span className="block text-[11px] font-medium text-[#EFEABB]/85">
                Quality Assurance Monitoring
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-2 py-1.5"
            aria-label="Navigasi utama"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-sm font-medium text-white/85 hover:text-[#17433F] hover:bg-[#EFEABB] transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              onClick={onNavigateLogin}
              className="rounded-full bg-[#4B1426] hover:bg-[#3A0F1D] text-[#EFEABB] border border-[#EFEABB]/20 px-6 h-10 text-sm font-semibold shadow-sm cursor-pointer gap-2"
            >
              Masuk
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-white hover:bg-white/10 transition cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 mx-6 rounded-2xl bg-[#17433F]/95 backdrop-blur-md border border-[#EFEABB]/15 p-4 shadow-xl space-y-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10 transition"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-white/10">
              <Button
                onClick={onNavigateLogin}
                className="w-full rounded-xl bg-[#4B1426] hover:bg-[#3A0F1D] text-[#EFEABB] font-semibold cursor-pointer"
              >
                Masuk
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Section 1: Full-Viewport Hero */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center pt-24 pb-16">
        {/* Atmospheric Gradient Background */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#558467] via-[#17433F] to-[#0E2926]"
          aria-hidden="true"
        />

        {/* Architectural Geometric Accent */}
        <svg
          className="pointer-events-none absolute right-0 bottom-0 h-full w-full md:w-3/4 opacity-90"
          viewBox="0 0 700 470"
          fill="none"
          preserveAspectRatio="xMaxYMax slice"
          aria-hidden="true"
        >
          <polygon points="340,470 520,115 700,260 700,470" fill="#0F2C29" />
          <polygon points="390,470 520,145 520,470" fill="#17433F" />
          <polygon points="520,145 685,275 685,470 520,470" fill="#123532" />
          <line
            x1="520"
            y1="145"
            x2="355"
            y2="470"
            stroke="#EFEABB"
            strokeOpacity="0.28"
            strokeWidth="2"
          />
          <line
            x1="520"
            y1="205"
            x2="392"
            y2="470"
            stroke="#EFEABB"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <line
            x1="520"
            y1="265"
            x2="430"
            y2="470"
            stroke="#EFEABB"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <line
            x1="520"
            y1="145"
            x2="685"
            y2="275"
            stroke="#EFEABB"
            strokeOpacity="0.28"
            strokeWidth="2"
          />
          <line
            x1="520"
            y1="205"
            x2="685"
            y2="335"
            stroke="#EFEABB"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <line
            x1="520"
            y1="265"
            x2="685"
            y2="395"
            stroke="#EFEABB"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <polygon
            points="520,115 532,124 360,470 340,470"
            fill="#4B1426"
            fillOpacity="0.88"
          />
        </svg>

        {/* Hero Copy */}
        <div className="relative z-10 w-full px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Quality Assurance
              <br />
              for Modern Teams
            </h1>
            <p className="mt-5 text-sm sm:text-base text-[#EFEABB]/90 leading-relaxed max-w-lg">
              Monitoring pengujian, pelacakan temuan, dan kontrol standar
              kualitas produk secara menyeluruh dalam satu platform terpadu.
            </p>
            <div className="mt-8">
              <Button
                onClick={onNavigateLogin}
                className="rounded-full bg-[#EFEABB] hover:bg-white text-[#17433F] font-semibold px-7 h-11 text-sm shadow-sm cursor-pointer gap-2"
              >
                Mulai Sekarang
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
