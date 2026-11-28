import { useTranslation } from "react-i18next";
import Section from "../shared/Section";
import {lazy, Suspense} from "react";

const Skills = lazy(() => import("../../Components/Skills"));


const TechSection = () => {
  const { t } = useTranslation();

  return (
    <Section id="what-do" className="mb-10 mt-3">
        {/* <section className="mb-10 mt-3" id="what-do"> */}
          <div className="flex flex-col items-start justify-center pl-4 w-auto">
            <h2 className="text-slate-900 dark:text-slate-200 font-bold text-3xl mb-4">
              {t("tech.title")}
            </h2>
            <p className="flex flex-wrap px-2 max-w-[900px] py-7 mx-auto text-slate-650 dark:text-slate-400 text-lg max-w-2xl">
              {t("tech.description")}
            </p>
          </div>
          <Suspense fallback={<div className="text-center text-slate-400">{t("tech.loading")}</div>}>
          <Skills />
          </Suspense>
        {/* </section> */}
    </Section>
  );
};

export default TechSection;

