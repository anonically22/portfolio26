import { Outlet } from 'react-router-dom'
import WIPBanner from './WIPBanner'
import Navbar from './Navbar'
import Footer from './Footer'

/**
 * Layout — root layout wrapper.
 * Structure: WIPBanner → Navigation → <main> → Footer
 */
export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <WIPBanner />
      <Navbar />

      {/* 
        Main Content Area 
        Desktop: marginLeft = 64 (16rem/256px) to accommodate the left sidebar 
        Mobile: paddingBottom = 16 (4rem/64px) to accommodate the bottom bar 
      */}
      <main
        id="main-content"
        className="flex-1 md:ml-64 pb-16 md:pb-0"
      >
        <Outlet />
      </main>

      {/* 
        Footer 
        Also needs to account for the left sidebar on desktop
        and bottom bar on mobile
      */}
      <div className="md:ml-64 pb-16 md:pb-0">
        <Footer />
      </div>
    </div>
  )
}
