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
    note: "Hub principal · 3 réseaux intégrés (Orange, Moov, Telecel). Wave prévu en 2027."
  },
  {
    code: "CI", id: "384", name: "Côte d'Ivoire",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Abidjan",
    note: "Déploiement UEMOA progressif après contractualisation."
  },
  {
    code: "SN", id: "686", name: "Sénégal",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Dakar",
    note: "Déploiement UEMOA progressif après contractualisation."
  },
  {
    code: "ML", id: "466", name: "Mali",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Bamako",
    note: "Déploiement UEMOA progressif après contractualisation."
  },
  {
    code: "NE", id: "562", name: "Niger",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Niamey",
    note: "Déploiement UEMOA progressif après contractualisation."
  },
  {
    code: "BJ", id: "204", name: "Bénin",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Cotonou",
    note: "Déploiement UEMOA progressif après contractualisation."
  },
  {
    code: "TG", id: "768", name: "Togo",
    status: "phase2", statusLabel: "Phase 2 · 2027+",
    hub: "Lomé",
    note: "Déploiement UEMOA progressif après contractualisation."
  },
  {
    code: "GH", id: "288", name: "Ghana",
    status: "explore", statusLabel: "Exploration",
    hub: "Accra",
    note: "Étude de marché en cours, hors UEMOA."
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
    note: "Encaissement & décaissement opérationnels"
  },
  {
    name: "Moov Money",
    logo: "/logos/operators/logo_moov.png",
    status: "Intégré · Live BF",
    live: true,
    note: "Encaissement & décaissement opérationnels"
  },
  {
    name: "Telecel Money",
    logo: "/logos/operators/logo_telecel.jpg",
    status: "Intégré · Live BF",
    live: true,
    note: "Encaissement & décaissement opérationnels"
  },
  {
    name: "Wave",
    logo: "/logos/operators/logo_wave.png",
    status: "Prévu · 2027",
    live: false,
    note: "Ouverture planifiée après validation"
  }
];