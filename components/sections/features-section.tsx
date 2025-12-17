'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Bot, Zap, Shield, Clock, TrendingUp, MessageSquare } from 'lucide-react';

export function FeaturesSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const features = [
    {
      icon: Bot,
      title: 'IA Inteligente',
      description: 'Powered by GPT-4o Mini para respuestas precisas y contextuales',
      color: 'blue',
    },
    {
      icon: Zap,
      title: 'Respuestas Instantáneas',
      description: 'Tiempo de respuesta <2 segundos. Disponible 24/7',
      color: 'yellow',
    },
    {
      icon: Shield,
      title: 'Seguro y Confiable',
      description: 'Datos encriptados. Cumplimiento GDPR y privacidad garantizada',
      color: 'green',
    },
    {
      icon: Clock,
      title: 'Implementación Rápida',
      description: 'Listo en 2-3 semanas. Integración simple en tu website',
      color: 'purple',
    },
    {
      icon: TrendingUp,
      title: 'ROI Comprobado',
      description: 'Reduce costos de soporte hasta 70%. Aumenta satisfacción',
      color: 'red',
    },
    {
      icon: MessageSquare,
      title: 'FAQ Automatizado',
      description: 'Aprende de tu documentación. Respuestas personalizadas',
      color: 'indigo',
    },
  ];

  return (
    <section id="features" ref={ref} className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Características <span className="gradient-text">Destacadas</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Todo lo que necesitas para automatizar tu soporte al cliente
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              <div className={`inline-flex p-4 bg-${feature.color}-100 dark:bg-${feature.color}-900/20 rounded-xl mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-8 h-8 text-${feature.color}-600`} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
