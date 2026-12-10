
import Projects from '../sections/Projects'
import About from '../sections/About'
import Contact from '../sections/Contact'

export type Section = 'projects' | 'about' | 'contact'

type DisplayProps = {
  activeSection: Section
}

function Display({ activeSection }: DisplayProps) {
  switch (activeSection) {
    case 'projects':
      return <Projects />

    case 'about':
      return <About />

    case 'contact':
      return <Contact />

    default:
      return <Projects />
  }
}

export default Display
