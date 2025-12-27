import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { equipmentCategories, cerealCategories, whatsappNumber } from '@/data/products';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMenu(null);
  }, [location]);

  const navItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Equipamiento Avícola y Porcino', path: '/equipamiento', hasMenu: true },
    { name: 'Catálogo de Cereales', path: '/cereales', hasMenu: true },
    { name: 'Nuestra Empresa', path: '/empresa' },
    { name: 'Contacto', path: '/contacto' },
  ];

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=Hola, me gustaría recibir asesoramiento sobre sus productos.`, '_blank');
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled 
            ? 'bg-card/95 backdrop-blur-md shadow-md py-2' 
            : 'bg-transparent py-4'
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className={cn(
                "text-2xl md:text-3xl font-serif font-bold transition-colors duration-300",
                isScrolled ? "text-primary" : "text-primary-foreground"
              )}>
                SANAVI
              </div>
              <div className={cn(
                "text-xs md:text-sm font-medium tracking-widest uppercase transition-colors duration-300",
                isScrolled ? "text-muted-foreground" : "text-primary-foreground/80"
              )}>
                Americana
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => item.hasMenu && setActiveMenu(item.name)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    to={item.path}
                    className={cn(
                      "px-4 py-2 text-sm font-medium transition-colors duration-200 flex items-center gap-1 rounded-md",
                      isScrolled 
                        ? "text-foreground hover:text-primary hover:bg-muted" 
                        : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10",
                      location.pathname === item.path && (isScrolled ? "text-primary" : "text-primary-foreground")
                    )}
                  >
                    {item.name}
                    {item.hasMenu && <ChevronDown className="w-4 h-4" />}
                  </Link>

                  {/* Mega Menu */}
                  <AnimatePresence>
                    {item.hasMenu && activeMenu === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-[600px] bg-card rounded-xl shadow-lg border border-border overflow-hidden"
                      >
                        <div className="p-6">
                          <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                            {item.name === 'Equipamiento Avícola y Porcino' 
                              ? 'Categorías de Equipamiento' 
                              : 'Cereales y Subproductos'}
                          </h3>
                          <div className="grid grid-cols-2 gap-2">
                            {(item.name === 'Equipamiento Avícola y Porcino' 
                              ? equipmentCategories.slice(0, 12) 
                              : cerealCategories.slice(0, 12)
                            ).map((category, index) => (
                              <motion.div
                                key={category.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.03 }}
                              >
                                <Link
                                  to={`${item.path}/${category.slug}`}
                                  className="block px-3 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                                >
                                  {category.name}
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                          <Link
                            to={item.path}
                            className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:text-primary/80"
                          >
                            Ver todo el catálogo →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button 
                variant="whatsapp" 
                size="sm"
                onClick={handleWhatsAppClick}
                className="gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Hablar con un asesor
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-2 rounded-md transition-colors",
                isScrolled ? "text-foreground" : "text-primary-foreground"
              )}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 bg-card lg:hidden pt-20"
          >
            <nav className="container-custom py-6 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block px-4 py-3 text-lg font-medium text-foreground hover:text-primary hover:bg-muted rounded-lg transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-6 space-y-3">
                <Button 
                  variant="whatsapp" 
                  size="lg"
                  className="w-full gap-2"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle className="w-5 h-5" />
                  Hablar con un asesor
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="w-full gap-2"
                  asChild
                >
                  <a href="tel:+59894409409">
                    <Phone className="w-5 h-5" />
                    Llamar ahora
                  </a>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
