import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { brands } from '@/data/products';

const BrandsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 bg-muted/30 overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
            Marcas que representamos
          </h2>
          <p className="text-muted-foreground mt-2">
            Aliados estratégicos de clase mundial
          </p>
        </motion.div>

        {/* Brands Marquee */}
        <div className="relative">
          <div className="flex gap-12 overflow-hidden">
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
              className="flex gap-12 shrink-0"
            >
              {[...brands, ...brands].map((brand, index) => (
                <motion.div
                  key={`${brand.id}-${index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: (index % brands.length) * 0.1 }}
                  className="flex flex-col items-center justify-center min-w-[160px] h-24 px-8 py-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all group"
                >
                  <span className="font-serif font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                    {brand.name}
                  </span>
                  <span className="text-xs text-muted-foreground mt-1">
                    {brand.country}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Fade edges */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-muted/30 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-muted/30 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
