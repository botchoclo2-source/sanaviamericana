import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Factory } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BusinessLinesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const lines = [
    {
      icon: Factory,
      title: 'Equipamiento Avícola y Porcino',
      description: 'Tecnología de vanguardia para granjas modernas. Silos, sistemas de alimentación, ventilación, iluminación y equipos de faena de marcas europeas de primer nivel.',
      features: ['Silos y almacenamiento', 'Sistemas de climatización', 'Equipos de faena', 'Galpones prefabricados'],
      link: '/equipamiento',
      image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
    },
    {
      icon: Leaf,
      title: 'Cereales y Subproductos',
      description: 'Materias primas de excelente calidad para la nutrición animal. Pellets, expeller, harinas y concentrados proteicos provenientes de los mejores proveedores.',
      features: ['Pellets de soja', 'Maíz y sorgo', 'Harinas y aceites', 'Concentrados proteicos'],
      link: '/cereales',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80',
    },
  ];

  return (
    <section ref={ref} className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Nuestras Líneas de Negocio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4 mb-6">
            Soluciones completas para cada necesidad
          </h2>
          <p className="text-muted-foreground text-lg">
            Dos décadas de experiencia en importación nos permiten ofrecer productos de calidad internacional con soporte técnico local.
          </p>
        </motion.div>

        {/* Business Lines */}
        <div className="grid lg:grid-cols-2 gap-8">
          {lines.map((line, index) => (
            <motion.div
              key={line.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={line.image}
                  alt={line.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 text-primary-foreground">
                    <div className="w-12 h-12 rounded-xl bg-secondary/90 flex items-center justify-center">
                      <line.icon className="w-6 h-6 text-secondary-foreground" />
                    </div>
                    <h3 className="text-xl font-serif font-bold">{line.title}</h3>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-muted-foreground mb-4">
                  {line.description}
                </p>
                <ul className="grid grid-cols-2 gap-2 mb-6">
                  {line.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="cta" asChild className="w-full group/btn">
                  <Link to={line.link}>
                    Ver Catálogo Completo
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessLinesSection;
