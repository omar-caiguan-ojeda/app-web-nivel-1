'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { TrendingUp, Users, Clock, Star } from 'lucide-react';

export function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const stats = [
    { icon: Users, value: 500, suffix: '+', label: 'Clientes Activos', color: 'blue' },
    { icon: Clock, value: 95, suffix: '%', label: 'Tiempo Ahorrado', color: 'green' },
    { icon: TrendingUp, value: 300, suffix: '%', label: 'ROI Promedio', color: 'purple' },
    { icon: Star, value: 4.9, decimals: 1, suffix: '/5', label: 'Satisfacción', color: 'yellow' },
  ];

  return (
    <section ref={ref} className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`inline-flex p-4 bg-${stat.color}-100 dark:bg-${stat.color}-900/20 rounded-2xl mb-4`}>
                <stat.icon className={`w-8 h-8 text-${stat.color}-600`} />
              </div>
              <div className="text-4xl font-bold mb-2">
                {inView && (
                  <CountUp
                    end={stat.value}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                    duration={2.5}
                  />
                )}
              </div>
              <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
