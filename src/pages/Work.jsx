import Dot from '../components/Dot'
import './Work.css'

/** Figma "Desktop - 2" (node 1:12). */
export default function Work() {
  return (
    <div className="work">
      <header className="work__header">
        {/* Prototype: ON_CLICK -> Desktop - 1 */}
        <Dot to="/" label="Back to home" />
        <h1 className="work__title">work</h1>
      </header>

      {/*
        The Figma frame has no content below the header yet.
        Project entries drop in here.
      */}
      <main className="work__body" />
    </div>
  )
}
