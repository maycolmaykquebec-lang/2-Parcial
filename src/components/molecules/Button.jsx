import './Button.css'

export default function Button({ children, variant = 'primary', onClick, disabled = false }) {
  return (
    <button 
      className={`button button--${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
