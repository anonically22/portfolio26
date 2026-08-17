import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Layout from './components/layout/Layout'

// Pages
import Home from './pages/Home'
import Work from './pages/Work'
import Projects from './pages/Work/Projects'
import CaseStudy from './pages/Work/Projects/CaseStudy'
import Playground from './pages/Work/Playground'
import PlaygroundDetail from './pages/Work/Playground/Detail'
import Publications from './pages/Work/Publications'
import PublicationDetail from './pages/Work/Publications/Detail'
import Services from './pages/Services'
import FAQ from './pages/FAQ'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Home */}
          <Route index element={<Home />} />

          {/* Work */}
          <Route path="work">
            <Route index element={<Work />} />

            {/* Projects */}
            <Route path="projects">
              <Route index element={<Projects />} />
              <Route path=":slug" element={<CaseStudy />} />
            </Route>

            {/* Playground */}
            <Route path="playground">
              <Route index element={<Playground />} />
              <Route path=":slug" element={<PlaygroundDetail />} />
            </Route>

            {/* Publications */}
            <Route path="publications">
              <Route index element={<Publications />} />
              <Route path=":slug" element={<PublicationDetail />} />
            </Route>
          </Route>

          {/* Top-level pages */}
          <Route path="services" element={<Services />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          {/* 404 catch-all */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
