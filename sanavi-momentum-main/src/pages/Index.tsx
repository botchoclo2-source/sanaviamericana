import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import BusinessLinesSection from '@/components/home/BusinessLinesSection';
import AboutSection from '@/components/home/AboutSection';
import FeaturedCategoriesSection from '@/components/home/FeaturedCategoriesSection';
import BrandsSection from '@/components/home/BrandsSection';
import ProducerTypesSection from '@/components/home/ProducerTypesSection';
import CTASection from '@/components/home/CTASection';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>SANAVI Americana | Equipamiento Avícola y Porcino | Cereales y Subproductos</title>
        <meta 
          name="description" 
          content="Desde 1942, SANAVI Americana provee equipamiento avícola y porcino de clase mundial, cereales y subproductos de calidad internacional para productores en Latinoamérica." 
        />
        <meta name="keywords" content="equipamiento avícola, equipamiento porcino, silos, galpones, cereales, pellets, soja, Uruguay" />
        <link rel="canonical" href="https://sanavi.com.uy" />
      </Helmet>
      
      <Layout>
        <HeroSection />
        <BusinessLinesSection />
        <FeaturedCategoriesSection />
        <AboutSection />
        <ProducerTypesSection />
        <BrandsSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
