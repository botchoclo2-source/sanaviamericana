import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { History, Target, Globe, Users } from 'lucide-react';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const milestones = [
    {
      year: '1942',
      title: 'Fundación',
      description: 'Primera fábrica uruguaya de equipamiento avícola',
    },
    {
      year: '1989',
      title: 'Transformación',
      description: 'Inicio de importación y comercialización de equipos y cereales',
    },
    {
      year: 'Hoy',
      title: 'Liderazgo Regional',
      description: 'Uno de los mayores importadores de pellets y expeller de la región',
    },
  ];

  const values = [
    {
      icon: History,
      title: 'Trayectoria',
      description: 'Más de 80 años de experiencia en el sector agroindustrial',
    },
    {
      icon: Target,
      title: 'Misión',
      description: 'Aumentar la productividad y competitividad del productor',
    },
    {
      icon: Globe,
      title: 'Alcance',
      description: 'Presencia comercial en múltiples países de América',
    },
    {
      icon: Users,
      title: 'Equipo',
      description: 'Personal altamente capacitado en el continente',
    },
  ];

  return (
    <section ref={ref} className="section-padding bg-primary text-primary-foreground overflow-hidden">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-secondary font-medium text-sm uppercase tracking-wider"
            >
              Nuestra Historia
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-4 mb-6"
            >
              Una empresa histórica al servicio del{' '}
              <span className="text-secondary">productor</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-primary-foreground/80 text-lg leading-relaxed mb-8"
            >
              Desde 1942, SANAVI Americana ha sido pionera en el desarrollo del sector 
              avícola y agropecuario en Uruguay y la región. Nuestra misión es servir al 
              productor con equipamiento moderno y cereales de excelente calidad, 
              contribuyendo a mejorar su productividad y competitividad.
            </motion.p>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-20 shrink-0">
                    <span className="text-2xl font-serif font-bold text-secondary">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="border-l-2 border-primary-foreground/20 pl-4">
                    <h4 className="font-semibold text-primary-foreground mb-1">
                      {milestone.title}
                    </h4>
                    <p className="text-primary-foreground/70 text-sm">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="bg-primary-foreground/5 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-serif font-semibold text-lg mb-2">{value.title}</h4>
                <p className="text-primary-foreground/70 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
