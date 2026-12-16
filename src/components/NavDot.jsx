import { Link } from 'react-router-dom'
import './NavDot.css'

/**
 * Home-page navigation item.
 *
 * At rest it is the solid 52px ellipse from Figma. On hover it stretches to
 * the 160px pill and becomes glass. No border, no shadow — depth comes from
 * the refracted backdrop and the specular sheen.
 *
 * The refraction sits on its own layer so that browsers without url() support
 * in backdrop-filter drop only that declaration and keep the frosted blur.
 */
export default function NavDot({ to, label }) {
  return (
    <Link to={to} className="navdot">
      <span className="navdot__refract" aria-hidden="true" />
      <span className="navdot__sheen" aria-hidden="true" />
      <span className="navdot__label">{label}</span>
    </Link>
  )
}
