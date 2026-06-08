import {
  Shield,
  Mail,
  MessageCircle,
  Globe,
  Phone,
  ArrowUp,
} from "lucide-react";
import { useLang } from "../context/LanguageContext";
import { useEffect, useState } from "react";

const navSections = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
  { key: "howItWorks", href: "#how-it-works" },
  { key: "audience", href: "#audience" },
  { key: "goals", href: "#goals" },
  { key: "team", href: "#team" },
  { key: "contact", href: "#contact" },
];

export default function Footer() {
  const { t, lang, toggleLang } = useLang();
  const f = t.footer;
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappMsg = encodeURIComponent(
    "Hello ACL Logistique! I would like to get a quote.",
  );

  return (
    <>
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-24 left-6 z-40 w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
          showTop
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        title="Back to top"
      >
        <ArrowUp size={18} />
      </button>

      <footer className="bg-gray-950 text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/logo1.jpeg"
                  alt="ACL"
                  className="h-12 w-12 object-cover rounded-xl"
                />
                <div>
                  <div className="text-white font-black text-lg">
                    ACL Logistique
                  </div>
                  <div className="text-green-500 text-xs font-semibold">
                    Votre Partenaire de Confiance
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-5">
                {f.tagline}
              </p>

              {/* Registration info */}
              <div className="bg-gray-900 rounded-xl p-4 space-y-2 mb-4 border border-gray-800">
                <div className="flex items-center gap-2 text-xs">
                  <Shield size={13} className="text-green-500 flex-shrink-0" />
                  <span className="text-gray-400">Company Reg. No.:</span>
                  <span className="text-white font-mono font-semibold">
                    [ 2026/069585/07 ]
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Shield size={13} className="text-green-500 flex-shrink-0" />
                  <span className="text-gray-400">
                    Tax Compliant · Est. 2026
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={`https://wa.me/27785784261?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-green-600/20 hover:bg-green-600 rounded-lg flex items-center justify-center text-green-400 hover:text-white transition-all"
                >
                  <MessageCircle size={16} />
                </a>
                <a
                  href="mailto:info@acllogistique.com"
                  className="w-9 h-9 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                  <Mail size={16} />
                </a>
                <a
                  href="tel:+27785784261"
                  className="w-9 h-9 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all"
                >
                  <Phone size={16} />
                </a>
                <button
                  onClick={toggleLang}
                  className="w-9 h-9 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all"
                  title={f.french}
                >
                  <Globe size={16} />
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-sm mb-5">{f.links}</h4>
              <ul className="space-y-2.5">
                {navSections.map(({ key, href }) => (
                  <li key={key}>
                    <a
                      href={href}
                      className="text-sm text-gray-400 hover:text-green-400 transition-colors"
                    >
                      {t.nav[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal + Info */}
            <div>
              <h4 className="text-white font-bold text-sm mb-5">{f.legal}</h4>
              <ul className="space-y-2.5 text-sm mb-6">
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    {f.privacy}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    {f.terms}
                  </a>
                </li>
                <li>
                  <button
                    onClick={toggleLang}
                    className="hover:text-green-400 transition-colors"
                  >
                    {f.french}
                  </button>
                </li>
              </ul>

              <h4 className="text-white font-bold text-xs uppercase tracking-wide mb-3">
                Operations
              </h4>
              <div className="space-y-2 text-xs text-gray-500">
                <div>🇿🇦 Johannesburg, South Africa</div>
                <div>🇨🇳 China Sourcing Network</div>
                <div>🇨🇩 DRC — Multiple Cities</div>
              </div>

              <div className="mt-5 text-xs">
                <a
                  href="tel:+27785784261"
                  className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
                >
                  <Phone size={12} />
                  +27 78 578 4261
                </a>
                <a
                  href="mailto:info@acllogistique.com"
                  className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-colors mt-1.5"
                >
                  <Mail size={12} />
                  info@acllogistique.com
                </a>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-600">
            <span>{f.copyright}</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-green-700">
                <Shield size={11} /> SARS Registered
              </span>
              <span>·</span>
              <a
                href="mailto:info@acllogistique.com"
                className="hover:text-green-500 transition-colors"
              >
                info@acllogistique.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
