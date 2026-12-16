import './Background.css'

/**
 * Ambient backdrop: three large blurred colour fields.
 * Matches the "Web — Home (rest)" frame in Figma exactly.
 */
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__orb bg__orb--rose" />
      <div className="bg__orb bg__orb--lime" />
      <div className="bg__orb bg__orb--coral" />
    </div>
  )
}
