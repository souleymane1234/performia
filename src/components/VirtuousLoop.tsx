import './VirtuousLoop.css'

type StepVariant = 'brand' | 'muted' | 'success'

type Step = {
  number: string
  title: string
  description: string
  variant: StepVariant
  loop?: boolean
}

const steps: Step[] = [
  {
    number: '01',
    title: 'Évaluer',
    description:
      'Formulaire multi-critères. Objectifs 80 % + quotidien 20 %. Auto-éval + N+1.',
    variant: 'brand',
  },
  {
    number: '02',
    title: 'Scorer & Cartographier',
    description:
      'Score IA de 0 à 10 en 3 secondes. Cartographie interactive par service.',
    variant: 'brand',
  },
  {
    number: '03',
    title: 'Recommander',
    description:
      'Décision IA : valorisation, formation interne/externe ou réaffectation.',
    variant: 'brand',
  },
  {
    number: '04',
    title: 'Former',
    description:
      'Plan calendaire généré. Partenaire certifié identifié. Suivi temps réel.',
    variant: 'muted',
  },
  {
    number: '05',
    title: 'Valider',
    description: 'Test de niveau à J+7. Score recalculé. Cartographie mise à jour.',
    variant: 'muted',
  },
  {
    number: '06',
    title: 'Réévaluer',
    description:
      'Indice d\'évolution pluriannuel. Prédiction IA 6 mois. Benchmark mis à jour.',
    variant: 'success',
    loop: true,
  },
]

export function VirtuousLoop() {
  return (
    <section className="loop" id="solution" aria-labelledby="loop-title">
      <div className="loop__inner">
        <header className="loop__header">
          <p className="loop__eyebrow">La boucle vertueuse</p>
          <h2 className="loop__title" id="loop-title">
            De l&apos;évaluation à la transformation
          </h2>
          <p className="loop__subtitle">
            6 étapes qui forment un cycle continu et auto-améliorant.
          </p>
        </header>

        <ol className="loop__grid">
          {steps.map((step) => (
            <li key={step.number} className="loop__card">
              <span className={`loop__badge loop__badge--${step.variant}`}>
                {step.number}
              </span>
              <h3 className="loop__card-title">
                {step.title}
                {step.loop && <LoopIcon />}
              </h3>
              <p className="loop__card-desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function LoopIcon() {
  return (
    <svg
      className="loop__loop-icon"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.25 9a5.25 5.25 0 1 1-1.55-3.72M14.25 4.5V9h-4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
