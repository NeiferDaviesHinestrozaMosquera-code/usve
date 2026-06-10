import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import * as animeModule from 'animejs';
const anime = (animeModule as any).default || animeModule;
import { Star, MessageSquare, Quote, Heart, ArrowRight, Sparkles } from 'lucide-react';
import { Lang, translations } from '../i18n';

interface AnimeSectionProps {
  currentLang?: Lang;
}

const AnimeSection = ({ currentLang = 'es' }: AnimeSectionProps) => {
  const [activeReview, setActiveReview] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<HTMLDivElement>(null);

  const t = translations[currentLang];

  const numbers = [
    { target: 1240, label: t.numbersSection.vehiclesSold, suffix: '+' },
    { target: 99, label: t.numbersSection.satisfaction, suffix: '%' },
    { target: 24, label: t.numbersSection.averageHours, suffix: 'h' },
    { target: 4.9, label: t.numbersSection.rating, suffix: '/5', isFloat: true }
  ];

  const testimonials = [
    {
      name: currentLang === 'es' ? 'Mateo Silva' : 'Matthew Silva',
      role: currentLang === 'es' ? 'Comprador de Porsche Macan' : 'Porsche Macan Buyer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120',
      rating: 5,
      text: currentLang === 'es' 
        ? 'El visualizador 3D me ahorró horas de viaje. Pude inspeccionar el chasis, comprar de forma totalmente remota y me entregaron el coche lavado y con peritaje completo frente a mi casa.'
        : 'The interactive 3D rendering saved me countless showroom trips. I was able to buy remotely and they delivered my Macan fully verified right to my driveway.'
    },
    {
      name: 'Isabella Martínez',
      role: currentLang === 'es' ? 'Vendedora de Audi TFSI' : 'Audi TFSI Owner (Seller)',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120',
      rating: 5,
      text: currentLang === 'es'
        ? 'Publiqué mi coche con ellos y en 12 horas ya tenía tres ofertas premium encima de la mesa. El proceso completo de gestoría y transmisión fue gestionado por sus expertos de forma transparente.'
        : 'I posted my vehicle with their premium seller tool. Within 12 hours I got three competitive offers and their experts handled all safety transfers for me.'
    }
  ];

  // Anime.js counters and text stagger triggers
  useEffect(() => {
    if (!countersRef.current) return;

    // Trigger sequential count up on view intersection
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Staggered value count-up with animeJS
          anime({
            targets: '.counter-value',
            innerHTML: (el: any) => [0, parseFloat(el.getAttribute('data-target'))],
            round: 10, // Supports decimals
            easing: 'easeOutExpo',
            duration: 2500,
            delay: anime.stagger(150),
            update: (anim) => {
              // Ensure floats retain single-decimal representation
              const elList = document.querySelectorAll('.counter-value');
              elList.forEach((el) => {
                const targetVal = parseFloat(el.getAttribute('data-target') || '0');
                const isFloat = el.getAttribute('data-float') === 'true';
                if (isFloat) {
                  const curr = parseFloat((el as HTMLElement).innerText);
                  (el as HTMLElement).innerText = (curr / 10).toFixed(1);
                }
              });
            }
          });

          // Text heading fade-in transition
          anime({
            targets: '.stagger-anime-title',
            translateY: [30, 0],
            opacity: [0, 1],
            easing: 'easeOutElastic(1, .8)',
            duration: 1500
          });

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    observer.observe(countersRef.current);

    return () => observer.disconnect();
  }, []);

  const handleNextReview = () => {
    setActiveReview((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section ref={containerRef} className="py-24 bg-slate-900 border-t border-white/5 relative overflow-hidden">
      {/* AnimeJS floating shapes background (Atmospheric dust layer) */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-950 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        
        {/* Statistics Widgets */}
        <div 
          ref={countersRef} 
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 bg-slate-950/60 p-8 rounded-3xl border border-white/5 backdrop-blur-md mb-24"
        >
          {numbers.map((item, id) => (
            <div key={id} className="text-center group">
              <span className="text-xs font-bold text-white/45 uppercase tracking-wider mb-2.5 block">
                {item.label}
              </span>
              <div className="flex justify-center items-baseline text-3xl md:text-5xl font-black text-white group-hover:text-blue-400 transition-colors duration-300">
                <span 
                  className="counter-value inline-block" 
                  data-target={item.isFloat ? item.target * 10 : item.target}
                  data-float={item.isFloat ? "true" : "false"}
                >
                  0
                </span>
                <span className="text-blue-500 font-extrabold text-2xl md:text-4xl pl-0.5">{item.suffix}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Customer review stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
              <MessageSquare className="h-3.5 w-3.5 text-blue-400" />
              <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest">
                {currentLang === 'es' ? 'Testimonios' : 'Reviews'}
              </span>
            </div>

            <h3 className="stagger-anime-title text-2xl md:text-4xl font-extrabold text-white leading-tight opacity-0">
              {currentLang === 'es' ? 'La confianza de' : 'Trusted by thousands'}{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {currentLang === 'es' ? 'nuestra comunidad' : 'of automobile owners'}
              </span>
            </h3>

            <p className="text-white/50 text-xs md:text-sm font-medium leading-relaxed">
              {currentLang === 'es' 
                ? 'Conoce las vivencias reales de conductores que han transformado los trámites habituales en un proceso cómodo comandado des del salón de casa.'
                : 'Learn why customers rate our visual peritages and secure transactions with the highest industry scores.'}
            </p>
            
            <div className="pt-2 hidden lg:block">
              <button
                onClick={handleNextReview}
                className="px-5 py-2.5 bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-all duration-300 group"
              >
                <span>{currentLang === 'es' ? 'Siguiente Reseña' : 'Next Testimonial'}</span>
                <ArrowRight className="h-4 w-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              {/* Box decorations */}
              <div className="absolute top-0 right-0 -translate-y-6 translate-x-6 w-24 h-24 bg-blue-500/5 rounded-full blur-xl -z-10" />

              <motion.div
                key={activeReview}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="glass-effect rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl relative"
              >
                <Quote className="absolute top-6 right-6 h-10 w-10 text-white/5 pointer-events-none" />

                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonials[activeReview].avatar}
                    alt={testimonials[activeReview].name}
                    className="w-14 h-14 rounded-2xl object-cover border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-extrabold text-white text-base leading-tight">
                      {testimonials[activeReview].name}
                    </h4>
                    <p className="text-blue-400 text-xs font-bold mt-1">
                      {testimonials[activeReview].role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 mb-4">
                  {[...Array(testimonials[activeReview].rating)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current text-yellow-400" />
                  ))}
                </div>

                <p className="text-white/80 text-xs md:text-sm leading-relaxed italic font-medium">
                  "{testimonials[activeReview].text}"
                </p>
              </motion.div>
              
              <div className="flex justify-center gap-2 mt-6 lg:hidden">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveReview(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === activeReview ? 'bg-blue-500 w-5' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AnimeSection;
