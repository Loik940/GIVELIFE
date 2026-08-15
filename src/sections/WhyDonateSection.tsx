import { Heart, Droplet, RefreshCw, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/Button";
/**
 * Section "Pourquoi donner".
 * Cette section a pour but de sensibiliser l'utilisateur à l'impact vital d'un don de sang, 
 * en utilisant des statistiques marquantes et des arguments émotionnels et sociétaux.
 */
import { SectionLabel } from "../components/ui/SectionLabel";
import whyDonateImg from "../assets/images/why-donate.png";

export function WhyDonateSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="py-10 md:py-16 bg-creme relative overflow-hidden" id="pourquoi-donner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start lg:items-center">
          {/* Left: Text Content */}
          <div className="w-full lg:w-[45%]">
            <SectionLabel>POURQUOI DONNER ?</SectionLabel>
            <h2 className="text-[40px] md:text-[56px] font-bold font-serif text-primary leading-[1.1] mt-6 mb-4">
              Un geste simple.<br />
              <span className="text-accent">Une vraie différence.</span>
            </h2>
            <p className="text-foreground/80 text-lg md:text-[19px] max-w-md leading-relaxed mt-6">
              Chaque don contribue à maintenir des réserves disponibles pour les personnes qui en ont besoin.
            </p>
          </div>

          {/* Right: Image and Floating Card */}
          <div className="w-full lg:w-[55%] relative mt-8 lg:mt-0">
            <div className="rounded-[24px] overflow-hidden shadow-2xl relative aspect-[16/10]">
              <img src={whyDonateImg} alt="Don de sang en cours" className="w-full h-full object-cover" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -left-6 lg:-left-12 top-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 shadow-xl max-w-[240px]">
              <div className="w-10 h-10 rounded-full border border-accent/20 flex items-center justify-center mb-4 text-accent">
                <Heart className="w-5 h-5" />
              </div>
              <p className="font-bold text-primary text-lg mb-2 leading-tight">
                Votre geste compte pour la chaîne de soins.
              </p>
              <p className="text-sm text-foreground/70">
                Ensemble, nous pouvons faire la différence.
              </p>
            </div>
          </div>
        </div>

        {/* Stats ANTS Section */}
        <div className="mt-16 mb-8 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <p className="font-['Lora'] text-[40px] md:text-[48px] font-semibold text-[#C65D3B] leading-tight">
                Toutes les 3 min
              </p>
              <p className="font-['Space_Grotesk'] text-[14px] text-foreground/70 mt-1">
                une poche de sang est demandée au Bénin
              </p>
            </div>
            <div>
              <p className="font-['Lora'] text-[40px] md:text-[48px] font-semibold text-[#2F4F3E] leading-tight">
                55 %
              </p>
              <p className="font-['Space_Grotesk'] text-[14px] text-foreground/70 mt-1">
                profitent aux enfants de moins de 5 ans
              </p>
            </div>
          </div>
          <p className="text-[11px] text-foreground/40 mt-6">
            Sources : ANTS, Ministère de la Santé du Bénin (2021), OMS.
          </p>
        </div>

        {/* 3 Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
          
          <div className="bg-white/60 backdrop-blur-sm rounded-[24px] p-8 border border-border/50 hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-6">
              <Droplet className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-primary text-xl mb-3 flex items-center gap-2">
              <span className="text-accent text-lg">01</span> Les besoins ne s'arrêtent pas.
            </h3>
            <p className="text-foreground/70 leading-relaxed text-[15px]">
              Les établissements de santé ont besoin de produits sanguins disponibles pour répondre aux situations nécessitant une transfusion.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-[24px] p-8 border border-border/50 hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-6">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-primary text-xl mb-3 flex items-center gap-2">
              <span className="text-accent text-lg">02</span> Chaque don a son importance.
            </h3>
            <p className="text-foreground/70 leading-relaxed text-[15px]">
              Votre don rejoint une chaîne de solidarité qui peut contribuer à la prise en charge de différentes situations médicales.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-[24px] p-8 border border-border/50 hover:shadow-lg transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-6">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-primary text-xl mb-3 flex items-center gap-2">
              <span className="text-accent text-lg">03</span> Le sang ne se fabrique pas.
            </h3>
            <p className="text-foreground/70 leading-relaxed text-[15px]">
              Les produits sanguins destinés aux transfusions reposent sur les dons des donneurs.
            </p>
          </div>
        </div>

        {/* Decorative Wire and CTA */}
        <div className="mt-20 relative flex flex-col items-center">
          {/* Ligne organique décorative */}
          <div className="absolute top-6 left-0 right-0 h-px bg-accent/20 z-0"></div>
          
          <div className="z-10 w-12 h-12 bg-creme rounded-full border border-accent/20 flex items-center justify-center mb-8 text-accent">
            <Droplet className="w-5 h-5" />
          </div>
          
          <div className="bg-white/80 backdrop-blur-md rounded-2xl md:rounded-full px-6 py-4 md:px-8 shadow-sm border border-border/50 flex flex-col md:flex-row items-center gap-6 z-10 w-full max-w-4xl mx-auto justify-between">
            <p className="text-foreground/80 text-[15px] text-center md:text-left">
              Comprendre pourquoi donner est une première étape. <span className="text-primary font-bold">Découvrez maintenant comment se déroule votre premier don.</span>
            </p>
            <Button 
              className="shrink-0 rounded-full px-6 py-3 h-auto text-base gap-2 bg-accent hover:bg-accent/90 w-full md:w-auto"
              onClick={() => scrollTo("premier-don")}
            >
              Voir les 4 étapes <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
