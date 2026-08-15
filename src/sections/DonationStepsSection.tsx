/**
 * Section "Les étapes du don".
 * Elle explique visuellement et textuellement les 4 étapes principales d'un don de sang (Accueil, Entretien, Don, Collation)
 * via un composant interactif (timeline) pour rassurer le primo-donneur et lever l'inconnu.
 */
import { useState } from "react";
import { SectionLabel } from "../components/ui/SectionLabel";
import { ClipboardList, Stethoscope, Droplet, Coffee, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/Button";

import step1 from "../assets/images/step-01-accueil.png";
import step2 from "../assets/images/step-02-entretien.png";
import step3 from "../assets/images/step-03-le-don.png";
import step4 from "../assets/images/step-04-collation.png";

const steps = [
  {
    num: "01",
    icon: ClipboardList,
    title: "Accueil & inscription",
    desc: "Vous êtes accueilli(e), présentez les documents nécessaires et remplissez un court questionnaire de santé.",
    img: step1
  },
  {
    num: "02",
    icon: Stethoscope,
    title: "Entretien médical",
    desc: "Un professionnel vérifie votre éligibilité, répond à vos questions et s'assure de votre état de santé.",
    img: step2
  },
  {
    num: "03",
    icon: Droplet,
    title: "Le don",
    desc: "Le prélèvement se déroule dans un environnement encadré et sous surveillance.",
    img: step3
  },
  {
    num: "04",
    icon: Coffee,
    title: "Collation & repos",
    desc: "Après le don, vous prenez une collation, vous vous reposez quelques minutes avant de repartir.",
    img: step4
  }
];

export function DonationStepsSection() {
  const [activeStep, setActiveStep] = useState(0);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="py-10 md:py-16 bg-background relative overflow-hidden" id="premier-don">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* En-tête */}
        <div className="mb-12">
          <SectionLabel>VOTRE PREMIER DON</SectionLabel>
          <h2 className="text-[40px] md:text-[48px] font-bold font-serif text-primary leading-[1.1] mt-6 mb-4">
            Concrètement,<br />
            voici ce qui va se passer.
          </h2>
          <p className="text-foreground/70 text-lg md:text-[19px] max-w-2xl leading-relaxed">
            Quatre étapes simples, du moment où vous arrivez jusqu'au moment où vous repartez.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left: Timeline */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center relative">
            {/* Ligne verticale de connexion */}
            <div className="absolute left-[23px] top-4 bottom-4 w-px bg-border/50 z-0 hidden md:block"></div>
            
            <div className="flex flex-col gap-8 md:gap-12 relative z-10">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const Icon = step.icon;
                return (
                  <div 
                    key={step.num} 
                    className={`flex gap-6 cursor-pointer transition-all duration-300 group rounded-xl p-2 -ml-2 ${isActive ? 'opacity-100' : 'opacity-50 hover:opacity-80'}`}
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    tabIndex={0}
                    role="button"
                    aria-expanded={isActive}
                    aria-controls={`step-image-${idx}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveStep(idx);
                      }
                    }}
                  >
                    <div className="flex flex-col items-center gap-3 shrink-0">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${isActive ? 'bg-accent text-white' : 'bg-white text-primary border border-border/50 group-hover:border-accent/50'}`}>
                        {step.num}
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isActive ? 'bg-accent/10 text-accent' : 'bg-transparent text-foreground/50'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <h3 className={`font-bold text-xl mb-2 transition-colors duration-300 ${isActive ? 'text-accent' : 'text-primary'}`}>
                        {step.title}
                      </h3>
                      <p className="text-foreground/70 text-[15px] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Images Carousel */}
          <div className="w-full lg:w-[55%]">
            <div className="sticky top-32">
              <div className="relative rounded-[24px] overflow-hidden shadow-2xl bg-creme/40 aspect-[4/3] w-full">
                {steps.map((step, idx) => (
                  <div
                    key={idx}
                    id={`step-image-${idx}`}
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${activeStep === idx ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                  >
                    <img
                      src={step.img}
                      alt={step.title}
                      className="block w-full h-full object-cover"
                    />
                    {/* Badge sur l'image */}
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm font-bold text-primary flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center text-xs">
                        {step.num}
                      </span>
                      {step.title}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Navigation points pour mobile */}
              <div className="flex justify-center gap-2 mt-6 lg:hidden">
                {steps.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-full transition-all duration-300 ${
                      activeStep === idx
                        ? "w-6 h-2.5 bg-accent"
                        : "w-2.5 h-2.5 bg-accent/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Footer CTA */}
        <div className="mt-20 border-t border-border/30 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-foreground/80 text-[15px]">
            <Droplet className="w-5 h-5 text-accent" />
            Maintenant que vous savez comment ça se passe, une question reste :
          </div>
          <Button 
            className="rounded-full px-8 py-3 bg-vert-profond hover:bg-vert-profond/90 text-white gap-2 w-full md:w-auto"
            onClick={() => scrollTo("eligibilite")}
          >
            Vérifier mon éligibilité <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

      </div>
    </section>
  );
}
