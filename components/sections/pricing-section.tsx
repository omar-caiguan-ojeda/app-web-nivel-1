'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PricingSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const features = [
    'Chatbot IA con GPT-4o Mini',
    'Integración en website',
    '500 conversaciones/mes',
    'FAQ automatizado',
    'Soporte por email',
    'Actualizaciones incluidas',
    'Analytics básico',
    'Setup completo',
  ];

  return (
    <section id="pricing" ref={ref} className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Inversión <span className="gradient-text">Transparente</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Todo incluido, sin sorpresas. ROI garantizado en 3-6 meses
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 lg:p-12 shadow-2xl border-2 border-blue-600">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Más Popular
            </div>

            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4">Chatbot IA Básico</h3>
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-5xl font-bold gradient-text">$3,000</span>
                <span className="text-gray-600 dark:text-gray-400">- $8,000</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400">Pago único + hosting mensual</p>
            </div>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg py-6">
              Solicitar Cotización
            </Button>

            <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
              ⚡ Implementación en 2-3 semanas
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 dark:text-gray-400">
            ¿Necesitas más capacidad? <a href="#" className="text-blue-600 hover:underline font-semibold">Ver planes avanzados →</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
