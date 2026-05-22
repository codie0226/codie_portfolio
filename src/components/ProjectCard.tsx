import type { Project } from '../types'

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  return (
    <article className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-4 hover:border-indigo-700 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-white leading-snug">{project.title}</h3>
        <div className="flex gap-2 shrink-0">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs px-3 py-1 rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
          >
            GitHub
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-3 py-1 rounded-full bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
            >
              Live
            </a>
          )}
        </div>
      </div>

      <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>

      {project.impact && (
        <div className="bg-indigo-950/50 border border-indigo-900 rounded-lg px-4 py-2">
          <p className="text-indigo-300 text-sm">
            <span className="font-medium">임팩트: </span>
            {project.impact}
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-400 font-mono"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  )
}
