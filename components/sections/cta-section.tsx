'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-white max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Oferta por tiempo limitado</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            ¿Listo para Automatizar tu Soporte?
          </h2>

          <p className="text-xl lg:text-2xl mb-8 text-white/90">
            Únete a más de 500 empresas que ya están ahorrando tiempo y dinero
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 shadow-2xl"
            >
              Solicitar Demo Gratis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6"
            >
              Hablar con Ventas
            </Button>
          </div>

          <p className="mt-8 text-white/80">
            ✓ Sin tarjeta de crédito ✓ Setup gratuito ✓ Soporte incluido
          </p>
        </motion.div>
      </div>
    </section>
  );
}
