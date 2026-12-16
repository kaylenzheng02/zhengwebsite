import Dot from '../components/Dot'
import './Home.css'

/** Figma "Desktop - 1" (node 1:2). */
export default function Home() {
  return (
    <main className="home">
      <div className="home__content">
        <h1 className="home__name">
          kaylen zheng
          <span className="home__tagline">web development &amp; design</span>
        </h1>

        {/* Four ellipses; in the prototype only the first navigates (-> Desktop - 2). */}
        <nav className="home__dots" aria-label="Main">
          <Dot to="/work" label="Work" />
          <Dot />
          <Dot />
          <Dot />
        </nav>
      </div>
    </main>
  )
}
