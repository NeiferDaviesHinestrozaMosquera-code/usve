import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Sparkles, Star, Trophy, Users } from 'lucide-react';
import { Lang, translations } from '../i18n';
import ThreeScene from './ThreeScene';

interface HeroProps {
  currentLang: Lang;
  onSearch: (query: string, location: string) => void;
  onSelectCategory: (category: string) => void;
  selectedCategory: string;
}

const Hero = ({ 
  currentLang = 'es', 
  onSearch, 
  onSelectCategory,
  selectedCategory
}: HeroProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const t = translations[currentLang];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery, selectedLocation);
  };

  const categories = [
    { id: 'all', label: currentLang === 'es' ? 'Todos' : currentLang === 'fr' ? 'Tous' : 'All' },
    { id: 'sports', label: t.categories.sports },
    { id: 'suv', label: t.categories.suv },
    { id: 'sedan', label: t.categories.sedan },
  ];

  const statItems = [
    { value: '5K+', label: t.numbersSection.vehiclesSold, icon: Trophy, color: 'text-yellow-400' },
    { value: '99%', label: t.numbersSection.satisfaction, icon: Users, color: 'text-blue-400' },
    { value: '4.8', label: t.numbersSection.rating, icon: Star, color: 'text-amber-500' },
  ];

  const popularLocations = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla'];

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Luces sutiles de fondo (Atmospheric glow) */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-blue-500/10 blur-[90px] -z-10 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[110px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Columna Izquierda: Información de Marketing y Búsqueda */}
          <div className="lg:col-span-7 flex flex-col space-y-7 text-center lg:text-left">
            
            {/* Tag Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-blue-600/10 border border-blue-500/25 rounded-full w-fit mx-auto lg:mx-0 shadow-lg shadow-blue-500/5"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-400 animate-pulse" />
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">
                {currentLang === 'es' ? 'Plataforma Interactiva 3D' : 'Interactive 3D Showroom'}
              </span>
            </motion.div>

            {/* Encabezado Principal */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-3xl md:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight"
              >
                {t.hero.title}{' '}
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent px-1 relative">
                  {t.hero.titleHighlight}
                  <span className="absolute bottom-1.5 left-0 right-0 h-1 bg-blue-500/10" />
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium"
              >
                {t.hero.subtitle}
              </motion.p>
            </div>

            {/* Barra de Búsqueda Interactiva */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="w-full max-w-xl mx-auto lg:mx-0"
            >
              <form onSubmit={handleSearchSubmit} className="glass-effect p-2 rounded-2xl border border-white/10 shadow-2xl flex flex-col sm:flex-row gap-2">
                <div className="flex-1 flex items-center px-3.5 gap-2.5 py-1.5">
                  <Search className="h-4.5 w-4.5 text-white/40 group-focus-within:text-blue-400 transition-colors" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-white placeholder-white/30 text-xs md:text-sm font-semibold focus:outline-none"
                    placeholder={t.hero.searchPlaceholder}
                  />
                </div>
                
                <div className="flex items-center px-3.5 border-t sm:border-t-0 sm:border-l border-white/5 py-1.5 gap-2">
                  <MapPin className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="bg-transparent text-white text-xs md:text-sm font-semibold focus:outline-none w-full sm:w-28 cursor-pointer"
                  >
                    <option value="" className="bg-slate-900">{t.hero.location}</option>
                    {popularLocations.map(loc => (
                      <option key={loc} value={loc} className="bg-slate-900">{loc}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer transition-all duration-300 sm:w-auto"
                >
                  {t.hero.searchButton}
                </button>
              </form>
            </motion.div>

            {/* Botoneras Categorías Rápidas */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2"
            >
              <span className="text-[11px] font-bold text-white/40 uppercase tracking-wider mr-2">
                {currentLang === 'es' ? 'Colección:' : 'Show:'}
              </span>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-2 text-[11px] font-bold rounded-full transition-all duration-300 border cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/10'
                      : 'bg-white/5 border-white/5 text-white/60 hover:border-white/10 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </motion.div>

          </div>

          {/* Columna Derecha: Renderizador de coche 3D WebGL con controles */}
          <div className="lg:col-span-5 relative flex items-center justify-center h-[380px] lg:h-[450px]">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="glass-effect rounded-3xl w-full h-full overflow-hidden border border-white/10 shadow-2xl relative"
            >
              {/* Cargando overlay */}
              <div className="absolute top-4 left-4 z-20 px-3.5 py-1.5 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/5 text-[10px] font-bold text-white/90 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                <span>3D AutoRenderer Active</span>
              </div>

              {/* Tres configuraciones del coche */}
              <div className="absolute bottom-4 right-4 z-20 flex gap-1.5">
                <span className="text-[9px] font-bold text-white/40 uppercase self-center bg-slate-950/60 p-1 rounded px-2">Drag to rotate</span>
              </div>

              {/* ThreeJS Stage View */}
              <ThreeScene vehicleType={selectedCategory as any} />
            </motion.div>
          </div>

        </div>

        {/* Quick Highlights Info Grid */}
        <div className="grid grid-cols-3 gap-3 md:gap-6 mt-16 max-w-4xl mx-auto border-t border-white/5 pt-12">
          {statItems.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                className="flex flex-col md:flex-row items-center gap-3 text-center md:text-left justify-center py-2.5 px-1.5 bg-white/5 border border-white/5 rounded-2xl"
              >
                <div className={`p-2.5 bg-white/5 rounded-xl border border-white/5 ${stat.color}`}>
                  <Icon className="h-4.5 w-4.5 shrink-0" />
                </div>
                <div>
                  <div className="text-lg md:text-2xl font-extrabold text-white leading-tight">{stat.value}</div>
                  <div className="text-[10px] md:text-xs text-white/50 font-bold tracking-tight">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Hero;
