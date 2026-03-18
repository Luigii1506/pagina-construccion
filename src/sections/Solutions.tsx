import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Building2,
  Home,
  Factory,
  Wrench,
  TreePine,
  Sparkles,
  FileText,
  HardHat,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

const Solutions = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const industrialServices = [
    { icon: Building2, label: 'Construcción de Naves' },
    { icon: Wrench, label: 'Remodelación Industrial' },
    { icon: Factory, label: 'Mantenimiento Industrial' },
    { icon: ZapIcon, label: 'Instalaciones Eléctricas' },
    { icon: WindIcon, label: 'Aire Acondicionado Industrial' },
  ];

  const residentialServices = [
    { icon: Home, label: 'Construcción' },
    { icon: Wrench, label: 'Remodelación' },
    { icon: TreePine, label: 'Jardinería' },
    { icon: Sparkles, label: 'Limpieza' },
    { icon: HardHat, label: 'Mantenimiento' },
    { icon: FileText, label: 'Trámites' },
  ];

  const industrialFeatures = [
    'Cumplimiento de normas internacionales',
    'Personal certificado en seguridad industrial',
    'Equipos especializados de alta capacidad',
    'Disponibilidad 24/7 para emergencias',
    'Reportes detallados de avance',
  ];

  const residentialFeatures = [
    'Atención personalizada a cada proyecto',
    'Presupuestos claros y sin sorpresas',
    'Materiales de primera calidad',
    'Garantía en todos los trabajos',
    'Respeto por los espacios y tiempos',
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.7,
        ease: 'easeOut' as const
      }
    })
  };

  return (
    <section ref={sectionRef} className="section-padding bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-industrial/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 bg-industrial/10 text-industrial text-sm font-semibold rounded-full mb-4"
          >
            Nuestras Soluciones
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Servicios Adaptados a tu{' '}
            <span className="text-industrial">Sector</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-gray-600 text-lg"
          >
            Entendemos las necesidades específicas de cada tipo de cliente y 
            ofrecemos soluciones personalizadas para cada sector.
          </motion.p>
        </div>

        {/* Solutions Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Industrial Solutions */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
          >
            <div className="relative h-56 overflow-hidden group">
              <motion.img
                src="/images/proyecto-industrial-1.jpg"
                alt="Soluciones Industriales"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-5 left-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="flex items-center gap-2 text-white/90 mb-2"
                >
                  <Factory className="w-5 h-5" />
                  <span className="text-sm font-medium tracking-wide uppercase">Sector Industrial</span>
                </motion.div>
                <h3 className="font-montserrat font-bold text-2xl text-white">
                  Soluciones Industriales
                </h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Servicios especializados para naves industriales, maquiladoras y 
                plantas de manufactura en Tijuana y zona metropolitana.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {industrialServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-xl hover:bg-industrial/5 transition-colors"
                  >
                    <service.icon className="w-4 h-4 text-industrial" />
                    <span className="text-sm text-gray-700">{service.label}</span>
                  </motion.div>
                ))}
              </div>
              <div className="space-y-2.5 mb-6">
                {industrialFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 + index * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-safety flex-shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </motion.div>
                ))}
              </div>
              <motion.a
                href="https://wa.me/526641234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-industrial hover:bg-industrial-dark text-white font-semibold rounded-xl transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cotizar Proyecto Industrial
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Residential Solutions */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
          >
            <div className="relative h-56 overflow-hidden group">
              <motion.img
                src="/images/proyecto-residencial-1.jpg"
                alt="Soluciones Residenciales"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-5 left-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 }}
                  className="flex items-center gap-2 text-white/90 mb-2"
                >
                  <Home className="w-5 h-5" />
                  <span className="text-sm font-medium tracking-wide uppercase">Sector Residencial</span>
                </motion.div>
                <h3 className="font-montserrat font-bold text-2xl text-white">
                  Soluciones Residenciales
                </h3>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Servicios completos para casas, privadas, departamentos y oficinas 
                en Tijuana, con atención personalizada y resultados garantizados.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {residentialServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.8 + index * 0.05 }}
                    className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-xl hover:bg-safety/5 transition-colors"
                  >
                    <service.icon className="w-4 h-4 text-safety" />
                    <span className="text-sm text-gray-700">{service.label}</span>
                  </motion.div>
                ))}
              </div>
              <div className="space-y-2.5 mb-6">
                {residentialFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1 + index * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-safety flex-shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </motion.div>
                ))}
              </div>
              <motion.a
                href="https://wa.me/526641234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-safety hover:bg-safety-dark text-white font-semibold rounded-xl transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Cotizar Proyecto Residencial
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Icon components
function ZapIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function WindIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" />
    </svg>
  );
}

export default Solutions;
