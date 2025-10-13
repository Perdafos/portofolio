import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import './styles/globals.css'
import Privacy from './routes/privacy'
import Terms from './routes/terms'

const Index = lazy(() => import('./routes/Index'))
const About = lazy(() => import('./routes/about'))
const Project = lazy(() => import('./routes/project'))
const Social = lazy(() => import('./routes/social'))

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    }>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path='/about' element={<About />} />
        <Route path='/project' element={<Project />} />
        <Route path='/social' element={<Social />} />
        <Route path='/privacy' element={<Privacy />} />
        <Route path='/terms' element={<Terms />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
)
