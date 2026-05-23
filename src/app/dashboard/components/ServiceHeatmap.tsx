import { scoreToHeatTone, type ServiceHeatmapRow } from '../../../data/mocks/drhDashboard'
import './ServiceHeatmap.css'

type ServiceHeatmapProps = {
  services: ServiceHeatmapRow[]
}

export function ServiceHeatmap({ services }: ServiceHeatmapProps) {
  return (
    <div className="service-heatmap">
      <div className="service-heatmap__grid" role="table" aria-label="Performance par service">
        <div className="service-heatmap__row service-heatmap__row--head" role="row">
          <span role="columnheader">Service</span>
          <span role="columnheader">Effectif</span>
          <span role="columnheader">Score moy.</span>
          <span role="columnheader">Évolution</span>
          <span role="columnheader">Alertes</span>
          <span role="columnheader">En formation</span>
        </div>
        {services.map((service) => {
          const tone = scoreToHeatTone(service.avgScore)
          const trendPositive = service.trend >= 0
          return (
            <div key={service.id} className="service-heatmap__row" role="row">
              <span className="service-heatmap__name" role="cell">
                {service.name}
              </span>
              <span role="cell">{service.headcount}</span>
              <span role="cell">
                <span className={`service-heatmap__score service-heatmap__score--${tone}`}>
                  {service.avgScore.toFixed(1)}
                </span>
              </span>
              <span
                role="cell"
                className={`service-heatmap__trend${trendPositive ? '' : ' service-heatmap__trend--down'}`}
              >
                {trendPositive ? '+' : ''}
                {service.trend.toFixed(1)} pts
              </span>
              <span role="cell">
                {service.alerts > 0 ? (
                  <span className="service-heatmap__pill service-heatmap__pill--alert">
                    {service.alerts}
                  </span>
                ) : (
                  '—'
                )}
              </span>
              <span role="cell">
                {service.inTraining > 0 ? (
                  <span className="service-heatmap__pill service-heatmap__pill--training">
                    {service.inTraining}
                  </span>
                ) : (
                  '—'
                )}
              </span>
            </div>
          )
        })}
      </div>
      <div className="service-heatmap__legend" aria-hidden="true">
        <span>
          <i className="service-heatmap__dot service-heatmap__dot--high" /> ≥ 7.5
        </span>
        <span>
          <i className="service-heatmap__dot service-heatmap__dot--mid" /> 6 – 7.4
        </span>
        <span>
          <i className="service-heatmap__dot service-heatmap__dot--low" /> &lt; 6
        </span>
      </div>
    </div>
  )
}
