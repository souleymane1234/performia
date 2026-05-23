import './CtaFooter.css'

export function CtaFooter() {
  return (
    <footer className="closing">
      <section className="closing__cta" aria-labelledby="closing-cta-title">
        <div className="closing__cta-inner">
          <h2 className="closing__title" id="closing-cta-title">
            Prêt à transformer vos performances ?
          </h2>
          <p className="closing__subtitle">
            Premier cycle déployé en 48h · Sans engagement · Accompagnement inclus
          </p>
          <a href="#commencer" className="closing__btn">
            Commencer maintenant
            <ArrowIcon />
          </a>
        </div>
      </section>

      <div className="closing__footer">
        <p className="closing__legal">
          <strong>PerformIA</strong>
          <span className="closing__sep" aria-hidden="true">
            ·
          </span>
          SaaS B2B
          <span className="closing__sep" aria-hidden="true">
            ·
          </span>
          © 2026
        </p>
      </div>
    </footer>
  )
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 8h4M9 5l2 3-2 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
