import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Egg, PiggyBank, Wheat, Dog } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const ProducerTypesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const producerTypes = [
    {
      icon: Egg,
      title: 'Productores Avícolas',
      description: 'Equipamiento completo para pollos de engorde, ponedoras y reproductoras. Sistemas de alimentación, climatización y faena.',
      solutions: ['Galpones automatizados', 'Incubadoras', 'Sistemas de huevos'],
    },
    {
      icon: PiggyBank,
      title: 'Productores Porcinos',
      description: 'Soluciones integrales para granjas de cerdos. Equipamiento para gestación, maternidad, destete y engorde.',
      solutions: ['Alimentación automatizada', 'Climatización', 'Manejo sanitario'],
    },
    {
      icon: Wheat,
      title: 'Productores de Raciones',
      description: 'Materias primas de alta calidad para la formulación de alimentos balanceados. Pellets, harinas y concentrados.',
      solutions: ['Cereales premium', 'Proteínas vegetales', 'Concentrados'],
    },
    {
      icon: Dog,
      title: 'Productores de Alimentos',
      description: 'Insumos para la industria de alimentos para mascotas y animales de compañía.',
      solutions: ['Proteínas', 'Harinas especiales', 'Fibras'],
    },
  ];

  return (
    <section ref={ref} className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Soluciones por Sector
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4 mb-6">
            Acompañamos a cada tipo de productor
          </h2>
          <p className="text-muted-foreground text-lg">
            Entendemos las necesidades específicas de cada sector y ofrecemos soluciones adaptadas.
          </p>
        </motion.div>

        {/* Producer Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {producerTypes.map((producer, index) => (
            <motion.div
              key={producer.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <producer.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                {producer.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {producer.description}
              </p>
              <ul className="space-y-2">
                {producer.solutions.map((solution) => (
                  <li key={solution} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    {solution}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="cta" size="lg" asChild>
            <Link to="/contacto">
              Consultar por mi proyecto
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProducerTypesSection;
