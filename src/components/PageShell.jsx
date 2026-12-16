import Dot from './Dot'
import './PageShell.css'

/**
 * Interior page layout from Figma "Desktop - 2" (node 1:12):
 * the back dot at top left, the page title at top right.
 */
export default function PageShell({ title, children }) {
  return (
    <div className="page">
      <header className="page__header">
        {/* Prototype: ON_CLICK -> Desktop - 1 */}
        <Dot to="/" label="Back to home" />
        <h1 className="page__title">{title}</h1>
      </header>

      <main className="page__body">{children}</main>
    </div>
  )
}
