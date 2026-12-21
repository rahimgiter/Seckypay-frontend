export type CoverageStatus = "live" | "phase2" | "explore";

export type Coverage = {
  code: string;
  id: string;
  name: string;
  status: CoverageStatus;
  statusLabel: string;
  hub: string;
  note: string;
};

export const COVERAGE: Coverage[] = [
  {
    code: "BF", id: "854", name: "Burkina Faso",
    status: "live", statusLabel: "Live",
    hub: "Ouagadougou",
    note: "Orange, Moov, Telecel · Wave 2027"
  },
  {
    code: "CI", id: "384", name: "Côte d'Ivoire",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Abidjan",
    note: "Déploiement UEMOA progressif"
  },
  {
    code: "SN", id: "686", name: "Sénégal",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Dakar",
    note: "Déploiement UEMOA progressif"
  },
  {
    code: "ML", id: "466", name: "Mali",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Bamako",
    note: "Déploiement UEMOA progressif"
  },
  {
    code: "NE", id: "562", name: "Niger",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Niamey",
    note: "Déploiement UEMOA progressif"
  },
  {
    code: "BJ", id: "204", name: "Bénin",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Cotonou",
    note: "Déploiement UEMOA progressif"
  },
  {
    code: "TG", id: "768", name: "Togo",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Lomé",
    note: "Déploiement UEMOA progressif"
  },
  {
    code: "GH", id: "288", name: "Ghana",
    status: "explore", statusLabel: "Exploration",
    hub: "Accra",
    note: "Étude de marché en cours"
  }
];

export type Operator = {
  name: string;
  logo: string;
  status: string;
  live: boolean;
  note: string;
};

export const OPERATORS: Operator[] = [
  {
    name: "Orange Money",
    logo: "/logos/operators/logo_orange.jpg",
    status: "Intégré · Live BF",
    live: true,
    note: "Encaissement & décaissement"
  },
  {
    name: "Moov Money",
    logo: "/logos/operators/logo_moov.png",
    status: "Intégré · Live BF",
    live: true,
    note: "Encaissement & décaissement"
  },
  {
    name: "Telecel Money",
    logo: "/logos/operators/logo_telecel.jpg",
    status: "Intégré · Live BF",
    live: true,
    note: "Encaissement & décaissement"
  },
  {
    name: "Wave",
    logo: "/logos/operators/logo_wave.png",
    status: "Prévu · 2027",
    live: false,
    note: "Ouverture planifiée"
  },
  {
    name: "Carte bancaire",
    logo: "/logos/operators/logo_cards.svg",
    status: "En cours",
    live: false,
    note: "Visa / Mastercard via acquereur partenaire"
  }
];