import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { companyPhones, whatsappNumber } from '@/data/products';

const Footer = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=Hola, me gustaría recibir información sobre sus productos.`, '_blank');
  };

  const footerLinks = {
    productos: [
      { name: 'Equipamiento Avícola', path: '/equipamiento' },
      { name: 'Equipamiento Porcino', path: '/equipamiento' },
      { name: 'Cereales y Subproductos', path: '/cereales' },
      { name: 'Galpones Prefabricados', path: '/equipamiento/galpones-prefabricados' },
      { name: 'Silos y Almacenamiento', path: '/equipamiento/almacenamiento-silos' },
    ],
    empresa: [
      { name: 'Nuestra Historia', path: '/empresa' },
      { name: 'Misión y Valores', path: '/empresa#mision' },
      { name: 'Alcance Regional', path: '/empresa#alcance' },
      { name: 'Proveedores', path: '/empresa#proveedores' },
    ],
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <div className="text-3xl font-serif font-bold text-primary-foreground">
                SANAVI
              </div>
              <div className="text-sm font-medium tracking-widest uppercase text-primary-foreground/70">
                Americana
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
              Desde 1942, sirviendo al productor agropecuario con equipamiento de clase mundial y cereales de excelente calidad.
            </p>
            <Button 
              variant="secondary" 
              onClick={handleWhatsAppClick}
              className="gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Button>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Productos</h4>
            <ul className="space-y-3">
              {footerLinks.productos.map((link) => (
                <li key={link.path + link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors inline-flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors inline-flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/80">
                  Montevideo, Uruguay<br />
                  Presencia comercial en América
                </span>
              </li>
              {companyPhones.map((phone) => (
                <li key={phone} className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-secondary shrink-0" />
                  <a
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <a
                  href="mailto:info@sanavi.com.uy"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  info@sanavi.com.uy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} SANAVI Americana. Todos los derechos reservados.
            </p>
            <p className="text-sm text-primary-foreground/60">
              Desde 1942 al servicio del productor agropecuario
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
