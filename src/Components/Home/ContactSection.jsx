import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Section from "../shared/Section";
import { FaWhatsapp, FaEnvelope, FaUser, FaClock, FaCheckCircle } from "react-icons/fa";

// Límites de seguridad para inputs
const LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 60,
  EMAIL_MAX: 100,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 1000,
  COOLDOWN_SECONDS: 30,
};

// Regex de seguridad (resistente a ReDoS)
const REGEX = {
  // Solo letras, tildes, espacios, puntos y guiones
  NAME: /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'.-]+$/,
  // Validación de email robusta
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
};

// Sanitización básica: remover tags HTML y caracteres de control
const sanitizeText = (str) => {
  if (typeof str !== "string") return "";
  return str
    .replace(/<[^>]*>?/gm, "") // Eliminar etiquetas HTML/scripts (<script>, <iframe>, etc.)
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, "") // Eliminar caracteres de control ASCII
    .trim();
};

const ContactSection = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    honeypot: "", // Campo trampa invisible para bots
  });
  const [errors, setErrors] = useState({});
  const [cooldown, setCooldown] = useState(0);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Manejador del temporizador de enfriamiento (cooldown) anti-flood
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Limpiar error dinámicamente si existía
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    // 1. Detección de bot por Honeypot
    if (formData.honeypot) {
      // Si el campo invisible tiene valor, es un bot rellenando campos automáticamente
      return { bot: true };
    }

    // 2. Validación de Nombre
    if (!cleanName) {
      newErrors.name = t("contact.errors.nameRequired");
    } else if (cleanName.length < LIMITS.NAME_MIN) {
      newErrors.name = t("contact.errors.nameMin", { min: LIMITS.NAME_MIN });
    } else if (cleanName.length > LIMITS.NAME_MAX) {
      newErrors.name = t("contact.errors.nameMax", { max: LIMITS.NAME_MAX });
    } else if (!REGEX.NAME.test(cleanName)) {
      newErrors.name = t("contact.errors.nameInvalid");
    }

    // 3. Validación de Correo
    if (!cleanEmail) {
      newErrors.email = t("contact.errors.emailRequired");
    } else if (cleanEmail.length > LIMITS.EMAIL_MAX) {
      newErrors.email = t("contact.errors.emailMax", { max: LIMITS.EMAIL_MAX });
    } else if (!REGEX.EMAIL.test(cleanEmail)) {
      newErrors.email = t("contact.errors.emailInvalid");
    }

    // 4. Validación de Mensaje
    if (!cleanMessage) {
      newErrors.message = t("contact.errors.messageRequired");
    } else if (cleanMessage.length < LIMITS.MESSAGE_MIN) {
      newErrors.message = t("contact.errors.messageMin", { min: LIMITS.MESSAGE_MIN });
    } else if (cleanMessage.length > LIMITS.MESSAGE_MAX) {
      newErrors.message = t("contact.errors.messageMax", { max: LIMITS.MESSAGE_MAX });
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevención de spam/flooding
    if (cooldown > 0) {
      return;
    }

    const validationErrors = validate();

    // Silenciar silenciosamente a bots si activaron el honeypot
    if (validationErrors.bot) {
      console.warn("Intento de envío de bot bloqueado por Honeypot.");
      return;
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Sanitización antes de generar el mensaje
    const sanitizedName = sanitizeText(formData.name).slice(0, LIMITS.NAME_MAX);
    const sanitizedEmail = sanitizeText(formData.email).slice(0, LIMITS.EMAIL_MAX);
    const sanitizedMessage = sanitizeText(formData.message).slice(0, LIMITS.MESSAGE_MAX);

    // Compilar el mensaje de WhatsApp limpio
    const messageText = `${t("contact.whatsappGreeting")}\n\n👤 *${t("contact.whatsappName")}:* ${sanitizedName}\n✉️ *${t("contact.whatsappEmail")}:* ${sanitizedEmail}\n💬 *${t("contact.whatsappMessage")}:* ${sanitizedMessage}`;
    
    // Abrir WhatsApp con codificación segura
    const whatsappUrl = `https://wa.me/522213061486?text=${encodeURIComponent(messageText)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Activar cooldown anti-spam y feedback
    setCooldown(LIMITS.COOLDOWN_SECONDS);
    setSubmittedSuccess(true);
    setTimeout(() => setSubmittedSuccess(false), 5000);
  };

  return (
    <Section id="contact" className="min-h-fit py-24 flex items-center justify-center bg-slate-50 dark:bg-slate-950/20">
      <div className="container mx-auto px-4 w-full max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 dark:text-slate-200 font-extrabold text-3xl md:text-4xl mb-4 tracking-tight">
            {t("contact.title")}
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-slate-650 dark:text-slate-400 text-base md:text-lg max-w-xl mx-auto font-light">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 bg-white dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/5 rounded-2xl p-6 md:p-10 shadow-xl shadow-slate-100 dark:shadow-none">
          {/* Info Side */}
          <div className="md:col-span-2 min-w-0 flex flex-col justify-between gap-8 text-slate-700 dark:text-slate-300">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">{t("contact.infoTitle")}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                {t("contact.infoDesc")}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="shrink-0 text-cyan-600 dark:text-cyan-400 p-3 bg-cyan-100 dark:bg-cyan-950/30 rounded-lg">
                    <FaEnvelope className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase">{t("contact.emailLabel")}</p>
                    <a
                      href="mailto:misaelgomez00000@gmail.com"
                      className="block text-sm hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium break-all"
                    >
                      misaelgomez00000@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="shrink-0 text-cyan-600 dark:text-cyan-400 p-3 bg-cyan-100 dark:bg-cyan-950/30 rounded-lg">
                    <FaWhatsapp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase">{t("contact.whatsappLabel")}</p>
                    <a href="https://wa.me/522213061486" target="_blank" rel="noopener noreferrer" className="block text-sm hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium">
                      +52 (221) 306 1486
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-400 dark:text-slate-500 border-t border-slate-150 dark:border-white/5 pt-4">
              {t("contact.location")}
            </div>
          </div>

          {/* Form Side */}
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5" noValidate>
            {/* Campo Honeypot invisible para engañar y frenar bots (Anti-Spam) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website_url">{t("contact.honeypotLabel")}</label>
              <input
                type="text"
                id="website_url"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
              />
            </div>

            {/* Campo Nombre */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t("contact.nameLabel")}
                </label>
                <span className="text-[10px] text-slate-400">
                  {formData.name.length}/{LIMITS.NAME_MAX}
                </span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <FaUser className="w-3.5 h-3.5" />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={LIMITS.NAME_MAX}
                  autoComplete="name"
                  placeholder={t("contact.namePlaceholder")}
                  className={`w-full pl-9 pr-4 py-3 bg-slate-50 dark:bg-slate-950/50 border ${
                    errors.name ? "border-red-500" : "border-slate-200 dark:border-white/10"
                  } rounded-xl text-sm focus:outline-none focus:border-cyan-500 text-slate-900 dark:text-white transition-colors duration-300`}
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.name}</p>}
            </div>

            {/* Campo Email */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t("contact.emailFieldLabel")}
                </label>
                <span className="text-[10px] text-slate-400">
                  {formData.email.length}/{LIMITS.EMAIL_MAX}
                </span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <FaEnvelope className="w-3.5 h-3.5" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={LIMITS.EMAIL_MAX}
                  autoComplete="email"
                  placeholder={t("contact.emailPlaceholder")}
                  className={`w-full pl-9 pr-4 py-3 bg-slate-50 dark:bg-slate-950/50 border ${
                    errors.email ? "border-red-500" : "border-slate-200 dark:border-white/10"
                  } rounded-xl text-sm focus:outline-none focus:border-cyan-500 text-slate-900 dark:text-white transition-colors duration-300`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.email}</p>}
            </div>

            {/* Campo Mensaje */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t("contact.messageLabel")}
                </label>
                <span className={`text-[10px] ${formData.message.length >= LIMITS.MESSAGE_MAX ? "text-amber-500 font-bold" : "text-slate-400"}`}>
                  {formData.message.length}/{LIMITS.MESSAGE_MAX}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                maxLength={LIMITS.MESSAGE_MAX}
                placeholder={t("contact.messagePlaceholder")}
                rows="4"
                className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950/50 border ${
                  errors.message ? "border-red-500" : "border-slate-200 dark:border-white/10"
                } rounded-xl text-sm focus:outline-none focus:border-cyan-500 text-slate-900 dark:text-white transition-colors duration-300 resize-none`}
              />
              {errors.message && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.message}</p>}
            </div>

            {/* Feedback de envío */}
            {submittedSuccess && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                <FaCheckCircle className="text-sm shrink-0" />
                <span>{t("contact.successMsg")}</span>
              </div>
            )}

            {/* Botón de envío con Cooldown Anti-Spam */}
            <button
              type="submit"
              disabled={cooldown > 0}
              className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-sm uppercase tracking-wider shadow-lg ${
                cooldown > 0
                  ? "bg-slate-400/50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-not-allowed shadow-none"
                  : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-600/10 hover:shadow-cyan-600/20 active:scale-[0.99]"
              }`}
            >
              {cooldown > 0 ? (
                <>
                  <FaClock className="text-base animate-pulse" /> {t("contact.waitMsg", { seconds: cooldown })}
                </>
              ) : (
                <>
                  <FaWhatsapp className="text-lg" /> {t("contact.sendBtn")}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
};

export default ContactSection;

