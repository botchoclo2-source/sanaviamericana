import { Helmet } from 'react-helmet-async';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { equipmentCategories, brands, whatsappNumber } from '@/data/products';
import { MessageCircle, ArrowLeft, Package, Phone } from 'lucide-react';

const categoryDescriptions: Record<string, { title: string; description: string; benefits: string[]; applications: string[] }> = {
  'almacenamiento-silos': {
    title: 'Almacenamiento (Silos)',
    description: 'Sistemas de almacenamiento de alta capacidad para granos, alimentos y materiales. Fabricados con materiales de primera calidad para garantizar la conservación óptima de sus productos.',
    benefits: ['Alta capacidad de almacenamiento', 'Materiales resistentes a la corrosión', 'Fácil mantenimiento', 'Sistemas de ventilación integrados'],
    applications: ['Almacenamiento de granos', 'Conservación de alimentos', 'Plantas de procesamiento', 'Granjas avícolas y porcinas']
  },
  'aireacion-calefaccion': {
    title: 'Aireación y Calefacción',
    description: 'Sistemas integrados de control climático que garantizan las condiciones ambientales óptimas para la producción avícola y porcina.',
    benefits: ['Control preciso de temperatura', 'Distribución uniforme del aire', 'Bajo consumo energético', 'Automatización completa'],
    applications: ['Galpones de pollos de engorde', 'Granjas de ponedoras', 'Instalaciones porcinas', 'Incubadoras']
  },
  'aireacion': {
    title: 'Aireación',
    description: 'Equipos de ventilación de alto rendimiento diseñados para mantener la calidad del aire en instalaciones ganaderas.',
    benefits: ['Renovación constante del aire', 'Reducción de humedad', 'Control de gases nocivos', 'Silenciosos y eficientes'],
    applications: ['Ventilación de galpones', 'Sistemas de túnel', 'Ventilación cruzada', 'Extracción de aire viciado']
  },
  'incubacion': {
    title: 'Incubación',
    description: 'Tecnología de vanguardia en incubación artificial para maximizar la tasa de eclosión y la calidad de los pollitos.',
    benefits: ['Alta tasa de eclosión', 'Control preciso de parámetros', 'Bajo consumo energético', 'Monitoreo en tiempo real'],
    applications: ['Plantas de incubación', 'Producción de pollitos BB', 'Incubación de patos y pavos', 'Reproducción avícola']
  },
  'equipos-granja': {
    title: 'Equipos de Granja',
    description: 'Equipamiento completo para la operación diaria de granjas avícolas y porcinas, desde alimentación hasta bebederos.',
    benefits: ['Automatización de tareas', 'Reducción de mano de obra', 'Mayor eficiencia productiva', 'Durabilidad comprobada'],
    applications: ['Alimentación automática', 'Sistemas de bebederos', 'Recolección de huevos', 'Manejo de camas']
  },
  'empaque': {
    title: 'Empaque',
    description: 'Soluciones de empaque para huevos y productos avícolas, garantizando la protección y presentación óptima.',
    benefits: ['Protección del producto', 'Automatización del proceso', 'Versatilidad de formatos', 'Alta velocidad de operación'],
    applications: ['Empaque de huevos', 'Clasificación por peso', 'Etiquetado automático', 'Paletizado']
  },
  'equipos-faena': {
    title: 'Equipos para Faena',
    description: 'Líneas completas de procesamiento para plantas de faena avícola, cumpliendo con los más altos estándares de higiene.',
    benefits: ['Cumplimiento normativo', 'Alta capacidad de procesamiento', 'Reducción de contaminación', 'Ergonomía operativa'],
    applications: ['Sacrificio humanitario', 'Evisceración', 'Enfriamiento', 'Corte y despiece']
  },
  'produccion-huevos': {
    title: 'Producción de Huevos',
    description: 'Sistemas especializados para gallinas ponedoras, desde jaulas hasta sistemas de recolección automatizada.',
    benefits: ['Maximización de producción', 'Bienestar animal', 'Huevos limpios', 'Fácil recolección'],
    applications: ['Jaulas enriquecidas', 'Sistemas en piso', 'Nidales automáticos', 'Recolección por cintas']
  },
  'transporte-aves-huevos': {
    title: 'Transporte Aves y Huevos',
    description: 'Equipos especializados para el transporte seguro de aves vivas y huevos, minimizando el estrés y las pérdidas.',
    benefits: ['Transporte seguro', 'Ventilación adecuada', 'Fácil carga y descarga', 'Durabilidad'],
    applications: ['Transporte de pollos', 'Movilización de ponedoras', 'Transporte de huevos', 'Logística de pollitos']
  },
  'transporte-cajas-plasticas': {
    title: 'Transporte en Cajas Plásticas',
    description: 'Sistemas de cajas y contenedores plásticos reutilizables para el transporte higiénico de productos avícolas.',
    benefits: ['Higiene garantizada', 'Fácil limpieza', 'Larga vida útil', 'Apilables'],
    applications: ['Transporte de huevos', 'Movilización de aves', 'Logística de productos', 'Almacenamiento temporal']
  },
  'transporte-raciones': {
    title: 'Transporte en Raciones',
    description: 'Sistemas de transporte y distribución de alimento balanceado dentro de las instalaciones productivas.',
    benefits: ['Distribución automatizada', 'Sin desperdicio', 'Dosificación precisa', 'Bajo mantenimiento'],
    applications: ['Transporte de alimento', 'Distribución en galpones', 'Carga de silos', 'Sistemas de cadena']
  },
  'iluminacion': {
    title: 'Iluminación',
    description: 'Sistemas de iluminación LED especializados para optimizar la producción avícola y porcina.',
    benefits: ['Bajo consumo energético', 'Larga vida útil', 'Programación flexible', 'Espectro adecuado'],
    applications: ['Iluminación de galpones', 'Programas de luz', 'Estimulación de producción', 'Ahorro energético']
  },
  'proceso-limpieza': {
    title: 'Proceso de Limpieza',
    description: 'Equipos de limpieza y desinfección para mantener la bioseguridad en las instalaciones productivas.',
    benefits: ['Desinfección efectiva', 'Ahorro de agua', 'Reducción de químicos', 'Automatización'],
    applications: ['Limpieza de galpones', 'Desinfección de equipos', 'Lavado de bandejas', 'Sanitización']
  },
  'equipos-molinos': {
    title: 'Equipos para Molinos',
    description: 'Maquinaria para plantas de alimento balanceado, desde molienda hasta mezclado y peletizado.',
    benefits: ['Alta capacidad', 'Uniformidad de mezcla', 'Bajo consumo', 'Fácil operación'],
    applications: ['Molienda de granos', 'Mezclado de raciones', 'Peletizado', 'Extrusión']
  },
  'galpones-prefabricados': {
    title: 'Galpones Prefabricados',
    description: 'Estructuras prefabricadas de alta calidad, diseñadas específicamente para la producción avícola y porcina.',
    benefits: ['Instalación rápida', 'Diseño optimizado', 'Durabilidad', 'Adaptabilidad'],
    applications: ['Pollos de engorde', 'Gallinas ponedoras', 'Cerdos en engorde', 'Maternidades']
  },
  'accesorios-galpones': {
    title: 'Accesorios para Galpones',
    description: 'Complementos y accesorios para equipar completamente sus instalaciones productivas.',
    benefits: ['Compatibilidad', 'Calidad europea', 'Fácil instalación', 'Repuestos disponibles'],
    applications: ['Cortinas', 'Ventanas', 'Puertas', 'Sensores']
  },
};

const categoryImages: Record<string, string[]> = {
  'almacenamiento-silos': [
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
    'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
    'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80',
  ],
  'aireacion-calefaccion': [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=800&q=80',
  ],
  'incubacion': [
    'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80',
    'https://images.unsplash.com/photo-1569288052389-dac9b01c9c05?w=800&q=80',
  ],
};

const EquipamientoCategory = () => {
  const { category } = useParams<{ category: string }>();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categoryInfo = category ? categoryDescriptions[category] : null;
  const categoryData = equipmentCategories.find(c => c.slug === category);
  const images = category ? categoryImages[category] || [
    'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80',
    'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80',
  ] : [];

  const handleWhatsAppClick = () => {
    const message = `Hola, me interesa consultar sobre ${categoryData?.name || 'equipamiento'}.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  if (!categoryInfo || !categoryData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif font-bold mb-4">Categoría no encontrada</h1>
            <Button asChild>
              <Link to="/equipamiento">Volver al catálogo</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>{categoryInfo.title} | Equipamiento | SANAVI Americana</title>
        <meta 
          name="description" 
          content={categoryInfo.description} 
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
            >
              <Link 
                to="/equipamiento" 
                className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al catálogo
              </Link>
              
              <span className="block text-secondary font-medium text-sm uppercase tracking-wider mb-4">
                Equipamiento Avícola y Porcino
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                {categoryInfo.title}
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-3xl mb-8">
                {categoryInfo.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={handleWhatsAppClick}
                  className="gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Consultar disponibilidad
                </Button>
                <Button 
                  variant="heroOutline" 
                  size="lg"
                  asChild
                >
                  <a href="tel:+59894409409" className="gap-2">
                    <Phone className="w-5 h-5" />
                    Llamar ahora
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-12 bg-muted/30">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {images.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="aspect-[4/3] rounded-xl overflow-hidden"
                >
                  <img 
                    src={img} 
                    alt={`${categoryInfo.title} - Imagen ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Applications */}
        <section ref={ref} className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
                  Beneficios
                </h2>
                <ul className="space-y-4">
                  {categoryInfo.benefits.map((benefit, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <span className="w-2 h-2 rounded-full bg-secondary mt-2 shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Applications */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
                  Aplicaciones
                </h2>
                <ul className="space-y-4">
                  {categoryInfo.applications.map((app, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <Package className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{app}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Brands */}
        <section className="section-padding bg-muted/30">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                Marcas disponibles
              </h2>
              <p className="text-muted-foreground">
                Trabajamos con los mejores fabricantes de Europa
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {brands.map((brand, index) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-card rounded-xl p-6 text-center border border-border hover:border-primary/30 hover:shadow-md transition-all"
                >
                  <h3 className="font-serif font-semibold text-foreground mb-1">{brand.name}</h3>
                  <span className="text-sm text-muted-foreground">{brand.country}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                ¿Necesita más información?
              </h2>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
                Nuestro equipo técnico está listo para asesorarlo en la selección 
                del equipamiento más adecuado para su operación.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button 
                  variant="hero" 
                  size="xl"
                  onClick={handleWhatsAppClick}
                  className="gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Consultar por WhatsApp
                </Button>
                <Button 
                  variant="heroOutline" 
                  size="xl"
                  asChild
                >
                  <Link to="/contacto">
                    Formulario de contacto
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default EquipamientoCategory;