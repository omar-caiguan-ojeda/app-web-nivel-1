'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export function FAQSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: '¿Cuánto tiempo toma la implementación?',
      answer: 'El proceso completo toma entre 2-3 semanas desde el kickoff hasta el deployment en producción. Incluye setup, entrenamiento del modelo y testing.',
    },
    {
      question: '¿Puedo personalizar las respuestas del chatbot?',
      answer: 'Sí, completamente. El chatbot aprende de tu documentación y puedes ajustar las respuestas en cualquier momento. También puedes definir el tono y estilo de comunicación.',
    },
    {
      question: '¿Qué pasa si el chatbot no sabe responder?',
      answer: 'El sistema está configurado para admitir cuando no tiene información y sugerir contactar a tu equipo de soporte. También puedes configurar escalación automática.',
    },
    {
      question: '¿Funciona en español y otros idiomas?',
      answer: 'Sí, soporta más de 50 idiomas incluyendo español, inglés, portugués, francés, alemán y más. El chatbot detecta automáticamente el idioma del usuario.',
    },
    {
      question: '¿Qué tipo de soporte incluye?',
      answer: 'Incluye 1 mes de soporte post-lanzamiento, actualizaciones de seguridad, monitoreo de uptime y soporte por email con respuesta en 24h.',
    },
    {
      question: '¿Puedo integrarlo en mi website existente?',
      answer: 'Sí, proporcionamos un widget embebible que se integra en cualquier website con una simple línea de código. También ofrecemos API REST para integraciones personalizadas.',
    },
  ];

  return (
    <section id="faq" ref={ref} className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Preguntas <span className="gradient-text">Frecuentes</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Todo lo que necesitas saber sobre nuestro chatbot
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="font-semibold text-lg pr-8">{faq.question}</span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-5"
                >
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
