import './Background.css'

/**
 * Ambient backdrop: oversized type, a soft colour haze and film grain.
 *
 * The giant type is the part that makes the glass legible — letterforms have
 * hard edges, so the pills visibly warp them. Blurring a smooth gradient looks
 * identical to not blurring it; blurring a letter does not.
 */
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__orb bg__orb--blue" />
      <div className="bg__orb bg__orb--green" />
      <div className="bg__orb bg__orb--sky" />

      <div className="bg__type">
        <span className="bg__word bg__word--a">web</span>
        <span className="bg__word bg__word--b">development</span>
        <span className="bg__word bg__word--c">design</span>
      </div>

      <div className="bg__grain" />
    </div>
  )
}
