import { Link } from 'react-router-dom'
import dotSvg from '../assets/dot.svg'
import './Dot.css'

/**
 * The 52x52 ellipse used throughout the design (Figma "Ellipse 1"-"Ellipse 4").
 *
 * Renders as a <Link> when `to` is given, otherwise as a decorative span.
 * In the Figma prototype only one dot per frame carries a NAVIGATE_TO action;
 * the rest are static, so they are hidden from assistive tech.
 */
export default function Dot({ to, label, className = '' }) {
  const image = <img src={dotSvg} alt="" width="52" height="52" className="dot__img" />

  if (!to) {
    return <span className={`dot ${className}`} aria-hidden="true">{image}</span>
  }

  return (
    <Link to={to} className={`dot dot--link ${className}`} aria-label={label}>
      {image}
    </Link>
  )
}
