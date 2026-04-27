import './Badge.css'

export default function Badge({ text, variant = 'default', icon = null }) {
  return (
    <span className={`badge badge--${variant}`}>
      {icon && <span className="badge__icon">{icon}</span>}
      {text}
    </span>
  )
}
