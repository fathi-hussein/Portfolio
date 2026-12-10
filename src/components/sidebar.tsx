
import type { Section } from './display'

type SidebarProps = {
  activeSection: Section
  onSectionChange: (section: Section) => void
}

const navigation: { label: string; value: Section }[] = [
  { label: 'Projects', value: 'projects' },
  { label: 'About', value: 'about' },
  { label: 'Contact', value: 'contact' },
]

function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className=" flex w-full flex-col items-start">
      {/* Identity */}
      <div className="mb-8">
        <h1 className="text-5xl font-semibold tracking-tight text-[#E4EBF2]">
          Fathi Hussein
        </h1>

        <p className="mt-3 max-w-[240px]  leading-6 text-[#7E90A6]">
          Frontend developer building thoughtful and functional digital
          experiences.
        </p>
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation">
        <ul className=" flex flex-col gap-5">
          {navigation.map((item) => {
            const isActive = activeSection === item.value

            return (
              <li key={item.value}>
                <button
                  type="button"
                  onClick={() => onSectionChange(item.value)}
                  aria-current={isActive ? 'page' : undefined}
                  className="group flex items-center gap-4"
                >
                  <span
                    className={`text-sm transition-colors duration-300 ${
                      isActive
                        ? 'text-[#E4EBF2]'
                        : 'text-[#7E90A6] group-hover:text-[#E4EBF2]'
                    }`}
                  >
                    {item.label}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`h-px transition-all duration-300 ease-out ${
                      isActive
                        ? 'w-12 bg-[#9BB5D4]'
                        : 'w-4 bg-[#7E90A6] group-hover:w-8 group-hover:bg-[#9BB5D4]'
                    }`}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* GitHub */}
      <a
        href="https://github.com/fathi-hussein"
        target="_blank"
        rel="noreferrer"
        className="text-md mt-10 inline-flex items-center gap-2  text-[#7E90A6] transition-colors duration-300 hover:text-[#9BB5D4]"
      >
        GitHub
        <span aria-hidden="true">↗</span>
      </a>
    </aside>
  )
}

export default Sidebar
