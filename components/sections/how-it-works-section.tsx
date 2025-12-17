'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FileText, Brain, Rocket, CheckCircle } from 'lucide-react';

export function HowItWorksSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const steps = [
    {
      icon: FileText,
      title: 'Proporciona tu Contenido',
      description: 'Comparte tu documentación, FAQs y base de conocimiento',
      step: '01',
    },
    {
      icon: Brain,
      title: 'Entrenamiento IA',
      description: 'Nuestro sistema aprende y optimiza las respuestas',
      step: '02',
    },
    {
      icon: Rocket,
      title: 'Integración',
      description: 'Implementamos el chatbot en tu website',
      step: '03',
    },
    {
      icon: CheckCircle,
      title: 'Listo para Usar',
      description: 'Tu chatbot responde 24/7 automáticamente',
      step: '04',
    },
  ];

  return (
    <section id="how-it-works" ref={ref} className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            ¿Cómo <span className="gradient-text">Funciona?</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Proceso simple en 4 pasos para tener tu chatbot funcionando
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 }}
              className="relative"
            >
              <div className="text-center">
                <div className="relative inline-block mb-6">
                  <div className="absolute -top-4 -right-4 text-6xl font-bold text-blue-100 dark:text-blue-900/30">
                    {step.step}
                  </div>
                  <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 p-6 rounded-2xl shadow-lg">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 -translate-x-1/2" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
