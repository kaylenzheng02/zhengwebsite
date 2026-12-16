import { Link } from 'react-router-dom'
import './NavDot.css'

/**
 * Home-page navigation item: the solid 52px ellipse from Figma, which
 * stretches into a 160px pill on hover and reveals its label.
 */
export default function NavDot({ to, label }) {
  return (
    <Link to={to} className="navdot">
      <span className="navdot__label">{label}</span>
    </Link>
  )
}
