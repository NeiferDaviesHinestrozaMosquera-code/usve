'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Award, Users } from 'lucide-react';
import ThreeScene from './ThreeScene';

const AnimatedSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Verificación Completa',
      description: 'Cada vehículo pasa por una inspección de 150 puntos antes de ser listado.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Zap,
      title: 'Proceso Rápido',
      description: 'Compra o vende tu vehículo en menos de 24 horas con nuestro proceso optimizado.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Award,
      title: 'Garantía Premium',
      description: 'Todos nuestros vehículos incluyen garantía extendida y soporte post-venta.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Comunidad Activa',
      description: 'Únete a más de 50,000 usuarios satisfechos en nuestra plataforma.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const stats = [
    { number: '15,000+', label: 'Vehículos Vendidos', suffix: '' },
    { number: '98', label: 'Satisfacción', suffix: '%' },
    { number: '24', label: 'Horas Promedio', suffix: 'h' },
    { number: '4.9', label: 'Valoración', suffix: '★' }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Fondo con gradiente animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,136,0.1),transparent_50%)]" />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Título principal */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Tecnología de{' '}
            <span className="gradient-text">Vanguardia</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Revolucionamos la experiencia de compra y venta de vehículos con 
            tecnología avanzada, procesos automatizados y una interfaz intuitiva.
          </p>
        </motion.div>

        {/* Sección 3D */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-20"
        >
          <div className="glass-effect rounded-3xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold mb-6 gradient-text">
                  Visualización 3D Interactiva
                </h3>
                <p className="text-lg text-white/80 mb-8">
                  Explora cada vehículo en detalle con nuestra tecnología de visualización 3D. 
                  Rota, acerca y examina cada aspecto antes de tomar tu decisión.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[var(--accent-color)] rounded-full animate-pulse" />
                    <span className="text-white/90">Vista 360° completa</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[var(--secondary-color)] rounded-full animate-pulse" />
                    <span className="text-white/90">Detalles de alta resolución</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[var(--tertiary-color)] rounded-full animate-pulse" />
                    <span className="text-white/90">Interacción en tiempo real</span>
                  </div>
                </div>
              </div>
              <div className="h-96 lg:h-[500px] rounded-2xl overflow-hidden glass-effect">
                <ThreeScene className="w-full h-full" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Características principales */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-2xl p-6 text-center hover:neon-glow transition-all duration-300 group"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:gradient-text transition-all duration-300">
                {feature.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Estadísticas animadas */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="glass-effect rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold gradient-text mb-4">
              Números que Hablan
            </h3>
            <p className="text-lg text-white/80">
              Nuestra trayectoria de éxito respaldada por datos reales
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: 1.2 + index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className="text-center group"
              >
                <div className="relative">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isVisible ? { scale: 1 } : {}}
                    transition={{ 
                      duration: 0.8, 
                      delay: 1.4 + index * 0.1,
                      type: "spring",
                      stiffness: 120
                    }}
                    className="text-4xl lg:text-5xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300"
                  >
                    {stat.number}{stat.suffix}
                  </motion.div>
                  <div className="text-white/70 text-sm lg:text-base font-medium">
                    {stat.label}
                  </div>
                  
                  {/* Efecto de pulso */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isVisible ? { 
                      scale: [0, 1.2, 0], 
                      opacity: [0, 0.6, 0] 
                    } : {}}
                    transition={{ 
                      duration: 2, 
                      delay: 1.6 + index * 0.2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-color)] -z-10"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Llamada a la acción */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-gradient-to-r from-[var(--accent-color)] to-[var(--secondary-color)] text-black font-bold text-lg rounded-xl hover:shadow-2xl hover:shadow-[var(--accent-color)]/30 transition-all duration-300"
          >
            Explorar Tecnología 3D
          </motion.button>
        </motion.div>
      </div>

      {/* Partículas flotantes de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute w-1 h-1 bg-[var(--accent-color)] rounded-full"
          />
        ))}
      </div>
    </section>
  );
};

export default AnimatedSection;

