'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const testimonials = [
    {
      name: 'María González',
      role: 'CEO, TechStart',
      content: 'Implementamos el chatbot en 2 semanas y redujimos consultas repetitivas en 65%. El ROI fue inmediato.',
      rating: 5,
      avatar: '👩‍💼',
    },
    {
      name: 'Carlos Ruiz',
      role: 'Director de Operaciones, E-Shop',
      content: 'Nuestros clientes están más satisfechos. El chatbot responde 24/7 y libera tiempo a nuestro equipo.',
      rating: 5,
      avatar: '👨‍💻',
    },
    {
      name: 'Ana Martínez',
      role: 'Gerente de Soporte, FinTech Pro',
      content: 'La mejor inversión del año. Ahorramos $15,000 mensuales en costos de soporte. Altamente recomendado.',
      rating: 5,
      avatar: '👩‍🔬',
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Lo que Dicen <span className="gradient-text">Nuestros Clientes</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Más de 500 empresas confían en nosotros
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="relative bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 shadow-lg"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-blue-200 dark:text-blue-900/30" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-6 relative z-10">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
