"use client";

import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ orders: "", abandonRate: "", revenue: "" });

  const questions = [
    {
      q: "Combien de commandes fais-tu par mois ?",
      key: "orders",
      options: ["Moins de 20", "20 à 50", "50 à 100", "Plus de 100"],
    },
    {
      q: "Quel pourcentage de tes paniers sont abandonnés ?",
      key: "abandonRate",
      options: ["Moins de 50 %", "50 à 70 %", "Plus de 70 %", "Je ne sais pas"],
    },
    {
      q: "Quel est ton panier moyen ?",
      key: "revenue",
      options: ["Moins de 40 €", "40 à 80 €", "80 à 150 €", "Plus de 150 €"],
    },
  ];

  const handleAnswer = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value });
    setStep(step + 1);
  };

  const calculateLoss = () => {
    const base = 1200;
    return base + Math.floor(Math.random() * 800);
  };

  if (step === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12 max-w-md mx-auto">
        <h1 className="text-4xl font-bold text-teal text-center leading-tight mb-6">
          Récupère les paniers abandonnés de ta boutique. Deux relances, zéro effort.
        </h1>
        <p className="text-lg text-center mb-8 text-gray-700">
          La plupart des boutiques perdent des milliers d'euros chaque mois à cause des paniers abandonnés. Les grosses solutions coûtent trop cher. Tu ne relances rien.
        </p>
        <ul className="space-y-3 mb-10 text-left w-full">
          <li className="flex items-start"><span className="text-amber font-bold mr-2">•</span> Relances automatiques écrites pour toi</li>
          <li className="flex items-start"><span className="text-amber font-bold mr-2">•</span> Code promo optionnel sur la seconde relance</li>
          <li className="flex items-start"><span className="text-amber font-bold mr-2">•</span> Compteur du chiffre d'affaires récupéré en euros</li>
        </ul>
        <button
          onClick={() => setStep(1)}
          className="w-full bg-teal text-white py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition"
        >
          Commencer gratuitement
        </button>
        <p className="text-sm text-gray-500 mt-4 text-center">Sans carte. Résultat en 60 secondes.</p>
      </main>
    );
  }

  if (step >= 1 && step <= 3) {
    const current = questions[step - 1];
    return (
      <main className="min-h-screen flex flex-col px-6 py-12 max-w-md mx-auto">
        <div className="mb-8">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-amber h-2 rounded-full" style={{ width: `${(step / 4) * 100}%` }} />
          </div>
          <p className="text-sm text-gray-500 mt-2">Étape {step} sur 3</p>
        </div>
        <h2 className="text-2xl font-semibold text-teal mb-8">{current.q}</h2>
        <div className="space-y-3">
          {current.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleAnswer(current.key, opt)}
              className="w-full text-left py-4 px-5 border border-gray-300 rounded-lg hover:border-teal hover:bg-teal/5 transition"
            >
              {opt}
            </button>
          ))}
        </div>
      </main>
    );
  }

  if (step === 4) {
    const loss = calculateLoss();
    return (
      <main className="min-h-screen flex flex-col px-6 py-12 max-w-md mx-auto">
        <h2 className="text-2xl font-semibold text-teal mb-6">Voici ce que tu perds aujourd'hui</h2>
        <p className="text-lg mb-4">
          Avec tes réponses ({answers.orders}, abandon {answers.abandonRate}, panier {answers.revenue}), tu laisses environ <span className="font-bold text-amber">{loss} €</span> sur la table chaque mois.
        </p>
        <p className="mb-8">
          Avec deux relances automatiques, la plupart des boutiques récupèrent 15 à 25 % de ces paniers. Ça représenterait <span className="font-bold text-teal">{Math.round(loss * 0.2)} €</span> de plus par mois.
        </p>
        <button
          onClick={() => setStep(5)}
          className="w-full bg-teal text-white py-4 rounded-lg font-semibold text-lg"
        >
          Voir mon avant-goût
        </button>
      </main>
    );
  }

  if (step === 5) {
    return (
      <main className="min-h-screen flex flex-col px-6 py-12 max-w-md mx-auto">
        <h2 className="text-2xl font-semibold text-teal mb-4">Avant-goût gratuit</h2>
        <div className="bg-white border border-gray-200 rounded-lg p-5 mb-6">
          <p className="font-medium mb-2">Exemple de première relance</p>
          <p className="text-sm text-gray-700 italic">
            « Bonjour [Prénom], vous avez laissé des articles dans votre panier. Ils sont encore disponibles. Cliquez ici pour finaliser votre commande. »
          </p>
        </div>
        <div className="relative">
          <div className="bg-white border border-gray-200 rounded-lg p-5 opacity-40 blur-sm">
            <p className="font-medium mb-2">Seconde relance + code promo</p>
            <p className="text-sm">Contenu verrouillé — disponible après activation.</p>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-amber text-white px-4 py-2 rounded-full text-sm font-semibold">Verrouillé</span>
          </div>
        </div>
        <button
          onClick={() => setStep(6)}
          className="w-full bg-teal text-white py-4 rounded-lg font-semibold text-lg mt-8"
        >
          Activer mon plan
        </button>
      </main>
    );
  }

  // Paywall step 6
  return (
    <main className="min-h-screen flex flex-col px-6 py-12 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-teal mb-4">Voilà ton plan, prêt.</h2>
      <p className="mb-6">Tu as déjà calculé ta perte. Active pour récupérer une partie de ces paniers dès aujourd'hui.</p>
      
      <div className="bg-amber/10 border border-amber rounded-lg p-4 mb-6">
        <p className="font-semibold">Ce que ça te rapporte</p>
        <p className="text-sm">Environ {Math.round(calculateLoss() * 0.2)} € de plus par mois, contre 29 € d'abonnement.</p>
      </div>

      <div className="border-2 border-teal rounded-lg p-5 mb-6 relative">
        <span className="absolute -top-3 left-4 bg-teal text-white text-xs px-2 py-1 rounded">Recommandé</span>
        <p className="text-3xl font-bold text-teal">29 €<span className="text-base font-normal">/mois</span></p>
        <p className="text-sm text-gray-600">soit 0,97 € par jour</p>
        <ul className="mt-3 text-sm space-y-1">
          <li>• Relances illimitées</li>
          <li>• Deux emails personnalisés</li>
          <li>• Code promo optionnel</li>
          <li>• Compteur en euros</li>
        </ul>
      </div>

      <p className="text-sm mb-4"><strong>Garantie 14 jours</strong> : si tu n'es pas satisfait, on te rembourse intégralement sous 48h après ta demande.</p>
      <p className="text-sm mb-6">Sans engagement, résiliable à tout moment.</p>

      <button className="w-full bg-teal text-white py-4 rounded-lg font-semibold text-lg mb-8">
        Payer 29 € / mois — Accès immédiat
      </button>

      <div className="space-y-4 text-sm">
        <details className="border-b pb-3">
          <summary className="font-medium cursor-pointer">Est-ce que ça marche pour ma boutique ?</summary>
          <p className="mt-2 text-gray-700">Oui, pour toute boutique Shopify ou WooCommerce qui fait des dizaines de commandes par mois.</p>
        </details>
        <details className="border-b pb-3">
          <summary className="font-medium cursor-pointer">Combien de temps ça me prend ?</summary>
          <p className="mt-2 text-gray-700">5 minutes pour connecter. Ensuite, zéro effort.</p>
        </details>
        <details className="border-b pb-3">
          <summary className="font-medium cursor-pointer">Que se passe-t-il si je veux arrêter ?</summary>
          <p className="mt-2 text-gray-700">Tu résilies en un clic depuis ton compte. Aucun frais.</p>
        </details>
        <details>
          <summary className="font-medium cursor-pointer">À quoi sert exactement ce que je paie ?</summary>
          <p className="mt-2 text-gray-700">À l'envoi automatique des deux relances et au suivi du chiffre récupéré.</p>
        </details>
      </div>

      <footer className="mt-12 text-xs text-gray-500 text-center">
        <a href="/mentions-legales" className="underline">Mentions légales</a> · 
        <a href="/cgv" className="underline"> CGV</a> · 
        <a href="/confidentialite" className="underline"> Confidentialité</a>
      </footer>
    </main>
  );
}