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
    <aside className="sticky top-0 z-50 mb-16 tracking-tight">
      <div className="max-w-xl mx-auto px-4">
        <nav
          className="flex flex-row items-center justify-center py-4"
          id="nav"
        >
          <div className="flex flex-row space-x-2 bg-gray-200/90 backdrop-blur-sm rounded-full px-2 py-2 border border-gray-300/50 shadow-sm">
            {Object.entries(navItems).map(([path, { name }]) => {
              return (
                <Link
                  key={path}
                  href={path}
                  className="relative group"
                >
                  <div className="px-6 py-3 rounded-full bg-white hover:bg-gray-50 hover:shadow-md transition-all duration-300 ease-in-out transform hover:scale-105 border border-gray-200/30">
                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                      {name}
                    </span>
                  </div>
                  {/* Circular glow effect */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-sm"></div>
                </Link>
              )
            })}
          </div>
        </nav>
      </div>
    </aside>
  )
}
