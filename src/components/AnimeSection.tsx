'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, TrendingUp, Users, Award, Zap, Shield } from 'lucide-react';

const AnimeSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const numbersRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          animateElements();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateElements = async () => {
    // Importar anime.js dinámicamente
    const anime = (await import('animejs')).default;

    // Animar tarjetas de características
    anime({
      targets: cardsRef.current,
      translateY: [50, 0],
      opacity: [0, 1],
      scale: [0.8, 1],
      rotate: [5, 0],
      duration: 800,
      delay: anime.stagger(100),
      easing: 'easeOutElastic(1, .8)'
    });

    // Animar números con efecto de conteo
    numbersRef.current.forEach((numberEl, index) => {
      if (numberEl) {
        const finalValue = parseInt(numberEl.dataset.value || '0');
        const obj = { value: 0 };
        
        anime({
          targets: obj,
          value: finalValue,
          duration: 2000,
          delay: index * 200,
          easing: 'easeOutExpo',
          update: () => {
            numberEl.textContent = Math.round(obj.value).toLocaleString();
          }
        });
      }
    });

    // Animar elementos flotantes
    anime({
      targets: '.floating-element',
      translateY: [-20, 20],
      duration: 3000,
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
      delay: anime.stagger(200)
    });

    // Animar ondas de fondo
    anime({
      targets: '.wave-bg',
      d: [
        'M0,100 C150,200 350,0 500,100 L500,00 L0,0 Z',
        'M0,100 C150,0 350,200 500,100 L500,00 L0,0 Z'
      ],
      duration: 4000,
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutQuad'
    });
  };

  const features = [
    {
      icon: Shield,
      title: 'Seguridad Garantizada',
      description: 'Verificación exhaustiva de cada vehículo con certificación de calidad.',
      color: 'from-blue-500 to-blue-600',
      delay: 0
    },
    {
      icon: Zap,
      title: 'Proceso Instantáneo',
      description: 'Tecnología avanzada para transacciones rápidas y seguras.',
      color: 'from-yellow-500 to-orange-500',
      delay: 100
    },
    {
      icon: Users,
      title: 'Comunidad Global',
      description: 'Red mundial de compradores y vendedores verificados.',
      color: 'from-green-500 to-emerald-500',
      delay: 200
    },
    {
      icon: Award,
      title: 'Excelencia Reconocida',
      description: 'Premiados por la mejor experiencia en venta de vehículos.',
      color: 'from-purple-500 to-pink-500',
      delay: 300
    }
  ];

  const stats = [
    { value: 25000, label: 'Vehículos Vendidos', suffix: '+' },
    { value: 99, label: 'Satisfacción', suffix: '%' },
    { value: 150, label: 'Países', suffix: '+' },
    { value: 24, label: 'Soporte 24/7', suffix: 'h' }
  ];

  return (
    <section ref={sectionRef} className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Fondo animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
          <path
            className="wave-bg"
            d="M0,100 C150,200 350,0 500,100 L500,00 L0,0 Z"
            fill="url(#gradient1)"
            opacity="0.3"
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Elementos flotantes */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="floating-element absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        {/* Título principal */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 text-gray-900">
            Innovación en{' '}
            <span className="gradient-text">Movimiento</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre cómo estamos transformando la industria automotriz con 
            tecnología de vanguardia y experiencias excepcionales.
          </p>
        </motion.div>

        {/* Estadísticas animadas */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 surface rounded-2xl hover-lift"
            >
              <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                <span
                  ref={(el) => {
                    if (el) numbersRef.current[index] = el;
                  }}
                  data-value={stat.value}
                  className="gradient-text"
                >
                  0
                </span>
                <span className="gradient-text">{stat.suffix}</span>
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Características principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="surface rounded-2xl p-8 text-center hover-lift group opacity-0"
              style={{ transform: 'translateY(50px)' }}
            >
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:gradient-text transition-all duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Sección de testimonios animada */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="surface rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Lo que Dicen Nuestros{' '}
              <span className="gradient-text">Clientes</span>
            </h3>
            <div className="flex justify-center items-center space-x-2 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
              <span className="text-2xl font-bold text-gray-900 ml-2">4.9</span>
            </div>
            <p className="text-gray-600">Basado en más de 10,000 reseñas verificadas</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                role: "Compradora",
                comment: "Increíble experiencia. La visualización 3D me ayudó a tomar la decisión perfecta.",
                rating: 5
              },
              {
                name: "Carlos Ruiz",
                role: "Vendedor",
                comment: "Vendí mi coche en menos de 48 horas. El proceso fue súper fácil y transparente.",
                rating: 5
              },
              {
                name: "Ana Martín",
                role: "Compradora",
                comment: "El mejor servicio al cliente que he experimentado. Altamente recomendado.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center space-x-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.comment}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Llamada a la acción */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-12 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Únete a la Revolución
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default AnimeSection;

