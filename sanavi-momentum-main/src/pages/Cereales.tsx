import { Helmet } from 'react-helmet-async';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { cerealCategories } from '@/data/products';
import { MessageCircle, ArrowRight, Wheat } from 'lucide-react';
import { whatsappNumber } from '@/data/products';

const Cereales = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=Hola, me interesa consultar sobre cereales y subproductos.`,
      '_blank'
    );
  };

  const getCategoryImage = (slug: string): string => {
    const images: Record<string, string> = {
      'maiz-grano': 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&q=80',
      'sorgo': 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80',
      'poroto-soja': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80',
      'trigo': 'https://images.unsplash.com/photo-1437252611977-07f74518abd7?w=600&q=80',
      'expeller-soja': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80',
      'aceite-soja-desgomado': 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80',
      'pellets-soja-high-protein': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80',
      'pellets-cascara-soja': 'https://images.unsplash.com/photo-1599636315892-a00efa9db9f4?w=600&q=80',
      'pellets-girasol': 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&q=80',
      'pellet-alfalfa': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
      'pellet-canola': 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80',
    };
    return images[slug] || 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80';
  };

  return (
    <>
      <Helmet>
        <title>Cereales y Subproductos | SANAVI Americana</title>
        <meta 
          name="description" 
          content="Catálogo de cereales y subproductos: pellets de soja, maíz, sorgo, trigo, harinas y concentrados proteicos. Calidad internacional para nutrición animal." 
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
                Cereales y Subproductos
              </h1>
              <p className="text-xl text-primary-foreground/80 mb-8">
                Materias primas de excelente calidad para la nutrición animal. 
                Somos uno de los mayores importadores de pellets y expeller de la región.
              </p>
              <Button 
                variant="hero" 
                size="lg"
                onClick={handleWhatsAppClick}
                className="gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Solicitar cotización
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Info Banner */}
        <section className="py-6 bg-secondary/10 border-y border-secondary/20">
          <div className="container-custom">
            <div className="flex items-center justify-center gap-3 text-center">
              <Wheat className="w-5 h-5 text-secondary" />
              <p className="text-foreground font-medium">
                Consulte disponibilidad y precios directamente con nuestro equipo comercial
              </p>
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
                Catálogo completo
              </h2>
              <p className="text-muted-foreground mt-2">
                Explore nuestra amplia variedad de cereales y subproductos
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cerealCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    to={`/cereales/${category.slug}`}
                    className="group block bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={getCategoryImage(category.slug)}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-sm text-muted-foreground mt-2 group-hover:text-primary transition-colors">
                        Ver detalles <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Applications Section */}
        <section className="section-padding bg-muted/30">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                Raciones equilibradas para cada especie
              </h2>
              <p className="text-muted-foreground">
                Nuestros productos son utilizados en la formulación de alimentos para:
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {['Aves', 'Bovinos', 'Cerdos', 'Conejos', 'Mascotas'].map((animal, index) => (
                <motion.div
                  key={animal}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="bg-card rounded-xl p-6 text-center border border-border hover:border-primary/30 transition-colors"
                >
                  <span className="text-lg font-serif font-semibold text-foreground">
                    {animal}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Cereales;
