import { useState } from "react";
import { SectionLabel } from "../components/ui/SectionLabel";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const preparationSteps = [
  {
    id: "avant",
    title: "Avant le don",
    items: [
      { id: "p1", text: "J'ai bien mangé (pas à jeun)" },
      { id: "p2", text: "Je suis bien hydraté(e)" },
      { id: "p3", text: "J'ai ma pièce d'identité sur moi" }
    ]
  },
  {
    id: "jourj",
    title: "Le jour J",
    items: [
      { id: "p4", text: "J'évite l'alcool" },
      { id: "p5", text: "Je prévois 30 à 45 minutes" } // Texte raccourci pour mobile
    ]
  },
  {
    id: "apres",
    title: "Après le don",
    items: [
      { id: "p6", text: "Je reste 15 min sur place" },
      { id: "p7", text: "Je continue à m'hydrater" },
      { id: "p8", text: "J'évite l'effort physique intense" }
    ]
  }
];

export function PreparationSection() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
  };

  const totalItems = 8;
  const completedItems = checkedItems.size;
  const progress = (completedItems / totalItems) * 100;

  return (
    <section className="py-16 md:py-24 bg-creme relative" id="preparation">
      {/* Background shape */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-white/40 lg:rounded-l-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start lg:items-center">
          
          <div className="flex flex-col gap-6">
            <SectionLabel>Votre préparation</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Prêt(e) pour votre don ?
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              Une petite préparation suffit pour que tout se passe bien. Cochez les étapes pour vous assurer d'être dans les meilleures conditions.
            </p>
            
            <div className="mt-4 md:mt-8 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-border inline-block w-full sm:max-w-md">
              <div className="flex justify-between items-end mb-4">
                <span className="font-bold text-xl text-primary">Ma progression</span>
                <span className="text-accent font-bold text-2xl">{completedItems} <span className="text-foreground/40 text-lg">/ {totalItems}</span></span>
              </div>
              <div className="h-3 w-full bg-creme rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
              {progress === 100 && (
                <p className="text-succes text-lg font-bold mt-4 flex items-center gap-2 bg-succes/10 p-3 rounded-xl justify-center">
                  <Check className="w-6 h-6" /> Vous êtes fin prêt(e) !
                </p>
              )}
            </div>
          </div>

          {/* Ticket Component - Optimisé pour Mobile */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md py-4">
            <div className="bg-white rounded-3xl shadow-xl border border-border relative">
              
              {/* Ticket header */}
              <div className="bg-primary p-6 md:p-8 text-primary-foreground text-center relative border-b-2 border-dashed border-white/20 rounded-t-3xl">
                {/* Left/Right cutouts */}
                <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-creme rounded-full border border-border" />
                <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-creme rounded-full border border-border" />
                
                <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-widest uppercase">Checklist</h3>
                <p className="opacity-80 text-base mt-2">Le don serein</p>
              </div>

              {/* Ticket body - Padding réduit sur mobile pour tout faire tenir */}
              <div className="px-5 py-6 md:p-8 flex flex-col gap-6 md:gap-8 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
                {preparationSteps.map((step) => (
                  <div key={step.id} className="relative bg-white/95 backdrop-blur-sm p-4 md:p-5 rounded-2xl border border-border shadow-sm">
                    <h4 className="font-bold text-primary uppercase tracking-wider text-sm mb-4">
                      {step.title}
                    </h4>
                    <div className="flex flex-col gap-4">
                      {step.items.map(item => {
                        const isChecked = checkedItems.has(item.id);
                        return (
                          <label key={item.id} className="flex items-start gap-4 cursor-pointer group">
                            <input 
                               type="checkbox" 
                               className="sr-only focus:ring-2 focus:ring-accent" 
                               checked={isChecked} 
                               onChange={() => toggleItem(item.id)} 
                            />
                            <div className={`mt-0.5 w-7 h-7 rounded flex items-center justify-center shrink-0 border-2 transition-colors shadow-sm ${isChecked ? 'bg-accent border-accent text-white' : 'border-border bg-white group-hover:border-accent/50'}`}>
                              <Check className={`w-5 h-5 transition-opacity ${isChecked ? 'opacity-100' : 'opacity-0'}`} strokeWidth={3} />
                            </div>
                            <span className={`text-base md:text-lg font-medium transition-colors pt-0.5 ${isChecked ? 'text-foreground/40 line-through decoration-foreground/30' : 'text-foreground/90 group-hover:text-primary'}`}>
                              {item.text}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Ticket footer */}
              <div className="bg-neutre/5 p-6 md:p-8 border-t-2 border-dashed border-border/50 flex justify-center relative rounded-b-3xl">
                {/* Left/Right cutouts */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-creme rounded-full border border-border" />
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-creme rounded-full border border-border" />
                
                {/* Barcode */}
                <div className="h-14 w-4/5 flex gap-1 md:gap-1.5 items-center justify-center opacity-40">
                  <div className="h-full w-1.5 bg-primary"></div>
                  <div className="h-full w-3 bg-primary"></div>
                  <div className="h-full w-1 bg-primary"></div>
                  <div className="h-full w-4 bg-primary"></div>
                  <div className="h-full w-1.5 bg-primary"></div>
                  <div className="h-full w-3 bg-primary"></div>
                  <div className="h-full w-1 bg-primary"></div>
                  <div className="h-full w-5 bg-primary"></div>
                  <div className="h-full w-1.5 bg-primary"></div>
                  <div className="h-full w-2 bg-primary"></div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
