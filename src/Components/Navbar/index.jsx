import { FaLinkedin, FaSun, FaMoon, FaGlobe } from "react-icons/fa";
import { ImGithub } from "react-icons/im";
import { TfiTwitterAlt } from "react-icons/tfi";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../context/ThemeContext";
import "./index.css";

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();

  const currentLang = (i18n.resolvedLanguage || i18n.language || "es").startsWith("en")
    ? "en"
    : "es";

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLang === "es" ? "en" : "es");
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "experience", "education", "what-do", "portfolio", "contact"];
      const scrollPosition = window.scrollY + 200;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
          }
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: t("nav.home") },
    { id: "experience", label: t("nav.experience") },
    { id: "education", label: t("nav.education") },
    { id: "what-do", label: t("nav.skills") },
    { id: "portfolio", label: t("nav.portfolio") },
    { id: "contact", label: t("nav.contact") },
  ];

  return (
    <nav className="flex bg-white/80 dark:bg-slate-950/60 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 text-slate-800 dark:text-white py-3.5 px-4 sm:px-6 xl:px-12 justify-between items-center gap-3 lg:gap-6 fixed z-50 w-full top-0 transition-all duration-300">
      <a
        href="#home"
        className="shrink-0 text-lg font-black tracking-[0.2em] text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300"
      >
        MGC
      </a>

      <ul className="hidden lg:flex items-center gap-5 xl:gap-8">
        {navItems.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              className={`whitespace-nowrap text-sm tracking-wide transition-all duration-300 hover:text-cyan-600 dark:hover:text-cyan-400 ${
                activeSection === item.id
                  ? "text-cyan-600 dark:text-cyan-400 font-semibold"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-1 sm:gap-2 xl:gap-3 shrink-0">
        {/* Language Toggle Button */}
        <button
          onClick={toggleLanguage}
          className="shrink-0 whitespace-nowrap flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300 px-2.5 py-1.5 rounded-full border border-slate-200 dark:border-white/10 hover:border-cyan-500/40 hover:bg-slate-100 dark:hover:bg-white/5"
          aria-label={t("nav.toggleLanguage")}
          title={t("nav.toggleLanguage")}
        >
          <FaGlobe className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
          <span>{currentLang === "es" ? "EN" : "ES"}</span>
        </button>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300 p-1.5 sm:p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5"
          aria-label={t("nav.toggleTheme")}
        >
          {theme === 'dark' ? <FaSun className="w-5 h-5" /> : <FaMoon className="w-5 h-5" />}
        </button>

        <span className="w-px h-5 bg-slate-200 dark:bg-white/10 hidden sm:inline-block mx-0.5"></span>

        <a
          href="https://www.linkedin.com/in/misael-g%C3%B3mez-cuautle-5976491b9/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("nav.linkedinAria")}
          className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300 p-1.5 sm:p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5"
        >
          <FaLinkedin className="w-5 h-5" />
        </a>
        <a
          href="https://x.com/MisaelG51069440"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("nav.twitterAria")}
          className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300 p-1.5 sm:p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5"
        >
          <TfiTwitterAlt className="w-5 h-5" />
        </a>
        <a
          href="https://github.com/Misael-GC"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("nav.githubAria")}
          className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300 p-1.5 sm:p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5"
        >
          <ImGithub className="w-5 h-5" />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
