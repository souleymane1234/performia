import type { CSSProperties } from 'react'
import './ScoreSlider.css'

type ScoreSliderProps = {
  id: string
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}

export function ScoreSlider({
  id,
  label,
  value,
  onChange,
  min = 1,
  max = 10,
}: ScoreSliderProps) {
  const percent = ((value - min) / (max - min)) * 100

  return (
    <div className="score-slider">
      <label htmlFor={id} className="score-slider__label">
        {label}
      </label>
      <div className="score-slider__control">
        <input
          id={id}
          type="range"
          className="score-slider__input"
          min={min}
          max={max}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ '--fill': `${percent}%` } as CSSProperties}
        />
        <span className="score-slider__value" aria-live="polite">
          {value}
        </span>
      </div>
    </div>
  )
}
