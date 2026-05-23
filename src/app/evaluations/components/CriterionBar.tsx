import { getBarTone } from '../../../data/mocks/evaluationForm'
import './CriterionBar.css'

type CriterionBarProps = {
  label: string
  score: number
}

export function CriterionBar({ label, score }: CriterionBarProps) {
  const tone = getBarTone(score)
  const percent = (score / 10) * 100

  return (
    <div className="criterion-bar">
      <span className="criterion-bar__label">{label}</span>
      <div className="criterion-bar__track">
        <div
          className={`criterion-bar__fill criterion-bar__fill--${tone}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="criterion-bar__score">{score}/10</span>
    </div>
  )
}
