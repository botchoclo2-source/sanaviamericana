import { Helmet } from 'react-helmet-async';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { History, Target, Globe, Users, Award, Building, Truck, Handshake } from 'lucide-react';

const Empresa = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const timeline = [
    {
      year: '1942',
      title: 'Fundación',
      description: 'Nace la primera fábrica uruguaya de equipamiento avícola, marcando el inicio de una tradición industrial.',
    },
    {
      year: '1950s-80s',
      title: 'Consolidación',
      description: 'Décadas de desarrollo y crecimiento, convirtiéndose en referente del sector avícola en Uruguay.',
    },
    {
      year: '1989',
      title: 'Nueva Era',
      description: 'Transformación hacia la importación y comercialización de equipamiento y cereales de clase mundial.',
    },
    {
      year: 'Actualidad',
      title: 'Liderazgo Regional',
      description: 'Uno de los mayores importadores de pellets y expeller en la región, con presencia en múltiples países.',
    },
  ];

  const values = [
    {
      icon: Target,
      title: 'Misión',
      description: 'Servir al productor agropecuario suministrándole cereales de excelente calidad y equipamiento moderno.',
    },
    {
      icon: Award,
      title: 'Excelencia',
      description: 'Compromiso con la calidad en cada producto y servicio que ofrecemos a nuestros clientes.',
    },
    {
      icon: Handshake,
      title: 'Confianza',
      description: 'Más de 80 años construyendo relaciones duraderas basadas en la transparencia y el cumplimiento.',
    },
    {
      icon: Truck,
      title: 'Servicio',
      description: 'Acompañamiento técnico y comercial para optimizar la productividad de cada productor.',
    },
  ];

  const stats = [
    { value: '80+', label: 'Años de experiencia' },
    { value: '35+', label: 'Proveedores internacionales' },
    { value: '1942', label: 'Año de fundación' },
    { value: '100%', label: 'Compromiso con el cliente' },
  ];

  return (
    <>
      <Helmet>
        <title>Nuestra Empresa | SANAVI Americana - Desde 1942</title>
        <meta 
          name="description" 
          content="Conozca la historia de SANAVI Americana, empresa uruguaya fundada en 1942. Más de 80 años sirviendo al productor agropecuario." 
        />
      </Helmet>
      
      <Layout>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
              }}
            />
          </div>
          <div className="container-custom relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Nuestra Historia
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mt-4 mb-6">
                Una empresa histórica al servicio del{' '}
                <span className="text-secondary">productor</span>
              </h1>
              <p className="text-xl text-primary-foreground/80">
                Desde 1942, SANAVI Americana ha sido pionera en el desarrollo del sector 
                avícola y agropecuario en Uruguay y la región.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-card border-b border-border">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-serif font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section ref={ref} className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Evolución
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-4 mb-6">
                Más de ocho décadas de trayectoria
              </h2>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="flex gap-6 mb-8 last:mb-0"
                >
                  <div className="w-24 shrink-0 text-right">
                    <span className="text-2xl font-serif font-bold text-primary">
                      {item.year}
                    </span>
                  </div>
                  <div className="relative">
                    <div className="absolute left-0 top-0 w-px h-full bg-border -translate-x-3" />
                    <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-secondary -translate-x-[18px]" />
                    <div className="pl-4">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section id="mision" className="section-padding bg-muted/30">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Nuestros Valores
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-4">
                Lo que nos define
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-md transition-all"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Reach */}
        <section id="alcance" className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                  Alcance Regional
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 mb-6">
                  Presencia en toda América
                </h2>
                <p className="text-primary-foreground/80 text-lg mb-6">
                  Con oficinas centrales en Montevideo, Uruguay, y presencia comercial en 
                  múltiples países de América, contamos con personal altamente capacitado 
                  distribuido en todo el continente.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Building className="w-5 h-5 text-secondary" />
                    <span>Oficinas centrales en Montevideo, Uruguay</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-secondary" />
                    <span>Presencia comercial en múltiples países</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-secondary" />
                    <span>Equipo técnico altamente capacitado</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                id="proveedores"
                className="bg-primary-foreground/5 rounded-2xl p-8 border border-primary-foreground/10"
              >
                <h3 className="text-2xl font-serif font-bold mb-6">
                  Nuestros Proveedores
                </h3>
                <p className="text-primary-foreground/80 mb-6">
                  Trabajamos con más de 35 proveedores internacionales, principalmente de 
                  origen europeo, garantizando productos de la más alta calidad y tecnología 
                  de vanguardia.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {['Alemania', 'Países Bajos', 'Dinamarca', 'España', 'Italia', 'Francia'].map((country) => (
                    <div 
                      key={country}
                      className="px-4 py-2 bg-primary-foreground/10 rounded-lg text-center text-sm"
                    >
                      {country}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Empresa;
