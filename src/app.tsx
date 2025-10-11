import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Index from './routes/Index'
import About from './routes/about'
import './styles/globals.css'
import Project from './routes/project'
import Social from './routes/social'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path='/about' element={<About />} />
      <Route path='/project' element={<Project />} />
      <Route path='/social' element={<Social />} />
    </Routes>
  </BrowserRouter>
)
