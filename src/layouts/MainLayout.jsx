import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';

/**
 * Main Layout wrapper defining global header, page outlet, and footer.
 */
export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <div className="w-full bg-neutral-900 text-neutral-200 py-3 px-4 text-center text-sm font-medium tracking-wide">
        This site is currently under construction. Please visit my current portfolio at <a href="https://anirbaan-sarkar-2025.vercel.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white transition-colors">anirbaan-sarkar-2025.vercel.app</a>
      </div>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
