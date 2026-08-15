/**
 * Section "Centres de collecte" (Répertoire).
 * Affiche la liste des 8 centres de don référencés au Bénin.
 * Inclut un système de filtrage, une vue "Liste" avec fiches détaillées, et une "Carte interactive" Leaflet.
 */
import { useState, useMemo, useEffect } from "react";
import { SectionLabel } from "../components/ui/SectionLabel";
import { centres } from "../data/centres";
import type { BloodCenter } from "../data/centres";
import { CenterCard } from "../components/centers/CenterCard";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { Search, X, ExternalLink } from "lucide-react";
import { Button } from "../components/ui/Button";

const customIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function MapBoundsUpdater({ centers }: { centers: BloodCenter[] }) {
  const map = useMap();
  useEffect(() => {
    if (centers.length > 0) {
      const bounds = L.latLngBounds(centers.map(c => [c.latitude, c.longitude]));
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14, animate: true });
    }
  }, [centers, map]);
  return null;
}

function MapRecenter({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 14, { animate: true });
  }, [center, map]);
  return null;
}

export function CentersSection() {
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [rdvFilter, setRdvFilter] = useState("");
  
  const [activeCenterId, setActiveCenterId] = useState<string | null>(null);
  const [selectedDetails, setSelectedDetails] = useState<BloodCenter | null>(null);
  
  // Mobile Tab State (Liste ou Carte)
  const [mobileTab, setMobileTab] = useState<"liste" | "carte">("liste");

  const cities = Array.from(new Set(centres.map(c => c.ville))).sort();
  const types = Array.from(new Set(centres.flatMap(c => c.typesDeDon))).sort();

  const filteredCenters = useMemo(() => {
    return centres.filter(c => {
      const matchSearch = c.nom.toLowerCase().includes(search.toLowerCase()) || 
                          c.ville.toLowerCase().includes(search.toLowerCase());
      const matchCity = cityFilter ? c.ville === cityFilter : true;
      const matchType = typeFilter ? c.typesDeDon.includes(typeFilter as any) : true;
      const matchRdv = rdvFilter ? (rdvFilter === "oui" ? c.rendezVous : !c.rendezVous) : true;
      
      return matchSearch && matchCity && matchType && matchRdv;
    });
  }, [search, cityFilter, typeFilter, rdvFilter]);

  const activeCenter = centres.find(c => c.id === activeCenterId);

  return (
    <section className="py-16 md:py-24 bg-white relative z-10 isolate" id="centres">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col gap-6 max-w-2xl mb-10 md:mb-12">
          <SectionLabel>Centres de don</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Trouvez un centre près de chez vous
          </h2>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            {centres.length} centres répartis dans tout le pays, avec leurs horaires et modalités d'accueil.
          </p>
        </div>

        {/* Filters Area */}
        <div className="bg-creme p-5 md:p-6 rounded-3xl mb-8 flex flex-col md:flex-row gap-4 items-center border border-border/50">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-foreground/40" />
            <input 
              tabIndex={0}
              type="text" 
              placeholder="Rechercher une ville ou un centre..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-14 pr-4 py-4 rounded-xl border border-border focus:border-ring focus:ring-0 outline-none text-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <select tabIndex={0} value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="w-full sm:w-auto px-4 py-4 rounded-xl border border-border bg-white outline-none text-base font-medium focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent">
              <option value="">Toutes les villes</option>
              {cities.map(city => <option key={city} value={city}>{city}</option>)}
            </select>
            
            <select tabIndex={0} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="w-full sm:w-auto px-4 py-4 rounded-xl border border-border bg-white outline-none text-base font-medium focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent">
              <option value="">Tous les types</option>
              {types.map(type => <option key={type} value={type}>{type}</option>)}
            </select>

            <select tabIndex={0} value={rdvFilter} onChange={(e) => setRdvFilter(e.target.value)} className="w-full sm:w-auto px-4 py-4 rounded-xl border border-border bg-white outline-none text-base font-medium focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent">
              <option value="">Rendez-vous</option>
              <option value="oui">Avec rendez-vous</option>
              <option value="non">Sans rendez-vous</option>
            </select>
          </div>
        </div>

        {/* Mobile Tabs Toggle */}
        <div className="flex lg:hidden bg-creme rounded-xl p-1 mb-6 border border-border/50">
          <button 
            className={`flex-1 py-3 text-center rounded-lg font-bold transition-colors ${mobileTab === "liste" ? "bg-white shadow-sm text-primary" : "text-foreground/60"}`}
            onClick={() => setMobileTab("liste")}
          >
            Liste des centres
          </button>
          <button 
            className={`flex-1 py-3 text-center rounded-lg font-bold transition-colors ${mobileTab === "carte" ? "bg-white shadow-sm text-primary" : "text-foreground/60"}`}
            onClick={() => setMobileTab("carte")}
          >
            Carte interactive
          </button>
        </div>

        {/* Layout Desktop 2 columns / Mobile Toggle */}
        <div className="flex flex-col lg:flex-row gap-8 lg:h-[750px]">
          
          {/* List Column */}
          <div className={`w-full lg:w-2/5 flex-col ${mobileTab === 'carte' ? 'hidden lg:flex' : 'flex'}`}>
            {filteredCenters.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-creme/50 rounded-3xl border border-border border-dashed min-h-[300px]">
                <Search className="w-12 h-12 text-foreground/20 mb-4" />
                <h4 className="text-xl font-bold">Aucun centre trouvé</h4>
                <p className="text-foreground/60 mt-2 text-lg">Aucun centre ne correspond à vos critères. Essayez d'élargir votre recherche.</p>
                <Button variant="outline" className="mt-6 h-12" onClick={() => {setSearch(""); setCityFilter(""); setTypeFilter(""); setRdvFilter("");}}>
                  Réinitialiser les filtres
                </Button>
              </div>
            ) : (
              // Sur mobile, on limite la hauteur pour ne pas avoir un scroll géant avant la carte
              <div className="max-h-[500px] lg:max-h-none lg:flex-1 overflow-y-auto pr-2 flex flex-col gap-5 custom-scrollbar pb-4">
                {filteredCenters.map(center => (
                  <CenterCard 
                    key={center.id} 
                    center={center} 
                    isActive={activeCenterId === center.id}
                    onClick={() => setActiveCenterId(center.id)}
                    onViewDetails={() => setSelectedDetails(center)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Map Column */}
          <div className={`w-full lg:w-3/5 rounded-3xl overflow-hidden border border-border shadow-inner bg-creme/20 relative isolate z-0 h-[450px] lg:h-full ${mobileTab === 'liste' ? 'hidden lg:block' : 'block'}`}>
             <MapContainer 
                center={[9.3077, 2.3158]}
                zoom={6} 
                style={{ height: '100%', width: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0 }}
             >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {filteredCenters.map(center => (
                  <Marker 
                    key={center.id} 
                    position={[center.latitude, center.longitude]}
                    icon={customIcon}
                    eventHandlers={{
                      click: () => setActiveCenterId(center.id),
                    }}
                  >
                    <Popup>
                      <div className="font-sans">
                        <strong className="block mb-1 text-base">{center.nom}</strong>
                        <span className="text-sm">{center.ville}</span>
                        <div className="mt-3">
                          <button onClick={() => setSelectedDetails(center)} className="text-accent text-sm font-bold hover:underline">
                            Voir les détails
                          </button>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}

                {filteredCenters.length > 0 && <MapBoundsUpdater centers={filteredCenters} />}
                {activeCenter && <MapRecenter center={[activeCenter.latitude, activeCenter.longitude]} />}
             </MapContainer>
          </div>

        </div>

      </div>

      {/* Details Modal */}
      {selectedDetails && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedDetails(null)}>
          <div 
            className="bg-white rounded-[2rem] w-full max-w-lg shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto" 
            onClick={e => e.stopPropagation()}
          >
            <div className="bg-primary p-6 md:p-8 text-primary-foreground relative">
              <button 
                onClick={() => setSelectedDetails(null)}
                className="absolute top-6 right-6 text-primary-foreground/60 hover:text-white transition-colors p-2 bg-white/10 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
              <h3 className="text-3xl font-serif font-bold pr-12 leading-tight">{selectedDetails.nom}</h3>
              <p className="opacity-80 mt-2 text-lg">{selectedDetails.ville}, {selectedDetails.departement}</p>
            </div>
            
            <div className="p-6 md:p-8 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <span className="text-xs text-foreground/50 uppercase font-bold tracking-wider">Adresse</span>
                  <p className="mt-1 font-bold text-lg">{selectedDetails.adresse}</p>
                </div>
                <div>
                  <span className="text-xs text-foreground/50 uppercase font-bold tracking-wider">Téléphone</span>
                  <p className="mt-1 font-bold text-lg">{selectedDetails.telephone}</p>
                </div>
                <div>
                  <span className="text-xs text-foreground/50 uppercase font-bold tracking-wider">Horaires</span>
                  <p className="mt-1 font-bold text-lg">{selectedDetails.horaires}</p>
                </div>
                <div>
                  <span className="text-xs text-foreground/50 uppercase font-bold tracking-wider">Rendez-vous</span>
                  <p className="mt-1 font-bold text-lg">{selectedDetails.rendezVous ? "Obligatoire" : "Sans rendez-vous"}</p>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <span className="text-xs text-foreground/50 uppercase font-bold tracking-wider">Types de dons possibles</span>
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedDetails.typesDeDon.map(type => (
                    <span key={type} className="px-4 py-2 bg-creme text-primary rounded-lg text-base font-bold border border-border/50">
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 mt-2 border-t border-border/50">
                <Button className="flex-1 gap-2 h-14 text-lg" onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${selectedDetails.latitude},${selectedDetails.longitude}`)}>
                  Voir l'itinéraire <ExternalLink className="w-5 h-5" />
                </Button>
                <Button variant="outline" onClick={() => setSelectedDetails(null)} className="h-14 text-lg px-8">
                  Fermer
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
