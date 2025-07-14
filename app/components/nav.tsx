"use client"

import Link from 'next/link'
import { useState } from 'react'

const navItems = {
  '#top': {
    name: 'home',
  },
  // '#about': {
  //   name: 'about',
  // },
  '#experience': {
    name: 'experience',
  },
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleNavClick = (path: string) => {
    if (path === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(path) as HTMLElement;
      if (element) {
        const rect = element.getBoundingClientRect();
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const elementPosition = rect.top + scrollTop;
        
        // Use different offset for mobile vs desktop
        const isMobile = window.innerWidth < 768;
        const offset = isMobile ? 140 : 100; // Larger offset for mobile
        const offsetPosition = elementPosition - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    setIsMenuOpen(false) // Close menu after navigation
  }

  return (
    <aside className="sticky top-0 z-50 mb-4 tracking-tight">
      <div className="max-w-xl mx-auto px-4">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between py-4">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            Ethan Tan
          </h2>
          
          {/* Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`block w-5 h-0.5 bg-gray-900 transform transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
              <span className={`block w-5 h-0.5 bg-gray-900 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`block w-5 h-0.5 bg-gray-900 transform transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <nav className="pb-4">
            {Object.entries(navItems).map(([path, { name }]) => (
              <button
                key={path}
                onClick={() => handleNavClick(path)}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors font-medium"
              >
                {name}
              </button>
            ))}
          </nav>
        </div>
        
        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex flex-row items-center justify-center py-4"
          id="nav"
        >
          <div className="flex flex-row space-x-2 bg-gray-200/90 backdrop-blur-sm rounded-full px-2 py-2 border border-gray-300/50 shadow-sm">
            {Object.entries(navItems).map(([path, { name }]) => {
              const isAnchor = path.startsWith('#');
              
              if (isAnchor) {
                return (
                  <a
                    key={path}
                    href={path}
                    className="relative group"
                    onClick={(e) => {
                      e.preventDefault();
                      if (path === '#top') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else {
                        const element = document.querySelector(path) as HTMLElement;
                        if (element) {
                          const rect = element.getBoundingClientRect();
                          const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                          const elementPosition = rect.top + scrollTop;
                          
                          // Use different offset for mobile vs desktop
                          const isMobile = window.innerWidth < 768;
                          const offset = isMobile ? 140 : 100; // Larger offset for mobile
                          const offsetPosition = elementPosition - offset;
                          
                          window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                          });
                        }
                      }
                    }}
                  >
                    <div className="px-6 py-3 rounded-full bg-white hover:bg-gray-50 hover:shadow-md transition-all duration-300 ease-in-out transform hover:scale-105 border border-gray-200/30">
                      <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                        {name}
                      </span>
                    </div>
                  </a>
                );
              }
              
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
