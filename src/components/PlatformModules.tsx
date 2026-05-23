import './PlatformModules.css'

type ModuleIconType =
  | 'config'
  | 'eval'
  | 'score'
  | 'ai'
  | 'training'
  | 'partners'
  | 'prediction'
  | 'benchmark'

type Module = {
  number: number
  name: string
  description: string
  icon: ModuleIconType
}

const modules: Module[] = [
  {
    number: 1,
    name: 'Configuration',
    icon: 'config',
    description:
      'Paramétrage de la structure organisationnelle, import de l\'organigramme via Excel, formulaire standard par secteur ou sur mesure, gestion des rôles et utilisateurs.',
  },
  {
    number: 2,
    name: 'Évaluation',
    icon: 'eval',
    description:
      'Cycle ouvert par le DRH, auto-évaluation N, évaluation N+1 et N+2 optionnelle, sauvegarde automatique, progression visible en temps réel.',
  },
  {
    number: 3,
    name: 'Scoring IA',
    icon: 'score',
    description:
      'Calcul en 3s après soumission. Formule : (Sec.1×0.8)+(Sec.2×0.2)+bonus ancienneté. Cartographie interactive. 4 mentions de performance.',
  },
  {
    number: 4,
    name: 'Recommandations',
    icon: 'ai',
    description:
      '5 niveaux de décision IA. De la valorisation (≥8) à la réaffectation (<4). Convention de formation générée automatiquement.',
  },
  {
    number: 5,
    name: 'Formations',
    icon: 'training',
    description:
      'Kanban de suivi (Prescrit→Planifié→En cours→Validé), test de validation J+7, alertes si inaction 7 jours, calcul ROI formation.',
  },
  {
    number: 6,
    name: 'Partenaires',
    icon: 'partners',
    description:
      'Annuaire de formateurs certifiés scorés par l\'IA. Suggestion automatique selon le diagnostic. Clause de résultat incluse.',
  },
  {
    number: 7,
    name: 'Prédiction IA',
    icon: 'prediction',
    description:
      'Indice d\'évolution cycle/cycle. Projection score à 3 et 6 mois. Alerte risque de départ. Simulation « si formation appliquée ».',
  },
  {
    number: 8,
    name: 'Benchmark',
    icon: 'benchmark',
    description:
      'Données anonymisées sectorielles. Classement parmi les pairs. Insights IA actionnables. Opt-in, seuil min. 10 entreprises.',
  },
]

export function PlatformModules() {
  return (
    <section className="modules" id="plateforme" aria-labelledby="modules-title">
      <div className="modules__inner">
        <header className="modules__header">
          <p className="modules__eyebrow">8 modules intégrés</p>
          <h2 className="modules__title" id="modules-title">
            Tout le cycle de performance, une seule plateforme
          </h2>
          <p className="modules__subtitle">
            Du paramétrage initial au benchmark sectoriel, chaque module s&apos;enchaîne
            naturellement.
          </p>
        </header>

        <ul className="modules__grid">
          {modules.map((module) => (
            <li key={module.number} className="modules__card">
              <div className="modules__card-head">
                <span className="modules__icon" aria-hidden="true">
                  <ModuleIcon type={module.icon} />
                </span>
                <h3 className="modules__card-title">
                  <span className="modules__card-number">Module {module.number}</span>
                  <span className="modules__card-sep">—</span>
                  {module.name}
                </h3>
              </div>
              <p className="modules__card-desc">{module.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ModuleIcon({ type }: { type: ModuleIconType }) {
  switch (type) {
    case 'config':
      return (
        <svg viewBox="0 0 20 20" fill="none">
          <path
            d="M10 3v2M10 15v2M3 10h2M15 10h2M5.05 5.05l1.41 1.41M13.54 13.54l1.41 1.41M5.05 14.95l1.41-1.41M13.54 6.46l1.41-1.41"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )
    case 'eval':
      return (
        <svg viewBox="0 0 20 20" fill="none">
          <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 9h6M7 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'score':
      return (
        <svg viewBox="0 0 20 20" fill="none">
          <path
            d="M4 14l4-4 3 3 5-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M4 16h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'ai':
      return (
        <svg viewBox="0 0 20 20" fill="none">
          <path
            d="M10 3l1.2 3.6H15l-3 2.2 1.1 3.6L10 10.2 6.9 12.4 8 8.8 5 6.6h3.8L10 3z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'training':
      return (
        <svg viewBox="0 0 20 20" fill="none">
          <rect x="3" y="5" width="5" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="10" y="5" width="7" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="10" y="11" width="7" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )
    case 'partners':
      return (
        <svg viewBox="0 0 20 20" fill="none">
          <circle cx="7" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="13" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M3 16c0-2.2 1.8-4 4-4s4 1.8 4 4M9 16c0-2.2 1.8-4 4-4s4 1.8 4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'prediction':
      return (
        <svg viewBox="0 0 20 20" fill="none">
          <path
            d="M4 14l3-4 3 2 6-8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 4h2v2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'benchmark':
      return (
        <svg viewBox="0 0 20 20" fill="none">
          <path d="M4 15V9M9 15V5M15 15V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 16h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
  }
}
