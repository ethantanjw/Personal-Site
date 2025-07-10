import Link from 'next/link'

const navItems = {
  '/': {
    name: 'home',
  },
  '/about': {
    name: 'about',
  },
  '/contact': {
    name: 'contact',
  },
}

export function Navbar() {
  return (
    <aside className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 mb-16 tracking-tight">
      <div className="max-w-xl mx-auto px-4">
        <nav
          className="flex flex-row items-center justify-center py-4"
          id="nav"
        >
          <div className="flex flex-row space-x-2">
            {Object.entries(navItems).map(([path, { name }]) => {
              return (
                <Link
                  key={path}
                  href={path}
                  className="relative group"
                >
                  <div className="px-4 py-2 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-md hover:shadow-lg">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                      {name}
                    </span>
                  </div>
                  {/* Tube glow effect */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"></div>
                </Link>
              )
            })}
          </div>
        </nav>
      </div>
    </aside>
  )
}
