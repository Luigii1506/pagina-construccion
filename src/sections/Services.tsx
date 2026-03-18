import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Zap,
  Droplets,
  Paintbrush,
  BrickWall,
  Wind,
  Trees,
  ArrowRight,
} from 'lucide-react';

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const services = [
    {
      icon: Zap,
      title: 'Electricidad',
      description: 'Instalaciones eléctricas industriales y residenciales, mantenimiento de tableros, cableado estructurado y soluciones de energía.',
      color: 'from-yellow-400 to-yellow-600',
      shadowColor: 'shadow-yellow-500/30',
    },
    {
      icon: Droplets,
      title: 'Plomería',
      description: 'Instalación y reparación de sistemas hidráulicos, detección de fugas, destape de drenajes y mantenimiento preventivo.',
      color: 'from-blue-400 to-blue-600',
      shadowColor: 'shadow-blue-500/30',
    },
    {
      icon: Paintbrush,
      title: 'Pintura',
      description: 'Pintura interior y exterior, recubrimientos industriales, impermeabilización y acabados de alta durabilidad.',
      color: 'from-purple-400 to-purple-600',
      shadowColor: 'shadow-purple-500/30',
    },
    {
      icon: BrickWall,
      title: 'Albañilería',
      description: 'Construcción de muros, losas, cimentaciones, acabados en concreto y reparaciones estructurales.',
      color: 'from-orange-400 to-orange-600',
      shadowColor: 'shadow-orange-500/30',
    },
    {
      icon: Wind,
      title: 'Aire Acondicionado',
      description: 'Instalación, mantenimiento y reparación de sistemas HVAC industriales y residenciales.',
      color: 'from-cyan-400 to-cyan-600',
      shadowColor: 'shadow-cyan-500/30',
    },
    {
      icon: Trees,
      title: 'Áreas Verdes',
      description: 'Diseño, instalación y mantenimiento de jardines corporativos y residenciales, poda y fertilización.',
      color: 'from-green-400 to-green-600',
      shadowColor: 'shadow-green-500/30',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' as const }
    }
  };

  return (
    <section id="servicios" ref={sectionRef} className="section-padding bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-industrial/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-64 h-64 bg-safety/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 bg-safety/10 text-safety-dark text-sm font-semibold rounded-full mb-4"
          >
            Nuestros Servicios
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Soluciones Integrales para{' '}
            <span className="text-industrial">Cada Necesidad</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-gray-600 text-lg"
          >
            Ofrecemos una amplia gama de servicios profesionales con los más altos 
            estándares de calidad y seguridad para la industria y el hogar.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -12, 
                transition: { duration: 0.3, ease: 'easeOut' } 
              }}
              className="group bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-shadow duration-500"
            >
              {/* Icon */}
              <motion.div
                className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg ${service.shadowColor} group-hover:shadow-xl transition-shadow duration-500`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <service.icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="font-montserrat font-bold text-xl text-gray-900 mb-3 group-hover:text-industrial transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Link */}
              <motion.a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-industrial font-semibold text-sm group/link"
                whileHover={{ x: 5 }}
              >
                <span className="relative">
                  Solicitar información
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-industrial group-hover/link:w-full transition-all duration-300" />
                </span>
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-industrial via-industrial-light to-industrial" />
          <motion.div
            className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0aDR2NGgtNHpNMjAgMjBoNHY0aC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"
            animate={{ x: [0, 20, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <div className="relative rounded-2xl p-8 lg:p-12 text-center text-white">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="font-montserrat font-bold text-2xl lg:text-3xl mb-4"
            >
              ¿Necesitas un servicio específico?
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 }}
              className="text-white/90 text-lg mb-8 max-w-2xl mx-auto"
            >
              Contáctanos y te ayudaremos a encontrar la mejor solución para tu proyecto, 
              ya sea industrial o residencial.
            </motion.p>
            <motion.a
              href="https://wa.me/526641234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-safety hover:bg-safety-dark text-white font-semibold rounded-xl transition-all duration-300 shadow-xl"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Hablar con un Especialista
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
