
type Project = {
  name: string
  description: string
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
}

const projects: Project[] = [
  {
    name: 'Pathfinder',
    description:
      'A platform for exploring technology career paths and opportunities.',
    technologies: ['Next.js', 'React', 'TypeScript'],
    liveUrl: 'https://pathfinder-blond-pi.vercel.app/',
    githubUrl: 'https://github.com/fathi-hussein/Pathfinder',
  },
  {
    name: 'Elevate',
    description:
      'A learning resource directory helping beginners discover courses and learning opportunities.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    liveUrl: "https://elevate-learning-resources.vercel.app/",
    githubUrl: 'https://github.com/fathi-hussein/Elevate',
  },
  {
    name: 'Focus Board',
    description:
      'A productivity application for organising tasks and focus sessions.',
    technologies: ['React', 'JavaScript'],
    liveUrl: 'https://focus-board-one-nu.vercel.app/',
    githubUrl: 'https://github.com/fathi-hussein/focus-board',
  },
  {
    name: 'AI Study Buddy',
    description: 'An AI-powered study application.',
    technologies: ['React', 'JavaScript'],
    liveUrl: 'https://ai-study-buddy-blue.vercel.app/',
    githubUrl: 'https://github.com/fathi-hussein/ai-study-buddy',
  },
  
]

function Projects() {
  return (
    <section className="w-full">
      

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="flex min-h-56 flex-col border border-[#293747] bg-[#141C27] p-5 transition-colors duration-300 hover:border-[#50647D]"
          >
            <span className="mb-5 text-xs text-[#7E90A6]">
              0{index + 1}
            </span>

            <h2 className="mb-2 text-lg font-medium text-[#E4EBF2]">
              {project.name}
            </h2>

            <p className="mb-5 text-sm leading-6 text-[#7E90A6]">
              {project.description}
            </p>

            <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="text-xs text-[#9BB5D4]"
                >
                  {technology}
                </li>
              ))}
            </ul>

            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#E4EBF2]">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#9BB5D4]"
                  >
                    Live Site ↗
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[#9BB5D4]"
                  >
                    Source Code ↗
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="mt-7 flex justify-end">
        <a
          href="https://github.com/fathi-hussein"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-[#9BB5D4] transition-colors hover:text-[#E4EBF2]"
        >
          View more on GitHub ↗
        </a>
      </div>
    </section>
  )
}

export default Projects
