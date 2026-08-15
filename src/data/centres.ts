export type CenterStatus = "ouvert" | "ferme";
export type DonationType = "Sang total" | "Plasma" | "Plaquettes";

export interface BloodCenter {
  id: string;
  nom: string;
  ville: string;
  departement: string;
  adresse: string;
  latitude: number;
  longitude: number;
  telephone: string;
  horaires: string;
  statut: CenterStatus;
  typesDeDon: DonationType[];
  rendezVous: boolean;
  source: string;
  derniereVerification: string;
}

export const centres: BloodCenter[] = [
  {
    id: "ct-cotonou",
    nom: "Agence Nationale de Transfusion Sanguine (ANTS)",
    ville: "Cotonou",
    departement: "Littoral",
    adresse: "Quartier Haie Vive, Route de l'Aéroport, Cotonou",
    latitude: 6.3601,
    longitude: 2.4089,
    telephone: "+229 21 30 00 00 (À vérifier)",
    horaires: "Lundi au Dimanche : 08h00 - 18h00",
    statut: "ouvert",
    typesDeDon: ["Sang total", "Plasma", "Plaquettes"],
    rendezVous: false,
    source: "Donnée illustrative",
    derniereVerification: "2026-08-15"
  },
  {
    id: "ct-porto",
    nom: "Centre de Transfusion Sanguine de l'Ouémé",
    ville: "Porto-Novo",
    departement: "Ouémé",
    adresse: "Dans l'enceinte du CHUD Ouémé-Plateau, Porto-Novo",
    latitude: 6.4972,
    longitude: 2.6050,
    telephone: "Non renseigné",
    horaires: "Lundi au Samedi : 08h00 - 15h00",
    statut: "ouvert",
    typesDeDon: ["Sang total"],
    rendezVous: true,
    source: "Donnée illustrative",
    derniereVerification: "2026-08-15"
  },
  {
    id: "ct-parakou",
    nom: "Centre de Transfusion Sanguine du Borgou",
    ville: "Parakou",
    departement: "Borgou",
    adresse: "Quartier Titirou, proche du CHUD Borgou, Parakou",
    latitude: 9.3371,
    longitude: 2.6303,
    telephone: "Non renseigné",
    horaires: "Lundi au Vendredi : 08h00 - 16h00",
    statut: "ouvert",
    typesDeDon: ["Sang total", "Plasma"],
    rendezVous: false,
    source: "Donnée illustrative",
    derniereVerification: "2026-08-15"
  },
  {
    id: "ct-abomey",
    nom: "Centre de Transfusion Sanguine du Zou",
    ville: "Abomey",
    departement: "Zou",
    adresse: "Quartier Goho, à proximité du CHD Zou-Collines, Abomey",
    latitude: 7.1828,
    longitude: 1.9912,
    telephone: "Non renseigné",
    horaires: "Lundi au Vendredi : 08h30 - 14h30",
    statut: "ouvert",
    typesDeDon: ["Sang total"],
    rendezVous: true,
    source: "Donnée illustrative",
    derniereVerification: "2026-08-15"
  },
  {
    id: "ct-lokossa",
    nom: "Antenne de Transfusion Sanguine du Mono",
    ville: "Lokossa",
    departement: "Mono",
    adresse: "Enceinte du CHD Mono-Couffo, Lokossa",
    latitude: 6.6346,
    longitude: 1.7167,
    telephone: "Non renseigné",
    horaires: "Lundi au Vendredi : 08h00 - 13h00",
    statut: "ouvert",
    typesDeDon: ["Sang total"],
    rendezVous: false,
    source: "Donnée illustrative",
    derniereVerification: "2026-08-15"
  },
  {
    id: "ct-natitingou",
    nom: "Banque de Sang - CHD Atacora",
    ville: "Natitingou",
    departement: "Atacora",
    adresse: "Centre Hospitalier Départemental de l'Atacora, Natitingou",
    latitude: 10.3042,
    longitude: 1.3796,
    telephone: "Non renseigné",
    horaires: "Lundi au Vendredi : 08h00 - 15h00",
    statut: "ouvert",
    typesDeDon: ["Sang total"],
    rendezVous: false,
    source: "Donnée illustrative",
    derniereVerification: "2026-08-15"
  },
  {
    id: "ct-calavi",
    nom: "Point de collecte - HZ d'Abomey-Calavi",
    ville: "Abomey-Calavi",
    departement: "Atlantique",
    adresse: "Hôpital de Zone d'Abomey-Calavi",
    latitude: 6.4492,
    longitude: 2.3444,
    telephone: "Non renseigné",
    horaires: "Lundi au Jeudi : 08h00 - 12h00",
    statut: "ferme",
    typesDeDon: ["Sang total"],
    rendezVous: true,
    source: "Donnée illustrative",
    derniereVerification: "2026-08-15"
  },
  {
    id: "ct-djougou",
    nom: "Centre de collecte - HZ Djougou",
    ville: "Djougou",
    departement: "Donga",
    adresse: "Hôpital de Zone de Djougou, Quartier Zongo",
    latitude: 9.7085,
    longitude: 1.6660,
    telephone: "Non renseigné",
    horaires: "Mercredi et Vendredi : 09h00 - 14h00",
    statut: "ouvert",
    typesDeDon: ["Sang total"],
    rendezVous: false,
    source: "Donnée illustrative",
    derniereVerification: "2026-08-15"
  }
];
