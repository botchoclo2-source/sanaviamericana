import { Helmet } from 'react-helmet-async';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, MessageCircle, Clock, CheckCircle } from 'lucide-react';
import { companyPhones, whatsappNumber } from '@/data/products';
import { useToast } from '@/hooks/use-toast';

const Contacto = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    email: '',
    telefono: '',
    mensaje: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.telefono) {
      toast({
        title: "Teléfono requerido",
        description: "Por favor ingrese su número de teléfono para poder contactarlo.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Consulta enviada",
      description: "Nuestro equipo se pondrá en contacto con usted a la brevedad.",
    });
  };

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=Hola, me gustaría recibir información sobre sus productos.`,
      '_blank'
    );
  };

  return (
    <>
      <Helmet>
        <title>Contacto | SANAVI Americana</title>
        <meta 
          name="description" 
          content="Contáctenos para consultas sobre equipamiento avícola, porcino, cereales y subproductos. Teléfonos: +598 94 409 409, +598 94 676 548, +598 96 303 472" 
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
                Estamos para ayudarlo
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mt-4 mb-6">
                Contáctenos
              </h1>
              <p className="text-xl text-primary-foreground/80">
                Nuestro equipo de especialistas está listo para asesorarlo y encontrar 
                la mejor solución para sus necesidades.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info + Form */}
        <section ref={ref} className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8">
                  Información de contacto
                </h2>

                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Ubicación</h3>
                      <p className="text-muted-foreground">
                        Montevideo, Uruguay<br />
                        Presencia comercial en toda América
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Teléfonos</h3>
                      <div className="space-y-1">
                        {companyPhones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/\s/g, '')}`}
                            className="block text-muted-foreground hover:text-primary transition-colors"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <a
                        href="mailto:info@sanavi.com.uy"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        info@sanavi.com.uy
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Horario de atención</h3>
                      <p className="text-muted-foreground">
                        Lunes a Viernes: 9:00 - 18:00<br />
                        Sábados: 9:00 - 13:00
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="bg-[#25D366]/10 rounded-xl p-6 border border-[#25D366]/20">
                  <div className="flex items-start gap-4">
                    <MessageCircle className="w-8 h-8 text-[#25D366] shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">
                        ¿Prefiere WhatsApp?
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        Escríbanos directamente y reciba atención inmediata de nuestro equipo comercial.
                      </p>
                      <Button 
                        variant="whatsapp"
                        onClick={handleWhatsAppClick}
                        className="gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Abrir WhatsApp
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-card rounded-2xl p-8 border border-border shadow-md">
                  <h2 className="text-2xl font-serif font-bold text-foreground mb-2">
                    Envíenos su consulta
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Complete el formulario y nos pondremos en contacto a la brevedad.
                  </p>

                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                        ¡Consulta enviada!
                      </h3>
                      <p className="text-muted-foreground">
                        Gracias por contactarnos. Nuestro equipo revisará su mensaje 
                        y se comunicará con usted pronto.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="nombre">Nombre completo *</Label>
                          <Input
                            id="nombre"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Su nombre"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="empresa">Empresa</Label>
                          <Input
                            id="empresa"
                            name="empresa"
                            value={formData.empresa}
                            onChange={handleChange}
                            placeholder="Nombre de su empresa"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="correo@ejemplo.com"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="telefono">Teléfono *</Label>
                          <Input
                            id="telefono"
                            name="telefono"
                            type="tel"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="+598 99 123 456"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="mensaje">Mensaje *</Label>
                        <Textarea
                          id="mensaje"
                          name="mensaje"
                          value={formData.mensaje}
                          onChange={handleChange}
                          placeholder="Cuéntenos sobre su consulta, qué productos le interesan, etc."
                          rows={5}
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        variant="cta" 
                        size="lg" 
                        className="w-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Enviando...' : 'Enviar consulta'}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        Al enviar este formulario, acepta ser contactado por nuestro equipo comercial.
                      </p>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contacto;
