import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-8">
          <ArrowLeft size={16} /> Retour &#224; l&apos;accueil
        </Link>

        <h1 className="text-3xl md:text-5xl font-extrabold text-secky-blue-900 mb-4">Conditions d&apos;utilisation</h1>
        <p className="text-sm text-neutral-500 font-medium mb-12">Derni&#232;re mise &#224; jour : 19 d&#233;cembre 2026</p>

        <div className="prose prose-slate max-w-none text-neutral-600 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">1. Objet et &#233;diteur</h2>
            <p>Les pr&#233;sentes conditions g&#233;n&#233;rales d&apos;utilisation (CGU) ont pour objet l&apos;encadrement juridique de l&apos;utilisation de la plateforme <strong>SeckyPay</strong>, &#233;dit&#233;e par <strong>Secky Tech SARL</strong>, dont le si&#232;ge social est situ&#233; &#224; Ouagadougou, Burkina Faso.</p>
            <p>SeckyPay est une <strong>plateforme technologique d&apos;orchestration, d&apos;int&#233;gration et de distribution d&apos;API de paiement</strong>. Elle expose une API unifi&#233;e aux marchands, applications et d&#233;veloppeurs, puis traduit leurs demandes vers les connecteurs des op&#233;rateurs et prestataires de paiement partenaires.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">2. R&#244;le et p&#233;rim&#232;tre de SeckyPay</h2>
            <p>Sauf autorisation et mod&#232;le contractuel distincts, SeckyPay n&apos;est <strong>ni une banque, ni un &#233;tablissement de monnaie &#233;lectronique, ni un op&#233;rateur t&#233;l&#233;com</strong>. SeckyPay ne conserve pas les fonds pour son propre compte et n&apos;&#233;met pas de monnaie &#233;lectronique.</p>
            <p>SeckyPay agit en tant qu&apos;<strong>interm&#233;diaire technique</strong>. Les transactions sont directement trait&#233;es par les op&#233;rateurs de paiement partenaires. Secky Tech ne saurait &#234;tre tenu responsable des indisponibilit&#233;s des r&#233;seaux des op&#233;rateurs.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">3. Acc&#232;s au service</h2>
            <p>L&apos;acc&#232;s &#224; la plateforme est r&#233;serv&#233; aux <strong>professionnels</strong> ayant cr&#233;&#233; un compte et dont le dossier a &#233;t&#233; valid&#233; par l&apos;&#233;quipe Secky Tech. Deux parcours d&apos;examen existent :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Entreprise / Marchand (KYB)</strong> : structure immatricul&#233;e, dossier complet (RCCM, IFU, repr&#233;sentant l&#233;gal, b&#233;n&#233;ficiaires effectifs).</li>
              <li><strong>Startup / D&#233;veloppeur (Sandbox)</strong> : projet early-stage, dossier examin&#233; sur pi&#232;ce (pi&#232;ce d&apos;identit&#233;, description, captures, business plan). Aucun document juridique n&apos;est requis, mais une revue individuelle manuelle est obligatoire avant production.</li>
            </ul>
            <p className="mt-2">L&apos;acc&#232;s &#224; la Sandbox ne vaut pas autorisation de production. La mise en production suit une revue individuelle obligatoire.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">4. Compte et s&#233;curit&#233;</h2>
            <p>L&apos;utilisateur s&apos;engage &#224; fournir des informations exactes et &#224; maintenir la confidentialit&#233; de ses identifiants. Les environnements <strong>Sandbox et Production sont strictement s&#233;par&#233;s</strong> : cl&#233;s API, webhooks, limites et identifiants ne sont jamais partag&#233;s entre environnements.</p>
            <p>Toutes les notifications SeckyPay (code de v&#233;rification, confirmation de transaction, alertes de s&#233;curit&#233;) sont envoy&#233;es par <strong>email</strong>. Aucun SMS ni message WhatsApp n&apos;est utilis&#233; pour les notifications syst&#232;me.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">5. Transactions et flux</h2>
            <p>La plateforme couvre trois flux : <strong>Collect</strong> (encaissement), <strong>Payout</strong> (d&#233;caissement) et <strong>Withdrawal</strong> (retrait marchand). Chaque paiement est confirm&#233; c&#244;t&#233; serveur par webhook sign&#233; et v&#233;rification de statut. Le statut n&apos;est jamais d&#233;duit d&apos;une simple redirection navigateur. L&apos;idempotence garantit l&apos;absence de double cr&#233;ditation en cas de retry ou timeout.</p>
            <p>Les retraits marchands sont autoris&#233;s <strong>uniquement vers un num&#233;ro Mobile Money v&#233;rifi&#233;</strong> appartenant au marchand ou autoris&#233; selon une proc&#233;dure document&#233;e. Aucun retrait vers un tiers n&apos;est autoris&#233;.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">6. R&#233;seaux partenaires</h2>
            <p>La disponibilit&#233; des r&#233;seaux est progressive et contractuelle. &#192; la date de mise &#224; jour des pr&#233;sentes :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Orange Money</strong>, <strong>Moov Money</strong>, <strong>Telecel Money</strong> : int&#233;gr&#233;s et op&#233;rationnels au Burkina Faso.</li>
              <li><strong>Wave</strong> : ouverture planifi&#233;e pour 2027, apr&#232;s validation contractuelle et technique.</li>
              <li><strong>Cartes bancaires (Visa, Mastercard)</strong> : acceptation en cours de d&#233;ploiement via un acqu&#233;reur partenaire agr&#233;&#233;.</li>
              <li><strong>Extension UEMOA</strong> (C&#244;te d&apos;Ivoire, S&#233;n&#233;gal, Mali, Niger, B&#233;nin, Togo) : phase 2, 2027+.</li>
            </ul>
            <p className="mt-2">Aucun moyen de paiement n&apos;est annonc&#233; disponible sans contrat sign&#233;, acc&#232;s technique, tests et validation op&#233;rationnelle.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">7. Tarification</h2>
            <p>L&apos;utilisation de SeckyPay repose sur un mod&#232;le <strong>sans abonnement</strong> : seules les commissions sur transactions &#233;ligibles s&apos;appliquent. Les frais des op&#233;rateurs partenaires sont pr&#233;lev&#233;s directement par ces derniers. Le d&#233;tail (montant brut, frais partenaires, commission SeckyPay, montant net, statut de r&#232;glement) est disponible sur chaque transaction.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">8. Responsabilit&#233;</h2>
            <p>SeckyPay met en &#339;uvre les moyens n&#233;cessaires &#224; la continuit&#233; et &#224; la s&#233;curit&#233; du service. Secky Tech ne saurait &#234;tre tenu responsable des indisponibilit&#233;s, retards ou d&#233;faillances imputables aux op&#233;rateurs partenaires, aux r&#233;seaux t&#233;l&#233;coms ou &#224; des &#233;v&#233;nements de force majeure.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">9. Protection des donn&#233;es</h2>
            <p>Le traitement des donn&#233;es personnelles est d&#233;crit dans notre <Link href="/legal/privacy" className="text-secky-blue-600 font-bold hover:underline">politique de confidentialit&#233;</Link>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">10. Dur&#233;e, r&#233;siliation et droit applicable</h2>
            <p>Les pr&#233;sentes CGU s&apos;appliquent pendant toute la dur&#233;e d&apos;utilisation du service. Le compte peut &#234;tre suspendu ou r&#233;sili&#233; en cas de manquement, de non-respect des obligations KYC/KYB ou sur d&#233;cision des partenaires. Les pr&#233;sentes CGU sont soumises au <strong>droit burkinab&#232;</strong>. Tout litige sera port&#233; devant les tribunaux comp&#233;tents de <strong>Ouagadougou</strong>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}