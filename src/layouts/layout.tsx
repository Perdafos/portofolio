import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Github, Instagram, Linkedin } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/project", label: "Project" },
    { path: "/social", label: "Social" }
  ];

  return (
    <div className="min-h-screen bg-transparent text-white relative overflow-x-hidden font-system">
      <div className="absolute inset-0 bg-[#000000] overflow-hidden">
        <div className="absolute top-0 -left-[25%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] animate-morph-1 will-change-transform" />
        <div className="absolute bottom-0 -right-[25%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] animate-morph-2 will-change-transform" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-violet-500/10 blur-[120px] animate-morph-3 will-change-transform" />
      </div>

      <picture>
        <source srcSet="/gradient.webp" type="image/webp" />
        <img
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none -z-20"
          src="/gradient.png"
          alt="background gradient"
          loading="eager"
          decoding="async"
        />
      </picture>
      <div
        className="absolute top-[10%] -right-20 w-[40rem] h-[40rem] bg-radial-gradient filter blur-[80px] -rotate-20 -z-10"
        aria-hidden="true"
      />

      <div className="w-full mx-auto px-8 relative overflow-hidden">
        <header className={`fixed top-0 left-0 right-0 z-[55] transition-all duration-300 ${isScrolled ? 'bg-black/40 backdrop-blur-md' : ''} py-5 px-8`}>
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-4xl font-semibold tracking-[0.02em] m-0">Dafa</h1>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden z-50 p-2 text-white"
              aria-label="Toggle Menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                <span className={`w-full h-0.5 bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>

            <nav className="hidden lg:flex items-center gap-6 z-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className="text-base tracking-[0.02em] transition-colors duration-180 px-2 py-1 rounded-md hover:text-[#ff4c60] hover:bg-[rgba(255,76,96,0.04)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

          </div>
        </header>

        <div
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden z-[60] ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`fixed top-0 right-0 w-64 h-full bg-[#1a1a1a] transform transition-transform duration-300 ease-in-out lg:hidden z-[70] ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 space-y-4">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold">Menu</h2>
            </div>
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.path}
                  className="text-base tracking-[0.02em] transition-colors duration-180 px-2 py-1 rounded-md hover:text-[#ff4c60] hover:bg-[rgba(255,76,96,0.04)]"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-24">
          {children}
        </div>

        <footer className="mt-32 pb-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div>
                <h2 className="text-2xl font-bold mb-4">Dafa Ghaitsa</h2>
                <p className="text-gray-400 mb-4">
                  Programmer passionate about creating innovative web solutions and building scalable applications with modern technologies.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4">Resources</h3>
                <ul className="space-y-2">
                  <li><Link to="/" className="text-gray-400 hover:text-[#ff4c60]">Home</Link></li>
                  <li><Link to="/about" className="text-gray-400 hover:text-[#ff4c60]">About</Link></li>
                  <li><Link to="/project" className="text-gray-400 hover:text-[#ff4c60]">Project</Link></li>
                  <li><Link to="/contact" className="text-gray-400 hover:text-[#ff4c60]">Contact</Link></li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">Connect</h3>
                <ul className="space-y-2">
                  <li><a href="https://github.com/Perdafos" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ff4c60]">GitHub</a></li>
                  <li><a href="https://linkedin.com/in/dafa-ghaitsa-yogatama" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ff4c60]">LinkedIn</a></li>
                  <li><a href="https://instagram.com/dafa.tsx" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ff4c60]">Instagram</a></li>
                  <li><a href="https://tiktok.com/@perdafos" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ff4c60]">Resume</a></li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">Legal</h3>
                <ul className="space-y-2">
                  <li><Link to="/privacy" className="text-gray-400 hover:text-[#ff4c60]">Privacy Policy</Link></li>
                  <li><Link to="/terms" className="text-gray-400 hover:text-[#ff4c60]">Terms of Use</Link></li>
                  <li><Link to="/articles" className="text-gray-400 hover:text-[#ff4c60]">Articles</Link></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-gray-400">
                  © {new Date().getFullYear()} Ahmad Dafa Ghaisa. All rights reserved.
                </div>
                <div className="flex gap-4">
                  <a href="https://linkedin.com/in/dafa-ghaitsa-yogatama" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ff4c60]" aria-label="LinkedIn">
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a href="https://github.com/Perdafos" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ff4c60]" aria-label="GitHub">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="https://instagram.com/dafa.tsx" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ff4c60]" aria-label="Instagram">
                    <Instagram className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
