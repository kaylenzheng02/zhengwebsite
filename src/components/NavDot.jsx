import { Link } from 'react-router-dom'
import './NavDot.css'

/**
 * Home-page navigation item.
 *
 * At rest it is the 52px ellipse from the Figma design. On hover or keyboard
 * focus it stretches to the 160x49 rounded rectangle ("Rectangle 1-4",
 * radius 24.5 = fully rounded) and reveals its label.
 *
 * The green circle is drawn in CSS rather than with assets/dot.svg because a
 * stretched <img> would squash the circle into an ellipse instead of keeping
 * the round end caps. The fill is the same flat --color-dot, so the resting
 * state is identical to the exported asset.
 */
export default function NavDot({ to, label }) {
  return (
    <Link to={to} className="navdot">
      <span className="navdot__label">{label}</span>
    </Link>
  )
}
