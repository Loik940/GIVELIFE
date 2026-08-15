import { MapPin, ChevronRight, CheckCircle2, Clock } from "lucide-react";
import type { BloodCenter } from "../../data/centres";

interface CenterCardProps {
  center: BloodCenter;
  isActive: boolean;
  onClick: () => void;
  onViewDetails: () => void;
}

export function CenterCard({ center, isActive, onClick, onViewDetails }: CenterCardProps) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-2xl p-5 md:p-6 border text-left cursor-pointer transition-all shadow-sm group hover:shadow-md ${isActive ? 'border-accent ring-1 ring-accent bg-accent/5' : 'border-border/60 hover:border-accent/50'}`}
    >
      <div className="flex items-start justify-between gap-4">
        
        {/* Main Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-succes/10 text-succes">
              <CheckCircle2 className="w-3.5 h-3.5" /> Ouvert aujourd'hui
            </span>
            {center.rendezVous && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-attention/10 text-attention">
                <Clock className="w-3.5 h-3.5" /> RDV Requis
              </span>
            )}
          </div>
          
          <h3 className="font-bold text-lg md:text-xl text-primary leading-tight truncate mb-1">
            {center.nom}
          </h3>
          <p className="flex items-center gap-2 text-foreground/70 font-medium text-base truncate">
            <MapPin className="w-4 h-4 shrink-0" /> {center.ville}, {center.departement}
          </p>
        </div>

        {/* Action Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); onViewDetails(); }}
          className={`shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-colors border ${isActive ? 'bg-accent text-white border-accent' : 'bg-creme text-primary border-border group-hover:bg-accent group-hover:text-white group-hover:border-accent'}`}
          aria-label={`Voir les détails de ${center.nom}`}
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

      </div>
    </div>
  );
}
