import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white mb-3">Projects</h2>
        <p className="text-gray-400">직접 만들고, 배포하고, 운영한 것들.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
