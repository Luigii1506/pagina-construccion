import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  type: 'Industrial' | 'Residencial';
}

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay]);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Carlos Martínez',
      company: 'TecnoMaquila S.A.',
      role: 'Gerente de Operaciones',
      content: 'BJZ ha sido nuestro aliado estratégico por más de 5 años. Su equipo de mantenimiento industrial es altamente profesional y responde rápidamente a cualquier emergencia. Han mantenido nuestras instalaciones en óptimas condiciones.',
      rating: 5,
      type: 'Industrial',
    },
    {
      id: 2,
      name: 'María González',
      company: 'Residencial Las Palmas',
      role: 'Administradora',
      content: 'Contratamos a BJZ para el mantenimiento de áreas comunes y jardines de nuestra privada. El servicio es impecable, siempre puntuales y con excelente actitud. Los residentes están muy satisfechos.',
      rating: 5,
      type: 'Residencial',
    },
    {
      id: 3,
      name: 'Roberto Sánchez',
      company: 'Industrias del Norte',
      role: 'Director de Planta',
      content: 'Realizaron la instalación eléctrica completa de nuestra nueva nave industrial. El trabajo fue impecable, cumplieron con todos los plazos y normativas. Sin duda los recomiendo ampliamente.',
      rating: 5,
      type: 'Industrial',
    },
    {
      id: 4,
      name: 'Ana López',
      company: 'Hogar',
      role: 'Propietaria',
      content: 'Remodelaron mi cocina y baños completamente. Quedé encantada con el resultado. El equipo fue muy respetuoso, limpio y profesional. El presupuesto fue justo y sin sorpresas.',
      rating: 5,
      type: 'Residencial',
    },
    {
      id: 5,
      name: 'Javier Hernández',
      company: 'Logística del Pacífico',
      role: 'Gerente de Mantenimiento',
      content: 'Excelente servicio de aire acondicionado industrial. Instalaron un sistema HVAC eficiente que ha reducido nuestros costos de energía. Su soporte técnico es de primera.',
      rating: 5,
      type: 'Industrial',
    },
  ];

  const nextTestimonial = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const stats = [
    { value: '4.9/5', label: 'Calificación Promedio' },
    { value: '500+', label: 'Reseñas Positivas' },
    { value: '98%', label: 'Recomiendan Nuestros Servicios' },
    { value: '85%', label: 'Clientes Recurrentes' },
  ];

  return (
    <section ref={sectionRef} className="section-padding bg-industrial relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-safety/10 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 bg-white/10 text-white text-sm font-semibold rounded-full mb-4"
          >
            Testimonios
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Lo que Dicen Nuestros{' '}
            <span className="text-safety">Clientes</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-white/80 text-lg"
          >
            La satisfacción de nuestros clientes es nuestro mejor referido. 
            Conoce las experiencias de quienes han confiado en nosotros.
          </motion.p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop Grid */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              const index = (currentIndex + offset) % testimonials.length;
              const testimonial = testimonials[index];
              return (
                <motion.div
                  key={`${testimonial.id}-${offset}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + offset * 0.1, duration: 0.5 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                >
                  <Quote className="w-10 h-10 text-safety mb-4" />
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-safety fill-safety" />
                    ))}
                  </div>
                  <p className="text-white/90 leading-relaxed mb-6">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-safety to-safety-dark rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-white/70 text-sm">{testimonial.role}</div>
                      <div className="text-safety text-sm">{testimonial.company}</div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <span className="px-3 py-1 bg-white/10 text-white/80 text-xs rounded-full">
                      {testimonial.type}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Carousel */}
          <div className="lg:hidden relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.4 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
              >
                <Quote className="w-10 h-10 text-safety mb-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-safety fill-safety" />
                  ))}
                </div>
                <p className="text-white/90 leading-relaxed mb-6">
                  "{testimonials[currentIndex].content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-safety to-safety-dark rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {testimonials[currentIndex].name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonials[currentIndex].name}</div>
                    <div className="text-white/70 text-sm">{testimonials[currentIndex].role}</div>
                    <div className="text-safety text-sm">{testimonials[currentIndex].company}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <motion.button
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setAutoplay(false);
                    setCurrentIndex(index);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-safety w-8' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="font-montserrat font-bold text-2xl lg:text-3xl text-safety mb-1">
                {stat.value}
              </div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
