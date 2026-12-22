import Navbar from './components/Navbar/Navbar.jsx'
import FeaturedProjects from './components/FeaturedProjects/FeaturedProjects.jsx'
import AboutSection from './components/AboutSection/AboutSection.jsx'
import ContactSection from './components/ContactSection/ContactSection.jsx'
import SkillsSection from './components/SkillsSection/SkillsSection.jsx'
import WelcomeSection from './components/WelcomeSection/WelcomeSection.jsx'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app__content">
        <section className="app__home" id="home" aria-labelledby="welcome-title">
          <WelcomeSection />
        </section>
        <AboutSection />
        <SkillsSection />
        <FeaturedProjects />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
