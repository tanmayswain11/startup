import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Lock } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'R&D', path: '/r-and-d' },
  { name: 'Tech Blogs', path: '/blogs' },
  { name: 'Team', path: '/team' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Feedback', path: '/feedback' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-brutal-bg/90 backdrop-blur-sm border-b-4 border-black py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between ${isScrolled ? 'bg-transparent' : 'bg-white border-4 border-black shadow-brutal'} rounded-2xl px-6 py-3 transition-all duration-300`}>
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-brutal-lime border-4 border-black rounded-lg flex items-center justify-center font-black text-xl rotate-3 shadow-brutal-sm group-hover:rotate-0 transition-transform">
                S
              </div>
              <span className="hidden sm:inline-block text-xl font-black tracking-tighter uppercase text-black">
                Syncraxis
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wide transition-all border-2 border-transparent ${
                    location.pathname === link.path
                      ? 'bg-brutal-yellow border-black shadow-brutal-sm'
                      : 'text-gray-800 hover:border-black hover:bg-white hover:shadow-brutal-hover hover:-translate-y-[2px]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link to="/contact" className="brutal-btn bg-brutal-lime text-sm py-2.5 px-6">
                Let's Talk
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 bg-brutal-yellow border-4 border-black shadow-brutal-sm rounded-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} className="text-black font-black" /> : <Menu size={24} className="text-black font-black" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-brutal-purple pt-28 pb-8 px-6 flex flex-col justify-between"
          >
            <div className="absolute inset-x-4 top-24 bottom-4 border-8 border-black rounded-3xl bg-brutal-bg p-6 flex flex-col">
              <nav className="flex flex-col gap-4 flex-1 overflow-y-auto pt-6">
                {navLinks.map((link, i) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`block text-3xl font-black uppercase tracking-tighter py-3 border-b-4 border-black/10 ${
                      location.pathname === link.path ? 'text-brutal-lime drop-shadow-[2px_2px_0px_#000]' : 'text-black'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              <div className="mt-8">
                <Link
                  to="/contact"
                  className="brutal-btn bg-brutal-lime w-full block text-center py-4 text-xl"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Let's Talk
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
