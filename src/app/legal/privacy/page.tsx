import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-secky-blue-600 hover:underline mb-8">
          <ArrowLeft size={16} /> Retour &#224; l&apos;accueil
        </Link>

        <h1 className="text-3xl md:text-5xl font-extrabold text-secky-blue-900 mb-4">Politique de confidentialit&#233;</h1>
        <p className="text-sm text-neutral-500 font-medium mb-12">Derni&#232;re mise &#224; jour : 19 d&#233;cembre 2026</p>

        <div className="prose prose-slate max-w-none text-neutral-600 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">1. Responsable de traitement</h2>
            <p>Le responsable de traitement est <strong>Secky Tech SARL</strong>, dont le si&#232;ge social est situ&#233; &#224; <strong>Ouagadougou, Burkina Faso</strong>.</p>
            <p>Pour toute question relative &#224; vos donn&#233;es personnelles, vous pouvez contacter notre d&#233;l&#233;gu&#233; &#224; la protection des donn&#233;es &#224; l&apos;adresse : <strong>dpo@seckytech.com</strong>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">2. Donn&#233;es collect&#233;es</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Identit&#233;</strong> : nom complet, email professionnel, t&#233;l&#233;phone.</li>
              <li><strong>V&#233;rification d&apos;identit&#233; (KYC/KYB)</strong> : pi&#232;ce d&apos;identit&#233; (CNIB, passeport, permis), RCCM, IFU, b&#233;n&#233;ficiaires effectifs, documents business plan et captures d&apos;&#233;cran pour les startups.</li>
              <li><strong>Transactions</strong> : montants, devises, r&#233;f&#233;rences, num&#233;ros de t&#233;l&#233;phone des payeurs, statuts de r&#232;glement, donn&#233;es li&#233;es aux paiements par carte (derniers 4 chiffres, r&#233;seau, statut 3-D Secure).</li>
              <li><strong>Compte</strong> : identifiants, journaux API, webhooks, cl&#233;s (chiffr&#233;es).</li>
              <li><strong>Techniques</strong> : adresse IP, journaux de connexion, appareil, pr&#233;f&#233;rences de notification.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">3. Finalit&#233;s et base l&#233;gale</h2>
            <p>Vos donn&#233;es sont utilis&#233;es pour :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Fournir le service d&apos;encaissement, de d&#233;caissement et de retrait.</li>
              <li>Assurer la s&#233;curit&#233; de votre compte (v&#233;rification par email, 2FA).</li>
              <li>Respecter nos obligations l&#233;gales et comptables (SYSCOHADA).</li>
              <li>G&#233;rer les dossiers KYC/KYB et la conformit&#233; (anti-fraude, sanctions, PPE/PEP).</li>
              <li>Am&#233;liorer le service et vous informer des &#233;volutions significatives.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">4. Partage des donn&#233;es</h2>
            <p>Vos donn&#233;es ne sont jamais vendues &#224; des tiers. Elles sont partag&#233;es uniquement avec :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Les op&#233;rateurs partenaires</strong> : Orange Money, Moov Money, Telecel Money (live au Burkina Faso) et Wave (pr&#233;vu 2027), dans le cadre strict de l&apos;ex&#233;cution des transactions.</li>
              <li><strong>Les acqu&#233;reurs de cartes bancaires</strong> : partenaires agr&#233;&#233;s pour l&apos;acceptation Visa / Mastercard, dans le cadre strict de l&apos;ex&#233;cution des transactions.</li>
              <li><strong>Les prestataires techniques</strong> : h&#233;bergement, envoi d&apos;emails transactionnels, analyse de s&#233;curit&#233;.</li>
              <li><strong>Les autorit&#233;s comp&#233;tentes</strong> : lorsque la loi l&apos;exige.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">5. Dur&#233;es de conservation</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Compte actif</strong> : conservation pendant toute la dur&#233;e de la relation contractuelle.</li>
              <li><strong>Documents KYC/KYB</strong> : 5 ans apr&#232;s la fin de la relation, conform&#233;ment aux obligations l&#233;gales.</li>
              <li><strong>Transactions</strong> : 10 ans pour la comptabilit&#233; et la tra&#231;abilit&#233;.</li>
              <li><strong>Journaux techniques</strong> : 12 mois glissants.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">6. S&#233;curit&#233;</h2>
            <p>Nous mettons en &#339;uvre des mesures de s&#233;curit&#233; de niveau bancaire : chiffrement des communications (TLS), chiffrement des secrets, masquage des num&#233;ros de t&#233;l&#233;phone dans les logs, s&#233;paration stricte des environnements Sandbox et Production, authentification renforc&#233;e (2FA) pour les op&#233;rations sensibles, validation &#224; deux personnes (maker-checker) selon le risque, et conformit&#233; PCI-DSS via nos partenaires acqu&#233;reurs pour les cartes bancaires.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">7. Vos droits</h2>
            <p>Conform&#233;ment aux r&#233;glementations en vigueur, vous disposez des droits suivants : acc&#232;s, rectification, effacement, limitation, opposition, portabilit&#233;. Pour exercer ces droits, contactez-nous &#224; <strong>dpo@seckytech.com</strong>.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">8. Notifications et communications</h2>
            <p><strong>Toutes les notifications SeckyPay sont envoy&#233;es par email.</strong> Cela inclut les codes de v&#233;rification, les confirmations de transaction, les alertes de s&#233;curit&#233; et les messages li&#233;s au compte. Aucun SMS ni message WhatsApp n&apos;est utilis&#233; pour les notifications syst&#232;me. Vous pouvez g&#233;rer vos pr&#233;f&#233;rences de notification dans la section <strong>Param&#232;tres</strong> de votre espace marchand.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secky-blue-900 mb-3">9. Cookies et modifications</h2>
            <p>Le site utilise des cookies techniques strictement n&#233;cessaires au fonctionnement (session, pr&#233;f&#233;rences de th&#232;me). Aucun cookie publicitaire n&apos;est d&#233;pos&#233; sans votre consentement. Cette politique peut &#234;tre mise &#224; jour pour refl&#233;ter des &#233;volutions l&#233;gales ou techniques. Les utilisateurs sont inform&#233;s par email des modifications significatives.</p>
          </section>
        </div>
      </div>
    </div>
  );
}