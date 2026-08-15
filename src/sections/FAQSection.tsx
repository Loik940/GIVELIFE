/**
 * Section "FAQ" (Foire Aux Questions).
 * Regroupe les réponses aux questions les plus fréquentes sous forme d'accordéon interactif.
 * Aide à lever les dernières peurs ou objections avant de passer à l'action.
 */
import { useState } from "react";
import { SectionLabel } from "../components/ui/SectionLabel";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Est-ce que donner son sang fait mal ?",
    answer: "La piqûre ne fait pas plus mal qu'une prise de sang classique. Vous ressentirez un petit pincement au moment où l'aiguille est insérée, mais le prélèvement en lui-même est généralement indolore."
  },
  {
    question: "Combien de temps ça prend au total ?",
    answer: "Prévoyez environ 45 minutes pour l'ensemble du parcours (accueil, entretien, prélèvement et repos). Le prélèvement en lui-même ne dure que 8 à 10 minutes."
  },
  {
    question: "À quelle fréquence puis-je donner ?",
    answer: "Les hommes peuvent donner leur sang jusqu'à 6 fois par an, avec un intervalle minimum de 8 semaines entre deux dons. Les femmes peuvent donner jusqu'à 4 fois par an, avec le même intervalle minimum."
  },
  {
    question: "Y a-t-il des contre-indications courantes ?",
    answer: "Oui, certaines situations repoussent temporairement le don : un tatouage ou piercing récent (4 mois), des soins dentaires (1 à 7 jours), une fièvre récente (14 jours après la fin des symptômes), ou un voyage dans certaines régions."
  },
  {
    question: "Le matériel est-il sûr et à usage unique ?",
    answer: "Absolument. Tout le matériel utilisé pour le prélèvement (aiguilles, poches, tubes) est stérile et à usage unique. Il n'y a aucun risque de contamination."
  },
  {
    question: "Puis-je donner pendant mes règles ou ma grossesse ?",
    answer: "Pendant les règles, le don est possible si vous vous sentez bien. En revanche, le don est contre-indiqué pendant la grossesse et jusqu'à 6 mois après l'accouchement."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-creme" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center gap-6 mb-12 md:mb-16">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Vos questions, nos réponses
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            Retrouvez les réponses aux questions les plus fréquentes pour préparer votre premier don en toute sérénité.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const num = (index + 1).toString().padStart(2, '0');
            
            return (
              <div 
                key={index}
                className={`bg-white rounded-2xl overflow-hidden transition-all duration-300 border-2 ${isOpen ? 'border-accent/20 shadow-md' : 'border-transparent shadow-sm'}`}
              >
                <div 
                  className="p-6 md:p-8 flex items-center justify-between cursor-pointer group"
                  onClick={() => toggleOpen(index)}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleOpen(index);
                    }
                  }}
                >
                  <div className="flex items-center gap-4 md:gap-6 pr-6">
                    <span className="text-xl md:text-2xl font-serif font-bold text-accent/50 group-hover:text-accent transition-colors">
                      {num}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-primary group-hover:text-accent transition-colors">
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-accent/10 text-accent' : 'bg-creme text-foreground/50 group-hover:bg-accent/5 group-hover:text-accent'}`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-8 pt-0 text-foreground/80 leading-relaxed sm:pl-[5.5rem]">
                        <div className="pt-6 border-t border-border/50 text-lg md:text-xl">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
