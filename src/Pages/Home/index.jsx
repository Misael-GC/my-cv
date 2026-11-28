import { useTranslation } from "react-i18next";
import Layout from "../../Components/Layout";
import SEO from "../../Components/SEO";
import HeroSection from "../../Components/Home/HeroSection.jsx";
//import AboutSection from "../../Components/Home/AboutSection.jsx";
import ExperienceSection from "../../Components/Home/ExperienceSection.jsx";
import EducationSection from "../../Components/Home/EducationSection.jsx";
import TechSection from "../../Components/Home/TechSection.jsx";
import SoftSkillsSection from "../../Components/Home/SoftSkillsSection.jsx";
import PortfolioSection from "../../Components/Home/PortfolioSection.jsx";
import ContactSection from "../../Components/Home/ContactSection.jsx";
import "./index.css";

function Home() {
  const { t } = useTranslation();

  return (
    <>
      <SEO 
        title={t("seo.title")}
        description={t("seo.description")}
        keywords={t("seo.keywords")}
        url="https://misael-gomez.dev"
        type="website"
      />
      <Layout>
        {/* Hero - Primera impresión */}
        <HeroSection />
        
        {/* Sobre mí - Breve introducción */}
        {/* <AboutSection /> */}
        
        {/* Experiencia Laboral - OBLIGATORIO según @mouredev */}
        <ExperienceSection />
        
        {/* Formación Académica - OBLIGATORIO según @mouredev */}
        <EducationSection />
        
        {/* Tecnologías - Habilidades técnicas */}
        <TechSection />
        
        {/* Habilidades Blandas - RECOMENDABLE según @mouredev */}
        <SoftSkillsSection />
        
        {/* Portafolio - Proyectos destacados */}
        <PortfolioSection />

        {/* Contacto directo a WhatsApp */}
        <ContactSection />
      </Layout>
    </>
  );
}

export default Home;
