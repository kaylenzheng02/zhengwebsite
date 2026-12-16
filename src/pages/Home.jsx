import NavDot from '../components/NavDot'
import './Home.css'

/** Top to bottom, matching the four ellipses in Figma "Desktop - 1". */
const NAV_ITEMS = [
  { label: 'work', to: '/work' },
  { label: 'contact', to: '/contact' },
  { label: 'resume', to: '/resume' },
  { label: 'about', to: '/about' },
]

/** Figma "Desktop - 1" (node 1:2). */
export default function Home() {
  return (
    <main className="home">
      <div className="home__content">
        <h1 className="home__name">
          kaylen zheng
          <span className="home__tagline">web development &amp; design</span>
        </h1>

        <nav className="home__dots" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavDot key={item.to} to={item.to} label={item.label} />
          ))}
        </nav>
      </div>
    </main>
  )
}
