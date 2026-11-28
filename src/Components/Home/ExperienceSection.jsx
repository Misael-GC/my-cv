import { useTranslation } from "react-i18next";
import Section from "../shared/Section";
import EnhancedTimeLine from "../TimeLine/EnhancedTimeLine";

const ExperienceSection = () => {
  const { t } = useTranslation();

  return (
    <Section id="experience" className="min-h-fit py-20 flex items-center justify-center bg-slate-50 dark:bg-slate-900/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-slate-850 dark:text-slate-200 font-extrabold text-3xl md:text-4xl mb-4">
            {t("experience.title")}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto font-light">
            {t("experience.subtitle")}
          </p>
        </div>
        
        <EnhancedTimeLine />

      </div>
    </Section>
  );
};


export default ExperienceSection;
