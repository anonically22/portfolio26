import { Outlet } from 'react-router-dom'
import WIPBanner from './WIPBanner'
import Navbar from './Navbar'
import Footer from './Footer'

/**
 * Layout — root layout wrapper.
 * Structure: WIPBanner → Navbar → <main> → Footer
 */
export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100">
      <WIPBanner />
      <Navbar />

      <main
        id="main-content"
        className="flex-1 pt-16"
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
