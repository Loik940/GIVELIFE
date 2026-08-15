import { ArrowRight, ChevronLeft, ChevronRight, FileText, MapPin, Users } from "lucide-react";
import { Button } from "../components/ui/Button";
/**
 * Section Hero (En-tête).
 * C'est la première section visible par l'utilisateur. Elle sert d'accroche principale avec un carrousel d'images 
 * et présente la proposition de valeur de GiveLife pour encourager le premier don de sang.
 */
import { useState, useEffect, useRef } from "react";

// Imports directs des images locales
import hero1 from "../assets/images/hero-01-arrivee.png";
import hero2 from "../assets/images/hero-02-don.png";
import hero3 from "../assets/images/hero-03-apres-don.png";

const slides = [
  { src: hero1, alt: "Arrivée au centre de don" },
  { src: hero2, alt: "Entretien médical avec un professionnel" },
  { src: hero3, alt: "Repos après le don" },
];

const features = [
  { icon: FileText, title: "Informations pratiques", sub: "Claires et à jour" },
  { icon: MapPin, title: "Centres de don référencés", sub: "Partout au Bénin" },
  { icon: Users, title: "Parcours guidé", sub: "Étape par étape" },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const goTo = (idx: number) => {
    setCurrent(idx);
    startTimer(); // reset timer on manual nav
  };

  const next = () => goTo((current + 1) % slides.length);
  const prev = () => goTo((current - 1 + slides.length) % slides.length);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-28 pb-10 md:pt-36 md:pb-16 overflow-hidden bg-creme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── HERO GRID ── */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">

          {/* ── Colonne texte ── */}
          <div className="w-full lg:w-[45%] flex flex-col items-start gap-5 lg:gap-7">
            <div className="flex items-center gap-4 text-accent uppercase tracking-widest text-sm font-bold">
              <span className="w-12 h-px bg-accent" />
              Vous n'avez jamais donné ?
            </div>

            <h1 className="text-[40px] leading-[1.1] md:text-[56px] font-bold font-serif text-primary">
              Votre premier don, simplement expliqué.
            </h1>

            <p className="text-[17px] md:text-[19px] text-foreground/80 leading-relaxed">
              Comprenez comment se déroule un don de sang,<br />
              vérifiez votre éligibilité et trouvez facilement<br />
              où donner au Bénin.
            </p>

            <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 mt-2">
              <Button
                size="lg"
                className="gap-2 w-full sm:w-auto h-14 text-lg justify-center"
                onClick={() => scrollTo("pourquoi-donner")}
              >
                Découvrir le don <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 text-lg justify-center"
                onClick={() => scrollTo("eligibilite")}
              >
                Vérifier mon éligibilité <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* ── Carrousel ── */}
          <div className="w-full lg:w-[55%]">
            <div
              className="relative rounded-[24px] overflow-hidden shadow-2xl group aspect-[4/3] md:aspect-[16/11]"
            >

              {/* Chaque slide est positionnée en absolute et déplacée via translateX */}
              {slides.map((slide, idx) => (
                <div
                  key={idx}
                  className="absolute inset-0 transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(${(idx - current) * 100}%)` }}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="block w-full h-full object-cover"
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </div>
              ))}

              {/* Bouton précédent */}
              <button
                onClick={prev}
                aria-label="Image précédente"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-primary shadow-md hover:bg-white hover:scale-110 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Bouton suivant */}
              <button
                onClick={next}
                aria-label="Image suivante"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-primary shadow-md hover:bg-white hover:scale-110 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Points de navigation */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goTo(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`rounded-full transition-all duration-300 ${
                      current === idx
                        ? "w-6 h-2.5 bg-accent"
                        : "w-2.5 h-2.5 bg-white/70 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── FEATURE ROW (comme la maquette de référence) ── */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 border-t border-border/30 pt-10 md:pt-12">
          {features.map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-neutre/10 flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-primary/70" />
              </div>
              <div>
                <p className="font-bold text-[17px] text-primary">{title}</p>
                <p className="text-[15px] text-foreground/60">{sub}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
