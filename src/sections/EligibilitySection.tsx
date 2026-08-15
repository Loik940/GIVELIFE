/**
 * Section "Éligibilité" (Simulateur interactif).
 * Permet à l'utilisateur de tester son aptitude indicative au don de sang en répondant à 3 critères simples (âge, poids, délai depuis le dernier don).
 * Renvoie un résultat (éligible, inéligible ou appel à un professionnel) avec des messages rassurants.
 */
import { useState } from "react";
import { Button } from "../components/ui/Button";
import { SectionLabel } from "../components/ui/SectionLabel";
import { CheckCircle2, AlertCircle, ArrowRight, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Step = 1 | 2 | 3 | "result";
type ResultCase = "eligible" | "age" | "weight" | "delay";

export function EligibilitySection() {
  const [step, setStep] = useState<Step>(1);
  const [age, setAge] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [gender, setGender] = useState<"homme" | "femme" | "">("");
  const [lastDonation, setLastDonation] = useState<string>("");
  const [neverDonated, setNeverDonated] = useState(false);
  const [result, setResult] = useState<ResultCase | null>(null);
  const [nextDonationDate, setNextDonationDate] = useState<Date | null>(null);

  const calculateEligibility = () => {
    const ageNum = parseInt(age);
    const weightNum = parseInt(weight);

    if (ageNum < 18 || ageNum > 65) {
      setResult("age");
      setStep("result");
      return;
    }

    if (weightNum < 50) {
      setResult("weight");
      setStep("result");
      return;
    }

    if (!neverDonated && lastDonation) {
      const lastDate = new Date(lastDonation);
      const delayMonths = gender === "femme" ? 4 : 3;
      const nextDate = new Date(lastDate);
      nextDate.setMonth(nextDate.getMonth() + delayMonths);
      
      const today = new Date();
      if (nextDate > today) {
        setNextDonationDate(nextDate);
        setResult("delay");
        setStep("result");
        return;
      }
    }

    setResult("eligible");
    setStep("result");
  };

  const reset = () => {
    setStep(1);
    setAge("");
    setWeight("");
    setGender("");
    setLastDonation("");
    setNeverDonated(false);
    setResult(null);
    setNextDonationDate(null);
  };

  const scrollToCenters = () => {
    document.getElementById("centres")?.scrollIntoView({ behavior: "smooth" });
  };

  const getProgress = () => {
    if (step === "result") return 100;
    return ((step - 1) / 3) * 100;
  };

  return (
    <section className="py-16 md:py-24 bg-creme relative" id="eligibilite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Context */}
          <div className="flex flex-col gap-6">
            <SectionLabel>Éligibilité</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Vérifiez votre éligibilité en 30 secondes
            </h2>
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              Trois questions simples pour savoir où vous en êtes. Le don de sang est encadré pour garantir votre sécurité et celle des receveurs.
            </p>
            
            <div className="mt-4 md:mt-8 flex flex-col gap-4">
              <div className="flex items-center gap-4 bg-white/60 p-5 md:p-6 rounded-2xl border border-border/50">
                <CheckCircle2 className="text-succes w-6 h-6 md:w-8 md:h-8 shrink-0" />
                <span className="text-base md:text-lg font-medium">Test 100% anonyme et local.</span>
              </div>
              <div className="flex items-center gap-4 bg-white/60 p-5 md:p-6 rounded-2xl border border-border/50">
                <CheckCircle2 className="text-succes w-6 h-6 md:w-8 md:h-8 shrink-0" />
                <span className="text-base md:text-lg font-medium">Test indicatif basé sur les critères généraux.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Simulator Card */}
          <div className="bg-white rounded-[2rem] shadow-2xl shadow-accent/10 border-2 border-accent/20 overflow-hidden relative min-h-[480px] flex flex-col">
            
            {/* Progress bar */}
            <div className="h-2 w-full bg-secondary/10 absolute top-0 left-0">
              <motion.div 
                className="h-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: `${getProgress()}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <div className="p-6 sm:p-10 flex-1 flex flex-col justify-center mt-2">
              <AnimatePresence mode="wait">
                
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
                    <span className="text-sm font-bold text-accent uppercase tracking-wider">Question 1 / 3</span>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary">Quel âge avez-vous ?</h3>
                    <div className="flex flex-col gap-2">
                      <input 
                        type="number" 
                        value={age} 
                        onChange={(e) => setAge(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && age && parseInt(age) >= 1 && parseInt(age) <= 120) {
                            setStep(2);
                          }
                        }}
                        placeholder="Ex: 25"
                        className="w-full text-xl md:text-2xl p-5 md:p-6 rounded-xl border-2 border-border focus:border-ring focus:ring-0 transition-colors outline-none"
                      />
                    </div>
                    <Button 
                      onClick={() => setStep(2)} 
                      disabled={!age || parseInt(age) < 1 || parseInt(age) > 120}
                      className="mt-4 w-full h-14 text-lg"
                    >
                      Continuer
                    </Button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
                    <span className="text-sm font-bold text-accent uppercase tracking-wider">Question 2 / 3</span>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary">Quel est votre poids (en kg) ?</h3>
                    <div className="flex flex-col gap-2">
                      <input 
                        type="number" 
                        value={weight} 
                        onChange={(e) => setWeight(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && weight && parseInt(weight) >= 10) {
                            setStep(3);
                          }
                        }}
                        placeholder="Ex: 65"
                        className="w-full text-xl md:text-2xl p-5 md:p-6 rounded-xl border-2 border-border focus:border-ring focus:ring-0 transition-colors outline-none"
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                      <Button variant="outline" onClick={() => setStep(1)} className="w-full sm:w-1/3 h-14 text-lg">Retour</Button>
                      <Button onClick={() => setStep(3)} disabled={!weight || parseInt(weight) < 10} className="w-full sm:w-2/3 h-14 text-lg">Continuer</Button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-5">
                    <span className="text-sm font-bold text-accent uppercase tracking-wider">Question 3 / 3</span>
                    
                    <div className="flex flex-col gap-5">
                      <div>
                        <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-3">Sexe</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <button 
                            onClick={() => setGender("femme")}
                            className={`p-4 md:p-5 rounded-xl border-2 font-bold text-lg transition-colors ${gender === "femme" ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50 text-foreground"}`}
                          >
                            Femme
                          </button>
                          <button 
                            onClick={() => setGender("homme")}
                            className={`p-4 md:p-5 rounded-xl border-2 font-bold text-lg transition-colors ${gender === "homme" ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50 text-foreground"}`}
                          >
                            Homme
                          </button>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-border/50">
                        <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-3">Dernier don</h3>
                        <label className="flex items-center gap-4 p-4 md:p-5 rounded-xl border-2 border-border cursor-pointer hover:border-accent/50 transition-colors mb-4">
                          <input 
                            type="checkbox" 
                            checked={neverDonated} 
                            onChange={(e) => {
                              setNeverDonated(e.target.checked);
                              if (e.target.checked) setLastDonation("");
                            }}
                            className="w-6 h-6 rounded accent-accent"
                          />
                          <span className="font-bold text-lg">Je n'ai jamais donné</span>
                        </label>

                        {!neverDonated && (
                          <input 
                            type="date" 
                            value={lastDonation} 
                            onChange={(e) => setLastDonation(e.target.value)}
                            max={new Date().toISOString().split("T")[0]}
                            className="w-full text-lg md:text-xl p-4 md:p-5 rounded-xl border-2 border-border focus:border-ring focus:ring-0 transition-colors outline-none"
                          />
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 mt-2">
                      <Button variant="outline" onClick={() => setStep(2)} className="w-full sm:w-1/3 h-14 text-lg">Retour</Button>
                      <Button onClick={calculateEligibility} disabled={!gender || (!neverDonated && !lastDonation)} className="w-full sm:w-2/3 h-14 text-lg">Voir mon résultat</Button>
                    </div>
                  </motion.div>
                )}

                {step === "result" && (
                  <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center gap-6 py-4">
                    
                    {result === "eligible" && (
                      <>
                        <div className="w-20 h-20 rounded-full bg-succes/20 text-succes flex items-center justify-center">
                          <CheckCircle2 className="w-10 h-10" />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-primary">Vous êtes potentiellement éligible !</h3>
                        <p className="text-foreground/80 bg-succes/5 p-5 rounded-xl border border-succes/20 text-lg">
                          Selon vos réponses, vous remplissez les critères de base pour donner votre sang.
                        </p>
                        <Button onClick={scrollToCenters} className="w-full mt-4 gap-2 h-14 text-lg">
                          Trouver un centre <ArrowRight className="w-5 h-5" />
                        </Button>
                      </>
                    )}

                    {result === "age" && (
                      <>
                        <div className="w-20 h-20 rounded-full bg-erreur/10 text-erreur flex items-center justify-center">
                          <AlertCircle className="w-10 h-10" />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-primary">Le don n'est pas possible pour l'instant</h3>
                        <p className="text-foreground/80 bg-erreur/5 p-5 rounded-xl border border-erreur/20 text-lg">
                          Critère bloquant : <strong>Âge</strong>. Le don de sang est ouvert uniquement aux personnes de 18 à 65 ans révolus. Ce n'est pas encore ou plus votre cas.
                        </p>
                      </>
                    )}

                    {result === "weight" && (
                      <>
                        <div className="w-20 h-20 rounded-full bg-erreur/10 text-erreur flex items-center justify-center">
                          <AlertCircle className="w-10 h-10" />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-primary">Le don n'est pas possible pour l'instant</h3>
                        <p className="text-foreground/80 bg-erreur/5 p-5 rounded-xl border border-erreur/20 text-lg">
                          Critère bloquant : <strong>Poids minimum</strong>. Un poids de 50 kg est requis pour donner son sang, pour votre propre sécurité et prévenir tout malaise.
                        </p>
                      </>
                    )}

                    {result === "delay" && nextDonationDate && (
                      <>
                        <div className="w-20 h-20 rounded-full bg-attention/10 text-attention flex items-center justify-center">
                          <AlertCircle className="w-10 h-10" />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-primary">Un peu de patience</h3>
                        <p className="text-foreground/80 bg-attention/5 p-5 rounded-xl border border-attention/20 text-lg">
                          Critère bloquant : <strong>Délai post-don</strong>. Vous pourrez donner à nouveau à partir du <strong>{nextDonationDate.toLocaleDateString('fr-FR')}</strong>. Ce délai est vital pour permettre à votre corps de reconstituer ses réserves.
                        </p>
                      </>
                    )}

                    <div className="w-full flex justify-center mt-6">
                      <Button variant="ghost" onClick={reset} className="text-base gap-2 text-foreground/70 h-12 px-6 hover:bg-black/5 rounded-full">
                        <RotateCcw className="w-5 h-5" /> Recommencer le test
                      </Button>
                    </div>

                  </motion.div>
                )}

              </AnimatePresence>
            </div>
            
            {/* Disclaimer constant in footer of card */}
            <div className="bg-neutre/10 p-5 md:p-6 border-t border-border/40 flex items-start gap-4">
              <div className="text-info shrink-0 mt-1">
                <AlertCircle className="w-6 h-6" />
              </div>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed font-medium">
                <strong>Attention : ce test n'est pas un diagnostic médical.</strong> C'est un outil purement indicatif basé sur les conditions générales. Seul l'entretien avec un professionnel de santé le jour J validera votre aptitude.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
