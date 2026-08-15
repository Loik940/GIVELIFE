/**
 * Section "État des réserves" (Illustratif).
 * Affiche les niveaux de stock sanguin par groupe sanguin sous forme de jauges colorées.
 * Sert à informer et créer un sentiment d'urgence ciblée.
 */
import { SectionLabel } from "../components/ui/SectionLabel";
import { AlertCircle, CheckCircle2, Droplet, TrendingDown } from "lucide-react";

const reservesData = [
  { group: "O+", status: "Bon" },
  { group: "O-", status: "Critique" },
  { group: "A+", status: "Normal" },
  { group: "A-", status: "Normal" },
  { group: "B+", status: "Bon" },
  { group: "B-", status: "Critique" },
  { group: "AB+", status: "Bon" },
  { group: "AB-", status: "Normal" }
];

export function ReservesSection() {
  
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Bon":
        return { colorClass: "text-succes bg-succes/10 border-succes/20", icon: <CheckCircle2 className="w-5 h-5" /> };
      case "Critique":
        return { colorClass: "text-erreur bg-erreur/10 border-erreur/20", icon: <AlertCircle className="w-5 h-5" /> };
      case "Normal":
      default:
        return { colorClass: "text-attention bg-attention/10 border-attention/20", icon: <TrendingDown className="w-5 h-5" /> };
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white border-t border-border/40" id="reserves">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center gap-6 mb-12 md:mb-16">
          <SectionLabel>L'état des réserves</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Les réserves aujourd'hui
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl leading-relaxed">
            Les réserves de sang ont une durée de vie limitée (42 jours pour les globules rouges). Quel que soit votre groupe, votre don est toujours précieux.
          </p>
          
          <div className="flex items-start gap-4 bg-neutre/5 p-5 rounded-2xl border border-border mt-4 text-left max-w-2xl">
            <AlertCircle className="w-6 h-6 text-info shrink-0 mt-0.5" />
            <p className="text-base text-foreground/80 leading-relaxed font-medium">
              <strong>Exemple illustratif à titre indicatif</strong> — Ce tableau est mis à jour manuellement et n'est pas connecté aux données en temps réel. Les besoins en sang sont cependant toujours permanents.
            </p>
          </div>
        </div>

        {/* Mobile: 1 col, Tablet: 2/3 cols, Desktop: 4 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {reservesData.map((item) => {
            const style = getStatusStyle(item.status);
            return (
              <div key={item.group} className="bg-creme p-6 md:p-8 rounded-[2rem] border border-border/50 shadow-sm flex flex-col gap-4 md:gap-6 hover:border-border transition-colors">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-1">
                    <Droplet className="w-6 h-6 text-accent fill-accent/20" />
                    <span className="text-4xl md:text-5xl font-serif font-bold text-primary tracking-tight">{item.group}</span>
                  </div>
                </div>
                <div className="flex items-center mt-auto">
                  <span className={`inline-flex items-center gap-2 text-sm md:text-base font-bold uppercase tracking-wider px-4 py-2 rounded-xl border ${style.colorClass}`}>
                    {style.icon}
                    {item.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
