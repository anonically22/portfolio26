import React from 'react';
import { Outlet } from 'react-router-dom';
import RedirectBanner from '../RedirectBanner.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

/**
 * Main Layout wrapper — global banner, header, page outlet, and footer.
 * Banner is controlled by SHOW_BANNER in RedirectBanner.jsx.
 */
export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <RedirectBanner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
