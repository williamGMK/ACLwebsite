import { ArrowRight, ChevronDown, MapPin, Shield, Truck } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import homeBg from '../assets/home.jpeg';

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${homeBg})` }}
      />
      {/* Dark overlay — gives text contrast over the photo */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/65 to-green-950/70" />

      {/* Subtle grid pattern on top */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-green-900/40 border border-green-700/50 text-green-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Shield size={12} />
              {h.badge}
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              {h.headline1}{' '}
              <span className="text-green-400">{h.headline2}</span>
              <br />
              {h.headline3}
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              {h.sub}
            </p>

            <div className="flex items-center gap-2 mb-8 flex-wrap">
              {['South Africa', 'China', 'DRC'].map((loc, i) => (
                <div key={loc} className="flex items-center gap-1.5">
                  <div className="flex items-center gap-1 bg-white/10 border border-white/20 text-white text-sm font-medium px-3 py-1.5 rounded-full">
                    <MapPin size={12} className="text-green-400" />
                    {loc}
                  </div>
                  {i < 2 && <ArrowRight size={14} className="text-green-400" />}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-green-900/40 hover:-translate-y-0.5"
              >
                {h.cta1}
                <ArrowRight size={18} />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold rounded-xl transition-all backdrop-blur-sm"
              >
                {h.cta2}
              </a>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: h.stat1, label: h.stat1Label, icon: '📦' },
              { value: h.stat2, label: h.stat2Label, icon: '🌍' },
              { value: h.stat3, label: h.stat3Label, icon: '📅' },
              { value: h.stat4, label: h.stat4Label, icon: '🤝' },
            ].map((s, i) => (
              <div key={i} className="bg-black/30 border border-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-black/40 transition-colors">
                <div className="text-3xl mb-2">{s.icon}</div>
                <div className="text-4xl font-black text-white mb-1">{s.value}</div>
                <div className="text-gray-400 text-sm font-medium">{s.label}</div>
              </div>
            ))}
            <div className="col-span-2 bg-green-600/20 border border-green-500/30 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Truck size={20} className="text-white" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">End-to-End Service</div>
                <div className="text-green-300 text-xs">Sourcing · Payment · Customs · Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-400 animate-bounce">
        <ChevronDown size={20} />
      </div>
    </section>
  );
}
