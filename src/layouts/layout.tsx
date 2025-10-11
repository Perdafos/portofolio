interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden font-system">
      <img
        className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none -z-20"
        src="/gradient.png"
        alt="background gradient"
      />
      <div
        className="absolute top-[10%] -right-20 w-[40rem] h-[40rem] bg-radial-gradient filter blur-[80px] -rotate-20 -z-10"
        aria-hidden="true"
      />

      <div className="w-full mx-auto px-8 relative overflow-hidden">
        <header className="flex justify-between items-center py-5 px-8 gap-4">
          <h1 className="text-4xl font-semibold tracking-[0.02em] m-0">Dafa</h1>

          <nav className="flex items-center gap-6 z-10">
            <a
              href="/"
              className="text-base tracking-[0.02em] transition-colors duration-180 px-2 py-1 rounded-md hover:text-[#ff4c60] hover:bg-[rgba(255,76,96,0.04)]"
            >
              Home
            </a>
            <a
              href="/about"
              className="text-base tracking-[0.02em] transition-colors duration-180 px-2 py-1 rounded-md hover:text-[#ff4c60] hover:bg-[rgba(255,76,96,0.04)]"
            >
              About
            </a>
            <a
              href="#"
              className="text-base tracking-[0.02em] transition-colors duration-180 px-2 py-1 rounded-md hover:text-[#ff4c60] hover:bg-[rgba(255,76,96,0.04)]"
            >
              Skill
            </a>
            <a
              href="#"
              className="text-base tracking-[0.02em] transition-colors duration-180 px-2 py-1 rounded-md hover:text-[#ff4c60] hover:bg-[rgba(255,76,96,0.04)]"
            >
              Contact
            </a>
          </nav>

          <button className="bg-[#a7a7a7] text-black px-5 py-2.5 rounded-full border-none font-semibold text-[0.95rem] transition-all duration-180 hover:bg-[#ff4c60] hover:text-white hover:-translate-y-0.5 cursor-pointer">
            SIGNING
          </button>
        </header>
        {children}
      </div>
    </div>
  );
};

export default Layout
