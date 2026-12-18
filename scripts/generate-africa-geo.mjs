// scripts/generate-africa-geo.mjs
// Génère src/components/landing/v2/africaGeo.ts depuis Natural Earth 110m.
// À relancer si on veut régénérer (par ex. ajouter des villes hubs).

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as topojson from "topojson-client";
import * as d3geo from "d3-geo";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "src", "components", "landing", "v2", "africaGeo.ts");

const MAP_W = 640;
const MAP_H = 700;

// ISO 3166-1 numeric — liste complète des pays africains (Natural Earth)
const AFRICA_IDS = new Set([
  "012","024","204","072","854","108","120","132","140","148","174","178","180",
  "262","818","226","232","748","231","266","270","288","324","624","384","404",
  "426","430","434","450","454","466","478","480","504","508","516","562","566",
  "646","678","686","690","694","706","710","728","729","834","768","788","800",
  "732","894","716"
]);

// Villes hub (coordonnées [lon, lat])
const CITY_COORDS = {
  BF: { name: "Ouagadougou", coord: [-1.5167, 12.3667] },
  CI: { name: "Abidjan",     coord: [-4.03,   5.35   ] },
  SN: { name: "Dakar",       coord: [-17.4467, 14.7167] },
  ML: { name: "Bamako",      coord: [-8.0,    12.65  ] },
  NE: { name: "Niamey",      coord: [2.1167,  13.5167] },
  BJ: { name: "Cotonou",     coord: [2.42,    6.37   ] },
  TG: { name: "Lomé",        coord: [1.22,    6.13   ] },
  GH: { name: "Accra",       coord: [-0.2,    5.6    ] }
};

// Pays UEMOA+ (pour le cadrage "Afrique de l'Ouest")
const WEST_IDS = ["686","466","562","854","384","288","768","204","324","624"];

const worldPath = join(__dirname, "..", "node_modules", "world-atlas", "countries-110m.json");
const world = JSON.parse(readFileSync(worldPath, "utf8"));
const allCountries = topojson.feature(world, world.objects.countries).features;
const africa = allCountries.filter((c) => AFRICA_IDS.has(String(c.id)));

const fc = { type: "FeatureCollection", features: africa };

const projection = d3geo.geoNaturalEarth1();
projection.fitSize([MAP_W, MAP_H], fc);
const pathGen = d3geo.geoPath(projection);

const graticule = d3geo.geoGraticule().step([15, 15])();
const graticulePath = pathGen(graticule) || "";

const countries = africa.map((f) => {
  const d = pathGen(f) || "";
  const c = d3geo.geoPath(projection).centroid(f);
  return {
    id: String(f.id),
    name: f.properties.name,
    d,
    cx: Number(c[0].toFixed(1)),
    cy: Number(c[1].toFixed(1))
  };
});

const CITIES = {};
for (const [code, { name, coord }] of Object.entries(CITY_COORDS)) {
  const p = projection(coord);
  CITIES[code] = { name, x: Number(p[0].toFixed(1)), y: Number(p[1].toFixed(1)) };
}

const westFeatures = africa.filter((c) => WEST_IDS.includes(String(c.id)));
const westFc = { type: "FeatureCollection", features: westFeatures };
const [[x0, y0], [x1, y1]] = pathGen.bounds(westFc);
const pad = 28;
const WEST_AFRICA_VIEW = [
  Number((x0 - pad).toFixed(1)),
  Number((y0 - pad).toFixed(1)),
  Number((x1 - x0 + pad * 2).toFixed(1)),
  Number((y1 - y0 + pad * 2).toFixed(1))
];

const out = `// Fichier généré à partir de Natural Earth (domaine public) via world-atlas.
// Projection : Natural Earth 1. Ne pas modifier à la main.
// Régénérer avec : node scripts/generate-africa-geo.mjs

export const MAP_W = ${MAP_W};
export const MAP_H = ${MAP_H};
export const WEST_AFRICA_VIEW = ${JSON.stringify(WEST_AFRICA_VIEW)} as const;
export const GRATICULE = ${JSON.stringify(graticulePath)};
export const CITIES: Record<string, { name: string; x: number; y: number }> = ${JSON.stringify(CITIES)};
export const AFRICA_COUNTRIES: { id: string; name: string; d: string; cx: number; cy: number }[] = ${JSON.stringify(countries)};
`;

writeFileSync(OUT, out, "utf8");
console.log(`✓ Generated ${OUT}`);
console.log(`  Countries: ${countries.length}`);
console.log(`  West Africa view: ${JSON.stringify(WEST_AFRICA_VIEW)}`);
console.log(`  Cities: ${Object.keys(CITIES).length}`);