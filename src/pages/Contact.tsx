const links = [
  {
    label: 'Email',
    value: 'briancho0226@gmail.com',
    href: 'mailto:briancho0226@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/codie0226',
    href: 'https://github.com/codie0226',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/codie0226',
    href: 'https://linkedin.com/in/codie0226',
  },
]

export default function Contact() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-white mb-3">Contact</h2>
      <p className="text-gray-400 mb-10">언제든 연락주세요.</p>

      <div className="flex flex-col gap-3 max-w-sm">
        {links.map(({ label, value, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-gray-900 border border-gray-800 rounded-xl hover:border-indigo-700 transition-colors group"
          >
            <span className="text-gray-500 text-sm w-20">{label}</span>
            <span className="text-gray-300 group-hover:text-white transition-colors text-sm font-mono">
              {value}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
