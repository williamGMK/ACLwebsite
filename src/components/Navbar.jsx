import { useState, useEffect, useRef } from 'react';
import { Menu, X, Globe, ChevronDown, Sun, Moon, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

function DropdownMenu({ items, onClose }) {
  return (
    <div className="absolute top-full left-0 mt-2 w-52 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-1.5 z-50">
      {items.map(({ label, href, to }) =>
        to ? (
          <Link key={to} to={to} onClick={onClose}
            className="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-900/30 hover:text-green-700 dark:hover:text-green-400 font-medium transition-colors">
            {label}
          </Link>
        ) : (
          <a key={href} href={href} onClick={onClose}
            className="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-900/30 hover:text-green-700 dark:hover:text-green-400 font-medium transition-colors">
            {label}
          </a>
        )
      )}
    </div>
  );
}

export default function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const { dark, toggle: toggleDark } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled && !dark;

  const menus = {
    about: [
      { label: t.nav.about, href: '/#about' },
      { label: t.nav.team, href: '/#team' },
      { label: t.nav.goals, href: '/#goals' },
    ],
    services: [
      { label: t.nav.services, href: '/#services' },
      { label: t.nav.howItWorks, href: '/#how-it-works' },
      { label: t.nav.audience, href: '/#audience' },
    ],
    resources: [
      { label: t.nav.companyProfile, to: '/company-profile' },
      { label: t.nav.quotations, to: '/quotations' },
    ],
  };

  const toggle = (key) => setActiveDropdown(activeDropdown === key ? null : key);
  const close = () => setActiveDropdown(null);

  const baseLinkClass = transparent
    ? 'text-gray-200 hover:text-white hover:bg-white/10'
    : 'text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20';

  const linkClass = (active) =>
    `flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
      active ? 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20' : baseLinkClass
    }`;

  const navBg = transparent
    ? 'bg-transparent'
    : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md dark:shadow-gray-900/50';

  return (
    <header ref={navRef} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <img src="/logo1.jpeg" alt="ACL Logistique"
              className="h-11 w-11 object-cover rounded-lg" />
            <span className={`font-black text-base tracking-tight hidden sm:block ${transparent ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              ACL <span className="text-green-500">Logistique</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            <Link to="/" className={linkClass(location.pathname === '/')}>
              {t.nav.home}
            </Link>
            {[
              { key: 'about', label: t.nav.about },
              { key: 'services', label: t.nav.services },
              { key: 'resources', label: t.nav.resources },
            ].map(({ key, label }) => (
              <div key={key} className="relative">
                <button onClick={() => toggle(key)} className={linkClass(activeDropdown === key)}>
                  {label}
                  <ChevronDown size={13} className={`transition-transform duration-200 ${activeDropdown === key ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === key && <DropdownMenu items={menus[key]} onClose={close} />}
              </div>
            ))}
            <a href="/#contact" className={linkClass(false)}>{t.nav.contact}</a>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-1.5">
            {/* Phone */}
            <a href="tel:+27785784261"
              className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                transparent ? 'text-green-300 hover:bg-white/10' : 'text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20'
              }`}>
              <Phone size={14} />
              <span className="hidden xl:block">+27 78 578 4261</span>
            </a>

            {/* Dark mode */}
            <button onClick={toggleDark}
              className={`p-2 rounded-lg transition-all ${
                transparent ? 'text-gray-200 hover:bg-white/10' : 'text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Language */}
            <button onClick={toggleLang}
              className={`hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-sm font-bold border transition-all ${
                transparent
                  ? 'border-white/30 text-white hover:bg-white/10'
                  : 'border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20'
              }`}>
              <Globe size={13} />
              {lang === 'en' ? 'FR' : 'EN'}
            </button>

            {/* CTA */}
            <a href="/#contact"
              className="hidden lg:inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-lg transition-colors">
              {t.nav.cta}
            </a>

            {/* Mobile hamburger */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg ${transparent ? 'text-white hover:bg-white/10' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700 px-4 py-3 space-y-0.5 shadow-lg">
          <Link to="/" className="block px-4 py-3 text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg">{t.nav.home}</Link>

          {[
            { label: t.nav.about, items: menus.about },
            { label: t.nav.services, items: menus.services },
            { label: t.nav.resources, items: menus.resources },
          ].map(({ label, items }) => (
            <div key={label}>
              <div className="px-4 pt-3 pb-1 text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</div>
              {items.map(({ label: l, href, to }) =>
                to ? (
                  <Link key={to} to={to} onClick={() => setMobileOpen(false)}
                    className="block pl-7 pr-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg">{l}</Link>
                ) : (
                  <a key={href} href={href} onClick={() => setMobileOpen(false)}
                    className="block pl-7 pr-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg">{l}</a>
                )
              )}
            </div>
          ))}

          <a href="/#contact" onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg">{t.nav.contact}</a>
          <a href="tel:+27785784261" className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg">
            <Phone size={15} /> +27 78 578 4261
          </a>

          <div className="flex gap-2 pt-2 border-t border-gray-100 dark:border-gray-700 mt-2">
            <button onClick={toggleDark} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
              {dark ? <Sun size={14} /> : <Moon size={14} />} {dark ? 'Light' : 'Dark'}
            </button>
            <button onClick={toggleLang} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400">
              <Globe size={14} />{lang === 'en' ? 'Français' : 'English'}
            </button>
            <a href="/#contact" onClick={() => setMobileOpen(false)} className="flex-1 text-center py-2 bg-green-600 text-white font-bold rounded-lg text-sm">{t.nav.cta}</a>
          </div>
        </div>
      </div>
    </header>
  );
}
