import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LayoutDashboard, ArrowRight, CheckSquare } from 'lucide-react'

const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
        isActive
          ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
          : 'text-surface-800/70 hover:bg-surface-100 hover:text-surface-900'
      }`
    }
  >
    <span className="text-lg">{icon}</span>
    {label}
  </NavLink>
)

export default function Layout({ children }) {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-surface-50">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 min-h-screen bg-white border-r border-surface-200 p-4">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-2 py-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
            <span className="text-white text-sm font-bold">T</span>
          </div>
          <span className="font-display font-700 text-xl text-surface-900">TaskTracker</span>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 flex-1">
          <NavItem to="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <NavItem to="/tasks" icon={<CheckSquare size={18} />} label="Tasks" />
        </nav>

        {/* User */}
        <div className="border-t border-surface-200 pt-4 mt-4">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 text-sm font-semibold flex-shrink-0">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-surface-900 truncate">{user?.name}</p>
              <p className="text-xs text-surface-800/50 capitalize">{user?.role || 'user'}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors">
            <ArrowRight size="15"/> Logout
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-surface-200 px-4 py-3 flex items-center justify-between">
        <span className="font-display font-bold text-lg">TaskFlow</span>
        <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-lg hover:bg-surface-100">
          <div className="w-5 h-0.5 bg-surface-900 mb-1" />
          <div className="w-5 h-0.5 bg-surface-900 mb-1" />
          <div className="w-5 h-0.5 bg-surface-900" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/20" onClick={() => setMenuOpen(false)}>
          <div className="absolute top-14 left-0 right-0 bg-white border-b border-surface-200 p-4" onClick={e => e.stopPropagation()}>
            <nav className="flex flex-col gap-1">
              <NavItem to="/dashboard" icon="⬛" label="Dashboard" />
              <NavItem to="/tasks" icon="✅" label="Tasks" />
              <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors text-left">
                → Logout
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 md:ml-0 mt-14 md:mt-0 overflow-auto">
        <div className="max-w-5xl mx-auto p-6 md:p-8 animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  )
}
