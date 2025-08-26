'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Star } from 'lucide-react';

const Hero = () => {
  const circleRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animación simple con CSS en lugar de anime.js para evitar problemas de hidratación
    if (circleRef.current) {
      circleRef.current.style.animation = 'spin 20s linear infinite';
    }
  }, []);

  const searchCategories = [
    { icon: '🚗', label: 'Sedán', count: '1,234' },
    { icon: '🚙', label: 'SUV', count: '856' },
    { icon: '🏎️', label: 'Deportivo', count: '342' },
    { icon: '🚐', label: 'Familiar', count: '567' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Fondo animado */}
      <div className="absolute inset-0 z-0">
        {/* Círculo principal animado */}
        <div
          ref={circleRef}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 lg:w-[600px] lg:h-[600px]"
          style={{ animation: 'spin 20s linear infinite' }}
        >
          <div className="relative w-full h-full">
            {/* Anillo exterior */}
            <div className="absolute inset-0 rounded-full border-2 border-gradient-to-r from-[var(--accent-color)] via-[var(--secondary-color)] to-[var(--tertiary-color)] opacity-30"></div>
            
            {/* Anillo medio */}
            <div className="absolute inset-8 rounded-full border border-[var(--accent-color)] opacity-50"></div>
            
            {/* Líneas radiales */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 w-0.5 bg-gradient-to-t from-transparent via-[var(--accent-color)] to-transparent opacity-40"
                style={{
                  height: '40%',
                  transformOrigin: 'bottom',
                  transform: `translate(-50%, -100%) rotate(${i * 30}deg)`,
                }}
              />
            ))}
            
            {/* Centro con icono de coche */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 lg:w-32 lg:h-32 rounded-full glass-effect flex items-center justify-center neon-glow">
              <span className="text-4xl lg:text-5xl">🚗</span>
            </div>
          </div>
        </div>

        {/* Puntos flotantes */}
        <div ref={dotsRef} className="absolute inset-0">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-[var(--accent-color)] rounded-full opacity-50 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Encuentra tu{' '}
            <span className="gradient-text">vehículo perfecto</span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl lg:text-2xl text-white/80 mb-12 max-w-2xl mx-auto"
          >
            La plataforma más avanzada para comprar y vender vehículos usados. 
            Tecnología de vanguardia, precios justos y experiencia excepcional.
          </motion.p>

          {/* Buscador principal */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass-effect rounded-2xl p-6 lg:p-8 mb-12 max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Buscar por marca, modelo o año..."
                    className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-[var(--accent-color)] transition-colors"
                  />
                </div>
              </div>
              
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 h-5 w-5" />
                <select className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[var(--accent-color)] transition-colors appearance-none">
                  <option value="">Ubicación</option>
                  <option value="madrid">Madrid</option>
                  <option value="barcelona">Barcelona</option>
                  <option value="valencia">Valencia</option>
                  <option value="sevilla">Sevilla</option>
                </select>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[var(--accent-color)] to-[var(--secondary-color)] text-black font-semibold rounded-xl hover:shadow-lg hover:shadow-[var(--accent-color)]/25 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Search className="h-5 w-5" />
                <span>Buscar</span>
              </motion.button>
            </div>
            
            {/* Filtros rápidos */}
            <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-white/10">
              <button className="flex items-center space-x-2 px-4 py-2 glass-effect rounded-lg hover:neon-glow transition-all duration-300">
                <Filter className="h-4 w-4" />
                <span className="text-sm">Filtros avanzados</span>
              </button>
              <button className="px-4 py-2 glass-effect rounded-lg hover:neon-glow transition-all duration-300 text-sm">
                Precio: €5,000 - €50,000
              </button>
              <button className="px-4 py-2 glass-effect rounded-lg hover:neon-glow transition-all duration-300 text-sm">
                Año: 2018+
              </button>
              <button className="px-4 py-2 glass-effect rounded-lg hover:neon-glow transition-all duration-300 text-sm">
                Km: &lt; 100,000
              </button>
            </div>
          </motion.div>

          {/* Categorías populares */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-2xl mx-auto"
          >
            {searchCategories.map((category, index) => (
              <motion.div
                key={category.label}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-effect rounded-xl p-6 text-center hover:neon-glow transition-all duration-300 cursor-pointer"
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-white mb-1">{category.label}</h3>
                <p className="text-sm text-white/60">{category.count} disponibles</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Estadísticas */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-wrap justify-center gap-8 mt-16 text-center"
          >
            <div>
              <div className="text-3xl lg:text-4xl font-bold gradient-text">15,000+</div>
              <div className="text-white/60">Vehículos disponibles</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold gradient-text">98%</div>
              <div className="text-white/60">Satisfacción del cliente</div>
            </div>
            <div>
              <div className="flex items-center justify-center space-x-1 text-3xl lg:text-4xl font-bold">
                <span className="gradient-text">4.9</span>
                <Star className="h-6 w-6 text-yellow-400 fill-current" />
              </div>
              <div className="text-white/60">Valoración promedio</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;

