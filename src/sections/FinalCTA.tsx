/**
 * Section "Final CTA" (Call To Action de clôture).
 * Dernière section de la page invitant l'utilisateur à franchir le pas après avoir lu toutes les informations.
 * Dirige l'utilisateur vers la section des centres.
 */
import { Button } from "../components/ui/Button";
import { ArrowRight, ArrowUpCircle } from "lucide-react";

export function FinalCTA() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden" style={{ backgroundColor: '#2F4F3E' }}>
      {/* Decorative patterns plus discrets */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="absolute -top-16 -left-16 w-48 h-48 text-white" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="50" />
        </svg>
        <svg className="absolute top-1/2 -right-16 w-48 h-48 text-white" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="50" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* On retire l'icône inutile pour gagner de la place et on se concentre sur le message */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight mb-6 mt-2">
          Vous savez comment ça se passe.<br />
          Il ne reste qu'à faire le premier pas.
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button 
            size="lg" 
            className="h-14 text-lg bg-white text-[#2F4F3E] hover:bg-creme w-full sm:w-auto px-8 border-0"
            onClick={() => scrollTo('centres')}
          >
            Trouver un centre <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="h-14 text-lg text-white border-white hover:bg-white/10 w-full sm:w-auto px-8"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Revoir le parcours <ArrowUpCircle className="w-5 h-5 ml-2" />
          </Button>
        </div>

      </div>
    </section>
  );
}
