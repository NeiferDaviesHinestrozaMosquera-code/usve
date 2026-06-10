import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Car, Menu, X, Globe, Heart, User, Sparkles, ShieldCheck } from 'lucide-react';
import { Lang, translations } from '../i18n';

interface HeaderProps {
  currentLang: Lang;
  onChangeLang: (lang: Lang) => void;
  activeView: string;
  onChangeView: (view: string) => void;
  isAdmin?: boolean;
}

const Header = ({ 
  currentLang = 'es', 
  onChangeLang, 
  activeView, 
  onChangeView,
  isAdmin = false
}: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  const t = translations[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: t.navigation.home },
    { id: 'vehicles', label: t.navigation.vehicles },
    { id: 'sell', label: t.navigation.sell },
    { id: 'financing', label: t.navigation.financing },
    { id: 'contact', label: t.navigation.contact },
  ];

  const languages = [
    { code: 'es' as Lang, label: 'Español' },
    { code: 'en' as Lang, label: 'English' },
    { code: 'fr' as Lang, label: 'Français' },
  ];

  const handleLangSelect = (code: Lang) => {
    onChangeLang(code);
    setShowLangDropdown(false);
  };

  const handleNavClick = (id: string) => {
    onChangeView(id);
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-3 shadow-lg shadow-black/20' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 group cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: 360, scale: 1.05 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20 text-white flex items-center justify-center border border-blue-400/25"
            >
              <Car className="h-5 w-5" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent group-hover:from-blue-400 group-hover:to-indigo-400 transition-all duration-300">
                AutoElite
              </span>
              <span className="text-[9px] font-bold text-blue-500 tracking-wider uppercase -mt-0.5">3D Experience</span>
            </div>
          </div>

          {/* Navegación Desktop */}
          <nav className="hidden lg:flex items-center space-x-1.5 p-1 bg-white/5 rounded-full border border-white/5 backdrop-blur-md">
            {menuItems.map((item) => {
              const isSelected = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-xs font-bold rounded-full transition-all duration-300 relative cursor-pointer ${
                    isSelected 
                      ? 'text-white' 
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="navTabActive"
                      className="absolute inset-0 bg-blue-600 rounded-full -z-10 shadow-md shadow-blue-600/10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Acciones Desktop */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Idiomas */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="px-3.5 py-1.5 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl text-xs font-bold text-white/80 hover:text-white flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Globe className="h-3.5 w-3.5" />
                <span className="uppercase">{currentLang}</span>
              </motion.button>
              
              <AnimatePresence>
                {showLangDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-32 bg-slate-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLangSelect(lang.code)}
                        className={`w-full px-4 py-2 text-left text-xs font-semibold hover:bg-white/5 transition-colors cursor-pointer ${
                          currentLang === lang.code ? 'text-blue-400' : 'text-white/70'
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Admin Panel Direct Link */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavClick('admin')}
              className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer transition-all duration-300 border ${
                activeView === 'admin'
                  ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/15'
                  : 'bg-white/5 border-white/5 hover:border-white/10 text-white/80 hover:text-white'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{currentLang === 'es' ? 'Admin' : 'Admin'}</span>
            </motion.button>
          </div>

          {/* Botón Menú Mobile */}
          <div className="flex lg:hidden items-center space-x-2">
            {/* Lang switcher para mobile rápido */}
            <button
              onClick={() => onChangeLang(currentLang === 'es' ? 'en' : currentLang === 'en' ? 'fr' : 'es')}
              className="p-2 bg-white/5 border border-white/5 rounded-lg text-white/80 hover:text-white flex items-center gap-1.5 text-xs font-bold uppercase"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{currentLang}</span>
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 text-white cursor-pointer"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú desplegable Mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-900 border-b border-white/5 overflow-hidden shadow-2xl backdrop-blur-md"
          >
            <div className="container mx-auto px-4 py-5 space-y-4 font-bold text-sm">
              <nav className="flex flex-col space-y-3">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left py-2 px-3 rounded-xl transition-all duration-300 cursor-pointer ${
                      activeView === item.id 
                        ? 'bg-blue-600/10 text-blue-400' 
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="h-px bg-white/5" />

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => handleNavClick('admin')}
                  className={`w-full py-3 px-3 rounded-xl flex items-center gap-2 cursor-pointer font-bold ${
                    activeView === 'admin' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white/5 text-white/80 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="h-4.5 w-4.5" />
                  <span>{currentLang === 'es' ? 'Panel de Administración' : 'Admin Panel'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
