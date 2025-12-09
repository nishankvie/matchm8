/**
 * Header Component
 * 
 * Main navigation header with:
 * - Logo and branding
 * - Navigation links
 * - User avatar/actions
 * 
 * Responsive: Collapses to mobile menu on smaller screens
 */
import { Link, useLocation } from 'react-router-dom'
import { Bell, MessageCircle, Search, Menu } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { currentUser } from '../../data/mockData'

const navLinks = [
  { path: '/feed', label: 'Discover' },
  { path: '/events', label: 'Events' },
  { path: '/matches', label: 'Matches' },
]

function Header({ minimal = false }) {
  const location = useLocation()
  
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container-app">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/demo" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg gradient-hero flex items-center justify-center text-white font-bold text-lg">
              M8
            </div>
            <span className="font-display font-bold text-xl text-gray-900 group-hover:text-primary transition-colors">
              MatchM8
            </span>
          </Link>
          
          {!minimal && (
            <>
              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`
                      text-sm font-medium transition-colors
                      ${location.pathname === link.path 
                        ? 'text-primary' 
                        : 'text-gray-600 hover:text-gray-900'
                      }
                    `}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              
              {/* Actions */}
              <div className="flex items-center gap-4">
                {/* Search - Desktop only */}
                <button 
                  className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4" />
                  <span className="text-sm">Search</span>
                </button>
                
                {/* Notifications */}
                <button 
                  className="relative p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
                </button>
                
                {/* Messages */}
                <button 
                  className="relative p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Messages"
                >
                  <MessageCircle className="w-5 h-5" />
                </button>
                
                {/* User Avatar */}
                <div className="hidden md:block">
                  <Avatar 
                    src={currentUser.avatar} 
                    name={currentUser.name}
                    size="sm"
                  />
                </div>
                
                {/* Mobile Menu Button */}
                <button 
                  className="md:hidden p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Open menu"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header


