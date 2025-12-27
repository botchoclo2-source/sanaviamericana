import { Helmet } from 'react-helmet-async';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { equipmentCategories, brands } from '@/data/products';
import { MessageCircle, ArrowRight, Filter } from 'lucide-react';
import { whatsappNumber } from '@/data/products';

const Equipamiento = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=Hola, me interesa consultar sobre equipamiento avícola y porcino.`,
      '_blank'
    );
  };

  const categoryImages: Record<string, string> = {
    'por-marca': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
    'por-categoria': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    'almacenamiento-silos': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
    'aireacion-calefaccion': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    'aireacion': 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=600&q=80',
    'incubacion': 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&q=80',
    'equipos-granja': 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600&q=80',
    'empaque': 'https://images.unsplash.com/photo-1586528116493-a029325540fa?w=600&q=80',
    'equipos-faena': 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&q=80',
    'produccion-huevos': 'https://images.unsplash.com/photo-1569288052389-dac9b01c9c05?w=600&q=80',
    'transporte-aves-huevos': 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?w=600&q=80',
    'transporte-cajas-plasticas': 'https://www.dissetodiseo.com/wp-content/uploads/2014/03/cajasycontenedores_disset_odiseo_cajas-de-plastico-plegables-para-frutas-y-vegetales-01.jpg',
    'transporte-raciones': 'https://images.unsplash.com/photo-1532635241-17e820acc59f?w=600&q=80',
    'iluminacion': 'https://images.unsplash.com/photo-1493946740644-2d8a1f1a6aff?w=600&q=80',
    'proceso-limpieza': 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=600&q=80',
    'equipos-molinos': 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80',
    'galpones-prefabricados': 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&q=80',
    'accesorios-galpones': 'https://static.wixstatic.com/media/10a6ce_3971111691fc4993a1a4f1da9b91981c~mv2.jpg/v1/fill/w_612,h_365,al_c/10a6ce_3971111691fc4993a1a4f1da9b91981c~mv2.jpg',
  };

  return (
    <>
      <Helmet>
        <title>Equipamiento Avícola y Porcino | SANAVI Americana</title>
        <meta 
          name="description" 
          content="Catálogo completo de equipamiento avícola y porcino. Silos, galpones, incubadoras, sistemas de alimentación y más. Marcas europeas de primer nivel." 
        />
      </Helmet>
      
      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-primary text-primary-foreground">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Catálogo de Productos
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mt-4 mb-6">
                Equipamiento Avícola y Porcino
              </h1>
              <p className="text-xl text-primary-foreground/80 mb-8">
                Tecnología de vanguardia de los mejores fabricantes europeos para optimizar 
                su producción avícola y porcina.
              </p>
              <Button 
                variant="hero" 
                size="lg"
                onClick={handleWhatsAppClick}
                className="gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Consultar con un asesor
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Brands Filter */}
        <section className="py-8 bg-muted/50 border-b border-border">
          <div className="container-custom">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
                <Filter className="w-4 h-4" />
                Filtrar por marca:
              </div>
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  className="px-4 py-2 text-sm font-medium text-foreground bg-card rounded-full border border-border hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                >
                  {brand.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section ref={ref} className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                Todas las categorías
              </h2>
              <p className="text-muted-foreground mt-2">
                Explore nuestro catálogo completo de equipamiento
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {equipmentCategories.slice(2).map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    to={`/equipamiento/${category.slug}`}
                    className="group block bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={categoryImages[category.slug] || 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&q=80'}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-sm text-muted-foreground mt-2 group-hover:text-primary transition-colors">
                        Ver productos <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Equipamiento;
