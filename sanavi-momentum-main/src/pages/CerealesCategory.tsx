import { Helmet } from 'react-helmet-async';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { cerealCategories, whatsappNumber } from '@/data/products';
import { MessageCircle, ArrowLeft, Wheat, CheckCircle, Phone } from 'lucide-react';

const cerealDescriptions: Record<string, { 
  title: string; 
  description: string; 
  specs: { label: string; value: string }[]; 
  uses: string[];
  origin?: string;
}> = {
  'maiz-grano': {
    title: 'Maíz en Grano',
    description: 'Maíz de alta calidad para alimentación animal, seleccionado cuidadosamente para garantizar el máximo valor nutricional y energético.',
    specs: [
      { label: 'Humedad', value: '< 14%' },
      { label: 'Proteína', value: '8-10%' },
      { label: 'Grasa', value: '3.5-4.5%' },
      { label: 'Fibra', value: '< 2.5%' },
    ],
    uses: ['Alimento para aves', 'Alimento para cerdos', 'Alimento para bovinos', 'Producción de raciones'],
    origin: 'Argentina / Brasil / Paraguay'
  },
  'sorgo': {
    title: 'Sorgo',
    description: 'Grano de sorgo de excelente calidad, alternativa energética al maíz con alto contenido de almidón y buena digestibilidad.',
    specs: [
      { label: 'Humedad', value: '< 14%' },
      { label: 'Proteína', value: '9-11%' },
      { label: 'Taninos', value: 'Bajo contenido' },
      { label: 'Energía', value: 'Similar al maíz' },
    ],
    uses: ['Raciones para aves', 'Alimento para cerdos', 'Mezclas alimenticias', 'Sustitución de maíz'],
    origin: 'Argentina'
  },
  'poroto-soja': {
    title: 'Poroto de Soja',
    description: 'Semilla de soja de primera calidad, rica en proteínas y aceite, ideal para la industria de alimentos balanceados.',
    specs: [
      { label: 'Humedad', value: '< 13%' },
      { label: 'Proteína', value: '36-38%' },
      { label: 'Aceite', value: '18-20%' },
      { label: 'Impurezas', value: '< 2%' },
    ],
    uses: ['Producción de expeller', 'Aceite de soja', 'Raciones de alta proteína', 'Industria alimentaria'],
    origin: 'Argentina / Paraguay / Brasil'
  },
  'trigo': {
    title: 'Trigo',
    description: 'Trigo forrajero de alta calidad para la formulación de alimentos balanceados, rico en energía y proteínas.',
    specs: [
      { label: 'Humedad', value: '< 14%' },
      { label: 'Proteína', value: '11-13%' },
      { label: 'Gluten', value: 'Variable' },
      { label: 'Peso hectolítrico', value: '> 76 kg/hl' },
    ],
    uses: ['Alimento para cerdos', 'Raciones avícolas', 'Mezclas balanceadas', 'Industria de alimentos'],
    origin: 'Argentina / Uruguay'
  },
  'expeller-soja': {
    title: 'Expeller de Soja',
    description: 'Subproducto del prensado mecánico de la soja, alto en proteína y con contenido residual de aceite.',
    specs: [
      { label: 'Proteína', value: '42-44%' },
      { label: 'Aceite residual', value: '6-8%' },
      { label: 'Humedad', value: '< 12%' },
      { label: 'Fibra', value: '5-7%' },
    ],
    uses: ['Alimento para bovinos', 'Raciones porcinas', 'Suplementación proteica', 'Dietas de engorde'],
    origin: 'Argentina / Paraguay'
  },
  'aceite-soja-desgomado': {
    title: 'Aceite de Soja Desgomado',
    description: 'Aceite de soja refinado para uso en la industria de alimentos balanceados, alta densidad energética.',
    specs: [
      { label: 'Acidez', value: '< 1%' },
      { label: 'Humedad', value: '< 0.5%' },
      { label: 'Lecitina', value: 'Removida' },
      { label: 'Energía', value: '8,400 kcal/kg' },
    ],
    uses: ['Adición energética', 'Raciones de engorde', 'Reducción de polvo', 'Palatabilidad'],
    origin: 'Argentina'
  },
  'pellets-soja-high-protein': {
    title: 'Pellets de Soja – High Protein',
    description: 'Pellets de soja con alto contenido proteico, producto de la extracción por solvente del aceite de soja.',
    specs: [
      { label: 'Proteína', value: '46-48%' },
      { label: 'Aceite residual', value: '< 2%' },
      { label: 'Humedad', value: '< 12%' },
      { label: 'Fibra', value: '3-4%' },
    ],
    uses: ['Base proteica de raciones', 'Alimento para aves', 'Dietas porcinas', 'Suplementación de bovinos'],
    origin: 'Argentina / Brasil'
  },
  'pellets-cascara-soja': {
    title: 'Pellets de Cáscara de Soja',
    description: 'Subproducto fibroso del procesamiento de la soja, excelente fuente de fibra digestible.',
    specs: [
      { label: 'Proteína', value: '10-12%' },
      { label: 'Fibra', value: '35-40%' },
      { label: 'Humedad', value: '< 12%' },
      { label: 'Energía', value: 'Media' },
    ],
    uses: ['Fuente de fibra', 'Dietas de rumiantes', 'Regulación intestinal', 'Dilución de raciones'],
    origin: 'Argentina'
  },
  'pellets-girasol': {
    title: 'Pellets de Girasol',
    description: 'Subproducto de la extracción de aceite de girasol, fuente alternativa de proteína y fibra.',
    specs: [
      { label: 'Proteína', value: '28-32%' },
      { label: 'Fibra', value: '20-25%' },
      { label: 'Aceite residual', value: '< 2%' },
      { label: 'Humedad', value: '< 12%' },
    ],
    uses: ['Alimento para bovinos', 'Raciones ovinas', 'Suplementación proteica', 'Mezclas balanceadas'],
    origin: 'Argentina'
  },
  'pellet-alfalfa': {
    title: 'Pellet de Alfalfa',
    description: 'Alfalfa deshidratada y peletizada, rica en proteína, fibra y vitaminas naturales.',
    specs: [
      { label: 'Proteína', value: '15-18%' },
      { label: 'Fibra', value: '25-30%' },
      { label: 'Humedad', value: '< 12%' },
      { label: 'Vitaminas', value: 'A, D, E, K' },
    ],
    uses: ['Alimentación de equinos', 'Conejos y roedores', 'Rumiantes', 'Mascotas herbívoras'],
    origin: 'Argentina / España'
  },
  'pellet-canola': {
    title: 'Pellet de Canola',
    description: 'Subproducto del procesamiento de canola, excelente perfil de aminoácidos y bajo en fibra.',
    specs: [
      { label: 'Proteína', value: '34-38%' },
      { label: 'Aceite residual', value: '< 3%' },
      { label: 'Fibra', value: '10-12%' },
      { label: 'Humedad', value: '< 12%' },
    ],
    uses: ['Raciones de aves', 'Dietas porcinas', 'Bovinos lecheros', 'Suplementación'],
    origin: 'Canadá / Europa'
  },
  'pellets-cartamo': {
    title: 'Pellets de Cártamo',
    description: 'Subproducto del procesamiento de cártamo, fuente alternativa de proteína y fibra.',
    specs: [
      { label: 'Proteína', value: '20-24%' },
      { label: 'Fibra', value: '30-35%' },
      { label: 'Aceite', value: '< 2%' },
      { label: 'Humedad', value: '< 12%' },
    ],
    uses: ['Rumiantes', 'Ovinos', 'Mezclas fibrosas', 'Dietas de mantenimiento'],
    origin: 'México / USA'
  },
  'pellets-malta': {
    title: 'Pellets de Malta',
    description: 'Subproducto de la industria cervecera, rico en proteína y fibra digestible.',
    specs: [
      { label: 'Proteína', value: '24-28%' },
      { label: 'Fibra', value: '15-18%' },
      { label: 'Humedad', value: '< 10%' },
      { label: 'Energía', value: 'Media-Alta' },
    ],
    uses: ['Bovinos de leche', 'Engorde de novillos', 'Ovinos', 'Mezclas alimenticias'],
    origin: 'Europa'
  },
  'pellets-nabo': {
    title: 'Pellets de Nabo',
    description: 'Subproducto del procesamiento de nabo/colza, fuente de proteína de buena calidad.',
    specs: [
      { label: 'Proteína', value: '32-36%' },
      { label: 'Fibra', value: '12-14%' },
      { label: 'Aceite', value: '< 2%' },
      { label: 'Glucosinolatos', value: 'Bajo' },
    ],
    uses: ['Bovinos', 'Cerdos', 'Aves (limitado)', 'Formulaciones especiales'],
    origin: 'Europa'
  },
  'pellets-afrechillo-trigo': {
    title: 'Pellets de Afrechillo de Trigo',
    description: 'Subproducto de la molienda del trigo, rico en fibra y con buen contenido proteico.',
    specs: [
      { label: 'Proteína', value: '14-16%' },
      { label: 'Fibra', value: '10-12%' },
      { label: 'Humedad', value: '< 12%' },
      { label: 'Cenizas', value: '< 6%' },
    ],
    uses: ['Bovinos', 'Equinos', 'Cerdos', 'Regulación intestinal'],
    origin: 'Argentina / Uruguay'
  },
  'afrechillo-arroz': {
    title: 'Afrechillo de Arroz',
    description: 'Subproducto del pulido del arroz, rico en aceite y con buen valor energético.',
    specs: [
      { label: 'Proteína', value: '12-14%' },
      { label: 'Aceite', value: '12-15%' },
      { label: 'Fibra', value: '8-10%' },
      { label: 'Humedad', value: '< 12%' },
    ],
    uses: ['Cerdos', 'Aves', 'Bovinos', 'Fuente de energía'],
    origin: 'Uruguay / Brasil'
  },
  'harina-germen-maiz': {
    title: 'Harina de Germen de Maíz',
    description: 'Subproducto de la molienda húmeda del maíz, rico en proteína y aceite residual.',
    specs: [
      { label: 'Proteína', value: '18-22%' },
      { label: 'Aceite', value: '3-5%' },
      { label: 'Fibra', value: '6-8%' },
      { label: 'Humedad', value: '< 12%' },
    ],
    uses: ['Alimento para cerdos', 'Raciones avícolas', 'Bovinos', 'Formulaciones especiales'],
    origin: 'Argentina / USA'
  },
  'harina-gluten-maiz': {
    title: 'Harina de Gluten de Maíz',
    description: 'Subproducto rico en proteína de la molienda húmeda del maíz, alto valor biológico.',
    specs: [
      { label: 'Proteína', value: '60-65%' },
      { label: 'Aceite', value: '< 3%' },
      { label: 'Fibra', value: '< 3%' },
      { label: 'Xantofilas', value: 'Alto contenido' },
    ],
    uses: ['Pigmentación de aves', 'Alimento para peces', 'Mascotas', 'Formulaciones especiales'],
    origin: 'USA / Argentina'
  },
  'burlanda-ddgs': {
    title: 'Burlanda DDGS',
    description: 'Granos secos de destilería con solubles, subproducto de la producción de etanol, alto en proteína y energía.',
    specs: [
      { label: 'Proteína', value: '26-30%' },
      { label: 'Aceite', value: '8-10%' },
      { label: 'Fibra', value: '8-10%' },
      { label: 'Humedad', value: '< 12%' },
    ],
    uses: ['Bovinos de engorde', 'Vacas lecheras', 'Cerdos', 'Aves (limitado)'],
    origin: 'USA / Argentina'
  },
  'cascara-citrica-deshidratada': {
    title: 'Cáscara Cítrica Deshidratada',
    description: 'Subproducto del procesamiento de cítricos, alta palatabilidad y contenido energético.',
    specs: [
      { label: 'Proteína', value: '6-8%' },
      { label: 'Fibra', value: '12-14%' },
      { label: 'Azúcares', value: '20-25%' },
      { label: 'Humedad', value: '< 12%' },
    ],
    uses: ['Bovinos', 'Ovinos', 'Palatabilizante', 'Fuente de energía'],
    origin: 'Brasil / Argentina'
  },
  'concentrados-proteicos': {
    title: 'Concentrados Proteicos',
    description: 'Mezclas especializadas de alto contenido proteico para la formulación de raciones balanceadas.',
    specs: [
      { label: 'Proteína', value: '40-60%' },
      { label: 'Formulación', value: 'Personalizada' },
      { label: 'Vitaminas', value: 'Adicionadas' },
      { label: 'Minerales', value: 'Adicionados' },
    ],
    uses: ['Base de raciones', 'Suplementación', 'Todas las especies', 'Formulaciones especiales'],
    origin: 'Varios orígenes'
  },
};

const cerealImages: Record<string, string> = {
  'maiz-grano': 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=800&q=80',
  'sorgo': 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80',
  'poroto-soja': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80',
  'trigo': 'https://images.unsplash.com/photo-1437252611977-07f74518abd7?w=800&q=80',
  'pellets-girasol': 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=800&q=80',
  'pellet-alfalfa': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
};

const CerealesCategory = () => {
  const { category } = useParams<{ category: string }>();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const cerealInfo = category ? cerealDescriptions[category] : null;
  const categoryData = cerealCategories.find(c => c.slug === category);
  const image = category ? cerealImages[category] || 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80' : '';

  const handleWhatsAppClick = () => {
    const message = `Hola, me interesa consultar sobre ${categoryData?.name || 'cereales'}.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  if (!cerealInfo || !categoryData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif font-bold mb-4">Producto no encontrado</h1>
            <Button asChild>
              <Link to="/cereales">Volver al catálogo</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>{cerealInfo.title} | Cereales | SANAVI Americana</title>
        <meta 
          name="description" 
          content={cerealInfo.description} 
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
                to="/cereales" 
                className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al catálogo
              </Link>
              
              <span className="block text-secondary font-medium text-sm uppercase tracking-wider mb-4">
                Cereales y Subproductos
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
                {cerealInfo.title}
              </h1>
              <p className="text-xl text-primary-foreground/80 max-w-3xl mb-8">
                {cerealInfo.description}
              </p>
              {cerealInfo.origin && (
                <p className="text-primary-foreground/60 mb-8">
                  <span className="font-medium">Origen:</span> {cerealInfo.origin}
                </p>
              )}
              <div className="flex flex-wrap gap-4">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={handleWhatsAppClick}
                  className="gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Solicitar cotización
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

        {/* Product Details */}
        <section ref={ref} className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="aspect-square rounded-2xl overflow-hidden"
              >
                <img 
                  src={image} 
                  alt={cerealInfo.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Specs & Uses */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Specifications */}
                <div className="mb-10">
                  <h2 className="text-2xl font-serif font-bold text-foreground mb-6 flex items-center gap-3">
                    <Wheat className="w-6 h-6 text-secondary" />
                    Especificaciones técnicas
                  </h2>
                  <div className="bg-muted/30 rounded-xl p-6">
                    <div className="grid grid-cols-2 gap-4">
                      {cerealInfo.specs.map((spec, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={isInView ? { opacity: 1, y: 0 } : {}}
                          transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                          className="bg-card rounded-lg p-4 border border-border"
                        >
                          <span className="text-sm text-muted-foreground block mb-1">
                            {spec.label}
                          </span>
                          <span className="font-semibold text-foreground">
                            {spec.value}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Uses */}
                <div>
                  <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
                    Usos y aplicaciones
                  </h2>
                  <ul className="space-y-3">
                    {cerealInfo.uses.map((use, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                        <span className="text-muted-foreground">{use}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="section-padding bg-muted/30">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                Otros productos relacionados
              </h2>
              <p className="text-muted-foreground">
                Explore más opciones para su operación
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {cerealCategories
                .filter(c => c.slug !== category)
                .slice(0, 4)
                .map((cat, index) => (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Link
                      to={`/cereales/${cat.slug}`}
                      className="block bg-card rounded-xl p-6 text-center border border-border hover:border-primary/30 hover:shadow-md transition-all"
                    >
                      <h3 className="font-serif font-semibold text-foreground hover:text-primary transition-colors">
                        {cat.name}
                      </h3>
                    </Link>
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
                ¿Interesado en este producto?
              </h2>
              <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
                Consulte disponibilidad, precios y condiciones de entrega 
                directamente con nuestro equipo comercial.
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

export default CerealesCategory;