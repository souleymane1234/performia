import { useState } from 'react'
import './Pricing.css'

type Plan = {
  id: string
  name: string
  price: string
  description: string
  features: string[]
  cta: string
  highlighted?: boolean
}

type FaqItem = {
  question: string
  answer: string
}

const plans: Plan[] = [
  {
    id: 'essentiel',
    name: 'Essentiel',
    price: 'Sur devis',
    description: 'Pour les structures de 20 à 100 collaborateurs.',
    features: [
      'Évaluation multi-critères',
      'Scoring IA de base',
      'Recommandations standard',
      'Formulaire standard secteur',
      'Alertes & notifications',
      'Dashboard DRH',
      'Support email',
    ],
    cta: 'Démarrer',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 'Sur devis',
    description: 'Pour les entreprises de 100 à 500 collaborateurs.',
    features: [
      'Tout le plan Essentiel',
      'Formulaire sur mesure',
      'Benchmark par direction',
      'Indice d\'évolution pluriannuel',
      'Gestion formations + test J+7',
      'Rapport DG mensuel PDF',
      'Support prioritaire',
    ],
    cta: 'Démarrer',
    highlighted: true,
  },
  {
    id: 'strategique',
    name: 'Stratégique',
    price: 'Sur devis',
    description: 'Groupes et grandes entreprises 500+ collaborateurs.',
    features: [
      'Tout le plan Pro',
      'Benchmark multi-secteurs',
      'Prédiction IA avancée',
      'Risque de départ IA',
      'API export vers outils BI',
      'SLA 99.9 % garanti',
      'Account manager dédié',
    ],
    cta: 'Contacter',
  },
]

const faqItems: FaqItem[] = [
  {
    question: 'Combien de temps pour déployer PerformIA ?',
    answer:
      'Le déploiement standard prend 2 à 4 semaines : import de l\'organigramme, paramétrage des formulaires, formation des managers et lancement du premier cycle d\'évaluation.',
  },
  {
    question: 'Nos données sont-elles en sécurité ?',
    answer:
      'Oui. Données chiffrées en transit et au repos, hébergement conforme RGPD, accès par rôles et journalisation des actions sensibles.',
  },
  {
    question: 'Peut-on personnaliser les critères d\'évaluation ?',
    answer:
      'Oui. Formulaires standard par secteur ou sur mesure, pondération des critères, seuils d\'alerte et workflows d\'évaluation configurables par le DRH.',
  },
  {
    question: 'Y a-t-il un engagement de durée ?',
    answer:
      'Sans engagement la première année. Ensuite, facturation mensuelle ou annuelle avec -20 % sur l\'option annuelle.',
  },
]

export function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq((current) => (current === index ? null : index))
  }

  return (
    <section className="pricing" id="tarifs" aria-labelledby="pricing-title">
      <div className="pricing__inner">
        <header className="pricing__header">
          <p className="pricing__eyebrow">Tarifs</p>
          <h2 className="pricing__title" id="pricing-title">
            Une offre pour chaque ambition
          </h2>
          <p className="pricing__subtitle">
            Sans engagement la 1<sup>re</sup> année. Facturation mensuelle ou annuelle
            (-20 %).
          </p>
        </header>

        <ul className="pricing__plans">
          {plans.map((plan) => (
            <li
              key={plan.id}
              className={`pricing__card${plan.highlighted ? ' pricing__card--highlighted' : ''}`}
            >
              {plan.highlighted && (
                <span className="pricing__badge">Le plus populaire</span>
              )}
              <p className="pricing__plan-name">{plan.name}</p>
              <p className="pricing__price">
                {plan.price}
                <span className="pricing__price-period">/ mois</span>
              </p>
              <p className="pricing__plan-desc">{plan.description}</p>
              <hr className="pricing__divider" />
              <ul className="pricing__features">
                {plan.features.map((feature) => (
                  <li key={feature} className="pricing__feature">
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#commencer"
                className={`pricing__cta${plan.highlighted ? ' pricing__cta--primary' : ''}`}
              >
                {plan.cta}
              </a>
            </li>
          ))}
        </ul>

        <div className="pricing__faq">
          <h3 className="pricing__faq-title">Questions fréquentes</h3>
          <ul className="pricing__faq-list">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index
              return (
                <li key={item.question} className="pricing__faq-item">
                  <button
                    type="button"
                    className="pricing__faq-trigger"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <ChevronIcon open={isOpen} />
                  </button>
                  <div
                    className={`pricing__faq-panel${isOpen ? ' pricing__faq-panel--open' : ''}`}
                    hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg
      className="pricing__check"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5.5 9l2.2 2.2L12.5 6.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`pricing__chevron${open ? ' pricing__chevron--open' : ''}`}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 8l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
