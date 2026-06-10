import { motion } from 'motion/react';
import { ShieldCheck, Timer, Award, Heart, HelpCircle, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { Lang, translations } from '../i18n';

interface AnimatedSectionProps {
  currentLang?: Lang;
}

const AnimatedSection = ({ currentLang = 'es' }: AnimatedSectionProps) => {
  const t = translations[currentLang];

  const features = [
    {
      title: t.features.verification.title,
      description: t.features.verification.description,
      icon: ShieldCheck,
      color: 'from-blue-500 to-indigo-600',
      shadowColor: 'shadow-blue-500/20',
      checklist: [
        currentLang === 'es' ? 'Revisión motor y caja' : 'Engine & gearbox diagnosis',
        currentLang === 'es' ? 'Historial CARFAX verificado' : 'CARFAX verified history',
        currentLang === 'es' ? 'Prueba estática 3D' : '3D static evaluation'
      ]
    },
    {
      title: t.features.fastProcess.title,
      description: t.features.fastProcess.description,
      icon: Timer,
      color: 'from-amber-500 to-orange-600',
      shadowColor: 'shadow-amber-500/20',
      checklist: [
        currentLang === 'es' ? 'Tasación digital instantánea' : 'Instant digital pricing',
        currentLang === 'es' ? 'Pago recibido en 2h' : 'Payment finalized within 2h',
        currentLang === 'es' ? 'Gestoría y transferencia' : 'Agency and transfers done'
      ]
    },
    {
      title: t.features.warranty.title,
      description: t.features.warranty.description,
      icon: Award,
      color: 'from-emerald-500 to-teal-600',
      shadowColor: 'shadow-emerald-500/20',
      checklist: [
        currentLang === 'es' ? 'Garantía oficial AutoElite' : 'AutoElite official warranty',
        currentLang === 'es' ? 'Cobertura a nivel nacional' : 'Nationwide coverage included',
        currentLang === 'es' ? 'Asistencia en viaje 24/7' : 'Roadside assistance 24/7'
      ]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative">
        
        {/* Cabezal de la Sección */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-flex items-center space-x-1.5 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full"
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest">
              {currentLang === 'es' ? 'Nuestras Garantías' : 'Why AutoElite?'}
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-4xl font-extrabold text-white tracking-tight"
          >
            {currentLang === 'es' ? 'La forma elegante de' : 'A modern aesthetic approach to'}{' '}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              {currentLang === 'es' ? 'comprar y vender' : 'used automobiles'}
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/50 text-xs md:text-sm max-w-lg mx-auto font-medium"
          >
            {currentLang === 'es' 
              ? 'Ofrecemos una experiencia boutique que destierra la desconfianza del mercado de ocasión mediante transparencia radical y peritaje experto.'
              : 'Our boutique model eradicates typical used car service uncertainty with strict, professional expert quality checkpoints.'}
          </motion.p>
        </div>

        {/* Feature Cards Bento Row */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="glass-effect rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-500 group flex flex-col justify-between"
              >
                <div>
                  {/* Floating Icon in custom gradients */}
                  <div className={`w-12 h-12 bg-gradient-to-br ${feat.color} rounded-xl flex items-center justify-center text-white mb-6 shadow-lg ${feat.shadowColor} border border-white/10`}>
                    <Icon className="h-5.5 w-5.5 shrink-0" />
                  </div>

                  <h3 className="text-[17px] font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {feat.title}
                  </h3>
                  
                  <p className="text-xs md:text-sm text-white/50 leading-relaxed font-medium mb-6">
                    {feat.description}
                  </p>
                </div>

                {/* Technical highlights bullet points */}
                <ul className="space-y-2 pt-4 border-t border-white/5 text-[11px] font-bold text-white/85">
                  {feat.checklist.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default AnimatedSection;
