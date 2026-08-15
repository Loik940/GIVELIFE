/**
 * Composant Navbar (Barre de navigation).
 * Fixé en haut de l'écran, il permet de naviguer rapidement vers les différentes sections de la page.
 * Gère également le menu burger pour la version mobile.
 */
import { useState, useEffect } from "react";
import { Button } from "../ui/Button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      // Offset for fixed header
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: "Pourquoi donner", id: "pourquoi-donner" },
    { name: "Les étapes", id: "premier-don" },
    { name: "Éligibilité", id: "eligibilite" },
    { name: "Centres", id: "centres" },
    { name: "FAQ", id: "faq" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/90 backdrop-blur-md shadow-sm' : 'bg-background/50 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo : Playfair Display */}
          <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div
              className="font-serif font-bold tracking-tight"
              style={{ fontSize: '36px', display: 'flex', alignItems: 'baseline', lineHeight: 1 }}
            >
              <span style={{ color: 'var(--color-foreground)' }}>G</span>
              <span style={{ position: 'relative', display: 'inline-block', color: 'var(--color-foreground)' }}>
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    position: 'absolute',
                    width: '10px', height: '14px',
                    left: '50%',
                    top: '-0.1em',
                    transform: 'translateX(-50%)',
                    display: 'block',
                  }}
                >
                  <path d="M12 2c0 0-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z" fill="#C0392B"/>
                </svg>
                ı
              </span>
              <span style={{ color: 'var(--color-foreground)' }}>ve</span>
              <span style={{ color: 'var(--color-primary)' }}>L</span>
              <span style={{ position: 'relative', display: 'inline-block', color: 'var(--color-primary)' }}>
                <svg
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{
                    position: 'absolute',
                    width: '10px', height: '14px',
                    left: '50%',
                    top: '-0.1em',
                    transform: 'translateX(-50%)',
                    display: 'block',
                  }}
                >
                  <path d="M12 2c0 0-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13z" fill="#C0392B"/>
                </svg>
                ı
              </span>
              <span style={{ color: 'var(--color-primary)' }}>fe</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <button 
                key={link.id} 
                onClick={() => scrollTo(link.id)} 
                className="text-[16px] font-bold text-foreground/80 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-2 py-1"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Button onClick={() => scrollTo('centres')} variant="secondary" className="gap-2 h-12 px-6 text-base">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              Trouver un centre
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-foreground/80 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded-lg z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu principal"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer (Slide Down) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-0 w-full bg-white shadow-2xl border-b border-border lg:hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6 h-[calc(100vh-80px)] overflow-y-auto">
              <nav className="flex flex-col gap-4">
                {navLinks.map(link => (
                  <button 
                    key={link.id} 
                    onClick={() => scrollTo(link.id)} 
                    className="text-left text-2xl font-bold text-foreground hover:text-primary transition-colors py-3 border-b border-border/50"
                  >
                    {link.name}
                  </button>
                ))}
              </nav>
              
              <div className="mt-6">
                <Button 
                  onClick={() => scrollTo('centres')} 
                  variant="secondary" 
                  size="lg" 
                  className="w-full gap-2 text-xl h-16"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  Trouver un centre
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
