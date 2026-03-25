import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import BottomNav from './BottomNav'

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-hidden pb-20 md:pb-0">
          <div className="h-full overflow-y-auto">
            <Outlet />
          </div>
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
