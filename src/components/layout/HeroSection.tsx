import { Button } from "../ui/Button";
import { ArrowRight, Droplets, CheckCircle, MapPin, Heart } from "lucide-react";
import { SectionLabel } from "../ui/SectionLabel";

export function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden" id="comprendre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Contenu textuel */}
          <div className="flex flex-col gap-8 max-w-xl">
            <SectionLabel>Vous n'avez jamais donné ?</SectionLabel>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              Votre premier don, simplement expliqué.
            </h1>
            
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              Comprenez comment se déroule un don de sang, vérifiez votre éligibilité et trouvez facilement où donner au Bénin.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" onClick={() => scrollTo('comprendre')} className="gap-2 group">
                Découvrir le don
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollTo('eligibilite')} className="gap-2 group">
                Vérifier mon éligibilité
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          
          {/* Image/Illustration Placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-[2rem] bg-secondary/5 border border-secondary/10 overflow-hidden relative shadow-2xl">
               <div className="absolute inset-0 flex items-center justify-center text-secondary/30">
                 <Heart className="w-32 h-32" />
               </div>
               {/* Note: I don't have the real image, so I use a styled placeholder */}
               <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-white shadow-sm">
                 <div className="flex items-start gap-4">
                   <div className="bg-accent/10 p-3 rounded-full text-accent">
                     <Droplets className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-serif font-bold text-lg">Chaque don compte.</h3>
                     <p className="text-sm text-foreground/70">Chaque vie aussi.</p>
                   </div>
                 </div>
               </div>
            </div>
            
            {/* Organic Line Decorator */}
            <svg className="absolute -bottom-12 -right-12 w-64 h-64 text-accent/20 pointer-events-none" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M42.7,-73.4C55.9,-65.8,67.6,-54.6,76.5,-41.4C85.4,-28.2,91.5,-13,90.4,1.8C89.3,16.5,81,30.8,70.6,42.5C60.2,54.1,47.7,63,33.8,69.5C19.9,76,4.6,80,-10.8,79.5C-26.3,79,-41.8,73.9,-54.1,64.2C-66.4,54.5,-75.4,40.1,-81.4,24.4C-87.4,8.7,-90.4,-8.4,-86.3,-24.1C-82.3,-39.8,-71.2,-54.1,-57.4,-61.7C-43.6,-69.3,-27.1,-70.2,-12.3,-74.6C2.5,-79,17.3,-86.8,29.5,-80.9Z" transform="translate(100 100)" />
            </svg>
          </div>
        </div>

        {/* Features banner */}
        <div className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-t border-b border-border/60">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold">Informations pratiques</h4>
              <p className="text-sm text-foreground/70">Claires et à jour</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold">Centres référencés</h4>
              <p className="text-sm text-foreground/70">Partout au Bénin</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
            </div>
            <div>
              <h4 className="font-bold">Parcours guidé</h4>
              <p className="text-sm text-foreground/70">Étape par étape</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
