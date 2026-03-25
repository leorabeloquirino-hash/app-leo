import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Trees,
  FileText,
  Package,
  Truck,
  BarChart3,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Trees, label: 'Plantios', href: '/plantios' },
  { icon: FileText, label: 'Fichas', href: '/fichas' },
  { icon: Package, label: 'Produtos', href: '/produtos' },
  { icon: Truck, label: 'Frota', href: '/frota' },
  { icon: BarChart3, label: 'Relatórios', href: '/relatorios' },
]

export default function BottomNav() {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t bg-card md:hidden z-40">
      <div className="flex items-center justify-around">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 text-xs transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
