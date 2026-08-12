import { Education } from './components/Education/Education'
import { Experience } from './components/Experience/Experience'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { Projects } from './components/Projects/Projects'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main className="page-shell" id="main-content">
        <Projects />
        <div className="resume-grid">
          <Experience />
          <Education />
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
