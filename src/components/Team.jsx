import { Mail, MessageCircle, ExternalLink } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const members = [
  {
    name: "Kethia Nkulu",
    initials: "KN",
    gradient: "from-blue-500 to-blue-700",
    email: "kethia@acllogistique.com",
    whatsapp: "+243 819 131 484",
    whatsappLink: "https://wa.me/27819131484",
  },
  {
    name: "Cecile Lunda",
    initials: "CL",
    gradient: "from-rose-500 to-rose-700",
    email: "cecile@acllogistique.com",
    whatsapp: "+27 785 784 261",
    whatsappLink: "https://wa.me/27785784261",
  },
  {
    name: "Glodi Mukomo",
    initials: "GM",
    gradient: "from-green-500 to-green-700",
    email: "glodi@acllogistique.com",
    whatsapp: "+27 642 645 491",
    whatsappLink: "https://wa.me/27642645491",
  },
  {
    name: "Divin Kayumba",
    initials: "DK",
    gradient: "from-purple-500 to-purple-700",
    email: "divin@acllogistique.com",
    whatsapp: "+243 974 013 356",
    whatsappLink: "https://wa.me/243974013356",
  },
];

function ContactCard({ member }) {
  const { name, initials, gradient, email, whatsapp, whatsappLink } = member;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group overflow-hidden">
      {/* Top accent bar */}
      <div className={`h-1 bg-gradient-to-r ${gradient}`} />

      <div className="p-6">
        {/* Avatar + name */}
        <div className="flex items-center gap-4 mb-5">
          <div
            className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform flex-shrink-0`}
          >
            <span className="text-white font-black text-xl">{initials}</span>
          </div>
          <div>
            <h3 className="text-lg font-black text-gray-900 dark:text-white leading-tight">
              {name}
            </h3>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full mt-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              Available
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 dark:border-gray-700 mb-4" />

        {/* Contact details */}
        <div className="space-y-3">
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-400 text-gray-600 dark:text-gray-300 transition-colors group/email"
          >
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail size={15} className="text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-xs font-medium truncate">{email}</span>
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-green-50 dark:hover:bg-green-900/20 text-gray-600 dark:text-gray-300 hover:text-green-700 dark:hover:text-green-400 transition-colors"
          >
            <div className="w-8 h-8 bg-green-100 dark:bg-green-900/40 rounded-lg flex items-center justify-center flex-shrink-0">
              <MessageCircle
                size={15}
                className="text-green-600 dark:text-green-400"
              />
            </div>
            <span className="text-xs font-medium">{whatsapp}</span>
          </a>
        </div>

        {/* CTA */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-5 w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r ${gradient} text-white text-sm font-bold rounded-xl hover:opacity-90 transition-opacity shadow-sm`}
        >
          <MessageCircle size={15} />
          Contact on WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function Team() {
  const { t } = useLang();
  const tm = t.team;

  return (
    <section id="team" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-green-600 dark:text-green-400 font-bold text-sm tracking-widest uppercase mb-3">
            {tm.label}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-4">
            {tm.title} <span className="text-gradient">{tm.titleGreen}</span>
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
            {tm.sub}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {members.map((m, i) => (
            <ContactCard key={i} member={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
