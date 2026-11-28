import { useTranslation } from "react-i18next";
import Section from "../shared/Section";
import {lazy, Suspense} from "react";

const PortfolioCard = lazy(() => import("../../Components/PortfolioCard"));

const SKeletonCard = () =>(
  <div className="animate-pulse">
    <div className="bg-gray-700 h-48 rounded-lg mb-4"></div>
    <div className="h-4 bg-gray-600 rounded w-3/4 mb-2"></div>
    <div className="h-4 bg-gray-600 rounded w-1/2"></div>
  </div>
);


const PortfolioSection = () => {
  const { t } = useTranslation();

  return (
    <Section id="portfolio" className="mb-10 mt-3">
        
          <div className="flex flex-col justify-center pl-4 max-w-[900px] mx-auto w-auto">
            <h2 className="text-slate-900 dark:text-slate-200 font-extrabold text-3xl mb-4">
              {t("portfolio.title")}
            </h2>
            <p className="flex flex-wrap px-2 max-w-[900px] py-7 text-slate-650 dark:text-slate-400 text-lg max-w-2xl mx-auto font-light">
              {t("portfolio.intro")}
            <br/>
            <br/> {t("portfolio.basicDesc")}
            <br/> {t("portfolio.intermediateDesc")}
            <br/> {t("portfolio.advancedDesc")}
            </p>
          </div>

        <Suspense fallback={
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {<SKeletonCard />}
          </div>
        }>
        <section className="mb-40"> 
          <PortfolioCard />
        </section>
        </Suspense>
    </Section>
  );
};

export default PortfolioSection;
