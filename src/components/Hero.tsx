import { Link } from 'react-router-dom'
import './Hero.css'

type Employee = {
  initials: string
  name: string
  role: string
  score: string
  status: string
  tone: 'success' | 'brand' | 'danger'
}

const employees: Employee[] = [
  {
    initials: 'KA',
    name: 'Koné A.',
    role: 'Dir. Commerciale',
    score: '9.0',
    status: 'Excellent',
    tone: 'success',
  },
  {
    initials: 'MB',
    name: 'Bamba M.',
    role: 'Chef de projet',
    score: '7.4',
    status: 'Formation',
    tone: 'brand',
  },
  {
    initials: 'DT',
    name: 'Diallo T.',
    role: 'Ingénieur réseau',
    score: '3.8',
    status: 'Alerte IA',
    tone: 'danger',
  },
]

export function Hero() {
  return (
    <section className="hero" id="accueil">
      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            SaaS B2B · IA · Afrique &amp; monde
          </div>

          <h1 className="hero__title">
            L&apos;IA au service de la{' '}
            <span className="hero__title-accent">performance humaine</span>
          </h1>

          <p className="hero__description">
            PerformIA combine scoring IA, plans de formation personnalisés et
            tableaux de bord DRH pour améliorer la performance de vos équipes
            et réduire le turnover non souhaité.
          </p>

          <div className="hero__actions" id="commencer">
            <Link to="/login" className="hero__btn hero__btn--primary">
              Commencer
              <ArrowIcon />
            </Link>
            <a href="#demo" className="hero__btn hero__btn--secondary">
              Voir la démo
              <PlayIcon />
            </a>
          </div>

          <dl className="hero__stats">
            <div className="hero__stat">
              <dt className="hero__stat-value">-40%</dt>
              <dd className="hero__stat-label">turnover non souhaité</dd>
            </div>
            <div className="hero__stat">
              <dt className="hero__stat-value">+2 pts</dt>
              <dd className="hero__stat-label">score moyen en 6 mois</dd>
            </div>
            <div className="hero__stat">
              <dt className="hero__stat-value">x3</dt>
              <dd className="hero__stat-label">ROI formation ciblée</dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <DashboardMockup employees={employees} />
        </div>
      </div>
    </section>
  )
}

function DashboardMockup({ employees }: { employees: Employee[] }) {
  return (
    <div className="dashboard">
      <div className="dashboard__chrome">
        <div className="dashboard__dots">
          <span className="dashboard__dot dashboard__dot--red" />
          <span className="dashboard__dot dashboard__dot--yellow" />
          <span className="dashboard__dot dashboard__dot--green" />
        </div>
        <span className="dashboard__title">PerformIA · Dashboard DRH</span>
      </div>

      <div className="dashboard__body">
        <div className="dashboard__metrics">
          <div className="dashboard__metric">
            <span className="dashboard__metric-value dashboard__metric-value--brand">7.4</span>
            <span className="dashboard__metric-label">Score moy.</span>
          </div>
          <div className="dashboard__metric">
            <span className="dashboard__metric-value dashboard__metric-value--warning">8</span>
            <span className="dashboard__metric-label">En formation</span>
          </div>
          <div className="dashboard__metric">
            <span className="dashboard__metric-value dashboard__metric-value--success">94%</span>
            <span className="dashboard__metric-label">Validations</span>
          </div>
        </div>

        <ul className="dashboard__list">
          {employees.map((employee) => (
            <li key={employee.initials} className="dashboard__row">
              <span className={`dashboard__avatar dashboard__avatar--${employee.tone}`}>
                {employee.initials}
              </span>
              <div className="dashboard__person">
                <span className="dashboard__name">{employee.name}</span>
                <span className="dashboard__role">{employee.role}</span>
              </div>
              <span className={`dashboard__status dashboard__status--${employee.tone}`}>
                {employee.score} · {employee.status}
              </span>
            </li>
          ))}
        </ul>

        <div className="dashboard__benchmark">
          <span className="dashboard__benchmark-title">Benchmark · Télécom</span>
          <span className="dashboard__benchmark-detail">
            Votre équipe : <strong>+12%</strong> vs secteur sur le score moyen
          </span>
        </div>
      </div>
    </div>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 6.5v3l2.5-1.5L7 6.5z" fill="currentColor" />
    </svg>
  )
}
