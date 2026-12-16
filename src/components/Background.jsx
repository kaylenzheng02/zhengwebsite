import './Background.css'

/**
 * Ambient backdrop: a soft drifting colour haze plus film grain.
 */
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__orb bg__orb--blue" />
      <div className="bg__orb bg__orb--green" />
      <div className="bg__orb bg__orb--sky" />
      <div className="bg__grain" />
    </div>
  )
}
