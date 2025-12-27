import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { whatsappNumber } from '@/data/products';

const WhatsAppButton = () => {
  const handleClick = () => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=Hola, me gustaría recibir asesoramiento sobre sus productos.`,
      '_blank'
    );
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#20BD5A] transition-colors animate-pulse-glow"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7 md:w-8 md:h-8" />
    </motion.button>
  );
};

export default WhatsAppButton;
