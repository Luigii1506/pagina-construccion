import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, MapPin, Calendar, ArrowRight, X } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  date: string;
  image: string;
  description: string;
  services: string[];
}

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Instalación Eléctrica Industrial',
      category: 'Industrial',
      location: 'Parque Industrial Tijuana',
      date: 'Enero 2024',
      image: '/images/proyecto-industrial-1.jpg',
      description: 'Instalación completa de sistema eléctrico para nave industrial de 5,000 m², incluyendo tableros de distribución, cableado estructurado y sistema de iluminación LED.',
      services: ['Electricidad Industrial', 'Iluminación LED', 'Tableros de Control'],
    },
    {
      id: 2,
      title: 'Remodelación Residencial',
      category: 'Residencial',
      location: 'Zona Río, Tijuana',
      date: 'Marzo 2024',
      image: '/images/proyecto-residencial-1.jpg',
      description: 'Remodelación completa de departamento de lujo con acabados de alta calidad, instalación de pisos de porcelanato, iluminación LED y diseño interior moderno.',
      services: ['Remodelación', 'Pintura', 'Pisos', 'Iluminación'],
    },
    {
      id: 3,
      title: 'Mantenimiento de Áreas Verdes',
      category: 'Corporativo',
      location: 'Otay, Tijuana',
      date: 'Febrero 2024',
      image: '/images/proyecto-areas-verdes.jpg',
      description: 'Diseño y mantenimiento de áreas verdes corporativas para complejo empresarial, incluyendo jardines, sistema de riego automatizado y iluminación paisajística.',
      services: ['Jardinería', 'Paisajismo', 'Riego Automatizado'],
    },
    {
      id: 4,
      title: 'Sistema HVAC Industrial',
      category: 'Industrial',
      location: 'Florido, Tijuana',
      date: 'Diciembre 2023',
      image: '/images/proyecto-hvac.jpg',
      description: 'Instalación de sistema de climatización industrial para planta manufacturera, con unidades HVAC de alta eficiencia y ductería optimizada.',
      services: ['Aire Acondicionado Industrial', 'Ductería', 'Mantenimiento HVAC'],
    },
  ];

  const stats = [
    { value: '500+', label: 'Proyectos Completados' },
    { value: '98%', label: 'Clientes Satisfechos' },
    { value: '15+', label: 'Años de Experiencia' },
    { value: '50+', label: 'Empresas Activas' },
  ];

  return (
    <section id="proyectos" ref={sectionRef} className="section-padding bg-white relative overflow-hidden">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 bg-safety/10 text-safety-dark text-sm font-semibold rounded-full mb-4"
            >
              Proyectos Realizados
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            >
              Nuestro Trabajo{' '}
              <span className="text-industrial">Habla por Nosotros</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-gray-600 text-lg"
            >
              Conoce algunos de los proyectos que hemos completado con éxito 
              para nuestros clientes en Tijuana y zona metropolitana.
            </motion.p>
          </div>

          <motion.a
            href="https://wa.me/526641234567"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-industrial hover:bg-industrial-dark text-white font-semibold rounded-xl transition-all duration-300 whitespace-nowrap"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Ver Todos los Proyectos
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.6 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedProject(project)}
              className="group relative bg-gray-50 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-72 lg:h-80 overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Category Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="absolute top-4 left-4"
                >
                  <span className="px-4 py-1.5 bg-safety text-white text-xs font-bold rounded-full uppercase tracking-wide">
                    {project.category}
                  </span>
                </motion.div>

                {/* View Icon */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1, scale: 1.1 }}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <ExternalLink className="w-5 h-5 text-white" />
                </motion.div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.h3
                    className="font-montserrat font-bold text-xl text-white mb-2 group-hover:text-safety transition-colors duration-300"
                  >
                    {project.title}
                  </motion.h3>
                  <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {project.date}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.9 + index * 0.1, type: 'spring' }}
              whileHover={{ y: -5 }}
              className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-industrial/5 transition-colors duration-300"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 1 + index * 0.1, type: 'spring', stiffness: 200 }}
                className="font-montserrat font-bold text-3xl lg:text-4xl text-industrial mb-1"
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="px-3 py-1 bg-safety text-white text-xs font-bold rounded-full uppercase tracking-wide mb-2 inline-block">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-montserrat font-bold text-2xl text-white">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {selectedProject.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {selectedProject.date}
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Servicios Realizados:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.services.map((service, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-industrial/10 text-industrial text-sm font-medium rounded-xl"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.a
                  href="https://wa.me/526641234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-4 bg-safety hover:bg-safety-dark text-white font-semibold rounded-xl transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cotizar Proyecto Similar
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
