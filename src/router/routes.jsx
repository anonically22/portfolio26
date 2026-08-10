import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';
import Home from '../pages/Home/index.jsx';
import ProjectsList from '../pages/Project/ProjectsList.jsx';
import ProjectDetail from '../pages/Project/ProjectDetail.jsx';
import Research from '../pages/Research/index.jsx';
import Contact from '../pages/Contact/index.jsx';
import NotFound from '../pages/NotFound/index.jsx';

/**
 * Top-level application router configuring declarative routes within MainLayout.
 */
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<ProjectsList />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="research" element={<Research />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
