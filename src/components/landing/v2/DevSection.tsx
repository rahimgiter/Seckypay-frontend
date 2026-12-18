import { Reveal } from "./Reveal";

const CODE = `POST /v1/collect
Authorization: Bearer sk_live_***
Content-Type: application/json

{
  "amount": 15000,
  "currency": "XOF",
  "channel": "orange_money",
  "reference": "cmd-2026-00123",
  "callback_url": "https://votre-app.com/webhooks/seckypay"
}`;

const POINTS = [
  "Sandbox et production strictement séparés : clés, webhooks, limites, identifiants.",
  "Webhooks signés, rejouables, journalisés. Aucun secret dans les logs.",
  "Statut vérifiable côté serveur via GET /v1/transactions/:id.",
  "Idempotence garantie par référence unique : aucune double créditation en cas de retry ou timeout.",
];

export default function DevSection() {
  return (
    <section id="dev" className="px-5 md:px-6 py-16 md:py-24 bg-secky-blue-900 text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <Reveal>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs font-medium mb-5">
              Developer Experience
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">Conçu pour les développeurs.</h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              Documentation, sandbox, clés, journaux, webhooks et exemples. Un environnement de test complet pour intégrer sans risque.
            </p>
            <ul className="mt-6 space-y-3">
              {POINTS.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm text-white/80 leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secky-cyan-400 flex-shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-2xl bg-[#08142B] border border-white/10 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-status-error" />
              <span className="w-2.5 h-2.5 rounded-full bg-status-warning" />
              <span className="w-2.5 h-2.5 rounded-full bg-status-success" />
              <span className="ml-2 text-xs text-white/40 font-mono">collect.http</span>
            </div>
            <pre className="p-5 text-xs md:text-sm font-mono text-white/90 leading-relaxed overflow-x-auto whitespace-pre">
{CODE}
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}