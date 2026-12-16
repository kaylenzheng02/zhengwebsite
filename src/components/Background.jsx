import './Background.css'

/**
 * Ambient backdrop: slow-drifting colour orbs in the palette, plus a faint
 * grain. It exists mostly so the glass pills have something to refract —
 * backdrop-filter over flat white is invisible.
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
