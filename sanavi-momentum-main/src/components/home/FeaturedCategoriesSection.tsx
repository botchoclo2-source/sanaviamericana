import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { equipmentCategories } from '@/data/products';

const FeaturedCategoriesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featuredCategories = [
    {
      ...equipmentCategories[2], // Almacenamiento
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
      description: 'Silos y sistemas de almacenamiento de alta capacidad',
    },
    {
      ...equipmentCategories[6], // Equipos de Granja
      image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&q=80',
      description: 'Equipamiento completo para granjas modernas',
    },
    {
      ...equipmentCategories[9], // Producción de Huevos
      image: 'https://images.unsplash.com/photo-1569288052389-dac9b01c9c05?w=600&q=80',
      description: 'Sistemas automatizados de producción',
    },
    {
      ...equipmentCategories[16], // Galpones
      image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&q=80',
      description: 'Estructuras prefabricadas de alta calidad',
    },
    {
      ...equipmentCategories[5], // Incubación
      image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&q=80',
      description: 'Incubadoras de última generación',
    },
    {
      ...equipmentCategories[3], // Aireación y Calefacción
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      description: 'Control climático inteligente',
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
            Categorías Destacadas
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-4 mb-6">
            Equipamiento de clase mundial
          </h2>
          <p className="text-muted-foreground text-lg">
            Representamos a más de 35 proveedores internacionales, principalmente de origen europeo.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={`/equipamiento/${category.slug}`}
                className="group block relative h-72 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-serif font-bold text-primary-foreground mb-2 group-hover:text-secondary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-primary-foreground/70 text-sm mb-3">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-secondary text-sm font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Ver productos <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link
            to="/equipamiento"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors group"
          >
            Ver todas las categorías
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedCategoriesSection;
