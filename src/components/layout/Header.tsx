import { Menu, LogOut, User } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const { user, logout } = useAuthStore()
  const { toggleSidebar } = useUIStore()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <header className="border-b bg-card">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-muted rounded-lg md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex-1 text-center">
          <h1 className="text-lg font-semibold">App Leo</h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-sm text-muted-foreground hidden sm:block">
            {user?.email}
          </div>
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-muted rounded-lg"
            title="Sair"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
