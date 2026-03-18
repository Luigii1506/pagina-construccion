import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle, Target, Heart, Lightbulb } from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const values = [
    {
      icon: Target,
      title: 'Compromiso',
      description: 'Cumplimos con cada proyecto en tiempo y forma, superando expectativas.',
    },
    {
      icon: Heart,
      title: 'Integridad',
      description: 'Actuamos con honestidad, ética y transparencia en cada servicio.',
    },
    {
      icon: Lightbulb,
      title: 'Innovación',
      description: 'Aplicamos las mejores técnicas y tecnologías del sector.',
    },
    {
      icon: CheckCircle,
      title: 'Calidad',
      description: 'Garantizamos excelencia en cada detalle de nuestro trabajo.',
    },
  ];

  const features = [
    'Personal altamente capacitado y certificado',
    'Equipos y herramientas de última generación',
    'Cumplimiento de normas de seguridad',
    'Atención personalizada y cercana',
    'Presupuestos transparentes sin sorpresas',
    'Garantía en todos nuestros servicios',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
    }
  };

  return (
    <section id="nosotros" ref={sectionRef} className="section-padding bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-industrial/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-safety/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <motion.div 
              className="relative rounded-2xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src="/images/equipo-trabajo.jpg"
                alt="Equipo BJZ trabajando"
                className="w-full h-auto object-cover"
              />
              {/* Experience Badge */}
              <motion.div 
                className="absolute bottom-6 right-6 bg-gradient-to-br from-safety to-safety-dark text-white rounded-2xl p-5 shadow-xl"
                initial={{ scale: 0, rotate: -10 }}
                animate={isInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="font-montserrat font-bold text-4xl">15+</div>
                <div className="text-sm text-white/90">Años de<br/>Experiencia</div>
              </motion.div>
            </motion.div>
            {/* Decorative Element */}
            <motion.div 
              className="absolute -z-10 -bottom-6 -left-6 w-full h-full bg-industrial/10 rounded-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            />
          </motion.div>

          {/* Content Side */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 bg-industrial/10 text-industrial text-sm font-semibold rounded-full mb-4"
            >
              Sobre Nosotros
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            >
              Tu Socio Confiable en{' '}
              <span className="text-industrial">Servicios Industriales</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="space-y-4 text-gray-600 text-lg leading-relaxed mb-8"
            >
              <p>
                Somos una empresa <strong className="text-gray-900">íntegramente de Tijuana</strong> que ofrece 
                diversos servicios a la industria maquiladora y al sector residencial de nuestra comunidad.
              </p>
              <p>
                Contamos con equipos compuestos por <strong className="text-gray-900">profesionales y especialistas</strong>, 
                enfocados en satisfacer las necesidades del cliente, cuyo alto compromiso y valores éticos 
                son un factor diferenciador.
              </p>
            </motion.div>

            {/* Features List */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="grid sm:grid-cols-2 gap-3 mb-10"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-3 group"
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <CheckCircle className="w-5 h-5 text-safety flex-shrink-0 mt-0.5 group-hover:text-industrial transition-colors" />
                  </motion.div>
                  <span className="text-gray-700 text-sm">{feature}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 text-center group cursor-default"
            >
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-industrial to-industrial-light rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-safety group-hover:to-safety-dark transition-all duration-500"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <value.icon className="w-7 h-7 text-white" />
              </motion.div>
              <h3 className="font-montserrat font-bold text-lg text-gray-900 mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
