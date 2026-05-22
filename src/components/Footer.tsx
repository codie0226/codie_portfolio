export default function Footer() {
  return (
    <footer className="border-t border-gray-800 py-6 mt-auto">
      <div className="max-w-4xl mx-auto px-6 flex items-center justify-between text-sm text-gray-500">
        <span>© 2026 codie</span>
        <span className="text-xs">
          Deployed via{' '}
          <a
            href="https://github.com/codie0226/codie_portfolio/tree/main/terraform"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Terraform + GitHub Actions
          </a>
        </span>
      </div>
    </footer>
  )
}
