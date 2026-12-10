
import { useState } from 'react'
import Sidebar from './components/sidebar'
import Display from './components/display'
import type { Section } from './components/display'

function App() {
  const [activeSection, setActiveSection] = useState<Section>('about')

  return (
    <main className="min-h-screen bg-[#0E141C] px-6 py-12 text-[#E4EBF2] sm:px-10 lg:px-16">
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[4fr_6fr] lg:gap-16">

        <div className="w-full min-w-0">
          <Sidebar
            activeSection={activeSection}
            onSectionChange={setActiveSection}
          />
        </div>

        <div className="w-full min-w-0">
          <Display activeSection={activeSection} />
        </div>

      </div>
    </main>
  )
}

export default App
