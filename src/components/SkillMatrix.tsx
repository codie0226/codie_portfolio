import type { Skill } from '../types'

interface Props {
  skills: Skill[]
}

const categoryLabel: Record<Skill['category'], string> = {
  language: 'Languages',
  backend: 'Backend',
  devops: 'DevOps / Cloud',
  database: 'Database',
  tool: 'Tools',
}

const levelColor: Record<Skill['level'], string> = {
  expert: 'bg-indigo-500',
  proficient: 'bg-indigo-700',
  learning: 'bg-gray-700',
}

export default function SkillMatrix({ skills }: Props) {
  const grouped = skills.reduce<Partial<Record<Skill['category'], Skill[]>>>((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category]!.push(skill)
    return acc
  }, {})

  const categoryOrder: Skill['category'][] = ['language', 'devops', 'backend', 'database', 'tool']

  return (
    <div className="grid sm:grid-cols-2 gap-6">
      {categoryOrder
        .filter((cat) => grouped[cat])
        .map((category) => (
          <div key={category}>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
              {categoryLabel[category]}
            </h4>
            <div className="flex flex-wrap gap-2">
              {grouped[category]!.map((skill) => (
                <span
                  key={skill.name}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm text-white ${levelColor[skill.level]}`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
    </div>
  )
}
