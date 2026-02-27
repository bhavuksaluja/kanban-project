import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Shield, Heart, Car, Home, Briefcase, Plane } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';
import { BaseCrudService } from '@/integrations';
import { InsuranceServices } from '@/entities';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function ServicesPage() {
  const [services, setServices] = useState<InsuranceServices[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const result = await BaseCrudService.getAll<InsuranceServices>('insuranceservices');
      setServices(result.items);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getIcon = (index: number) => {
    const icons = [Shield, Heart, Car, Home, Briefcase, Plane];
    const IconComponent = icons[index % icons.length];
    return <IconComponent className="w-16 h-16 text-foreground mb-6" />;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="w-full max-w-[120rem] mx-auto pt-24">
        <div className="px-16 py-24 bg-primary">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-heading text-7xl font-bold text-primary-foreground tracking-wider uppercase mb-8"
          >
            OUR SERVICES
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-paragraph text-xl text-primary-foreground max-w-4xl leading-relaxed"
          >
            Comprehensive insurance solutions designed to protect what matters most. Explore our range of coverage options tailored to your unique needs.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="w-full max-w-[120rem] mx-auto py-24 px-16" style={{ minHeight: '600px' }}>
        {isLoading ? null : services.length > 0 ? (
          <div className="grid grid-cols-12 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="col-span-6 bg-secondary border border-gridline overflow-hidden"
              >
                {service.serviceImage && (
                  <div className="w-full h-64 overflow-hidden">
                    <Image 
                      src={service.serviceImage}
                      alt={service.serviceName || 'Insurance service'}
                      className="w-full h-full object-cover"
                      width={600}
                    />
                  </div>
                )}
                
                <div className="p-12">
                  {getIcon(index)}
                  <h3 className="font-heading text-3xl font-bold text-secondary-foreground tracking-wide uppercase mb-4">
                    {service.serviceName}
                  </h3>
                  
                  {service.description && (
                    <p className="font-paragraph text-base text-secondary-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>
                  )}
                  
                  {service.keyBenefits && (
                    <div className="mb-6">
                      <h4 className="font-heading text-lg font-semibold text-secondary-foreground tracking-wide uppercase mb-3">
                        Key Benefits
                      </h4>
                      <p className="font-paragraph text-sm text-secondary-foreground leading-relaxed">
                        {service.keyBenefits}
                      </p>
                    </div>
                  )}
                  
                  {service.coverageDetails && (
                    <div className="mb-6">
                      <h4 className="font-heading text-lg font-semibold text-secondary-foreground tracking-wide uppercase mb-3">
                        Coverage Details
                      </h4>
                      <p className="font-paragraph text-sm text-secondary-foreground leading-relaxed">
                        {service.coverageDetails}
                      </p>
                    </div>
                  )}
                  
                  {service.eligibilityCriteria && (
                    <div className="mb-6">
                      <h4 className="font-heading text-lg font-semibold text-secondary-foreground tracking-wide uppercase mb-3">
                        Eligibility
                      </h4>
                      <p className="font-paragraph text-sm text-secondary-foreground leading-relaxed">
                        {service.eligibilityCriteria}
                      </p>
                    </div>
                  )}
                  
                  {service.learnMoreUrl && (
                    <a 
                      href={service.learnMoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-paragraph text-sm text-secondary-foreground underline hover:text-subtletext transition-colors uppercase"
                    >
                      Learn More
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="font-paragraph text-lg text-foreground">
              No services available at the moment. Please check back later.
            </p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="w-full max-w-[120rem] mx-auto">
        <div className="bg-primary py-24 px-16">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="font-heading text-5xl font-bold text-primary-foreground tracking-wider uppercase mb-8">
              READY TO PROTECT YOUR FUTURE?
            </h2>
            <p className="font-paragraph text-lg text-primary-foreground mb-12 leading-relaxed">
              Get a personalized quote today and discover how our insurance solutions can provide the protection you need.
            </p>
            <a 
              href="/register" 
              className="inline-block font-paragraph text-base bg-secondary text-secondary-foreground px-12 py-5 hover:bg-background transition-colors tracking-wide uppercase"
            >
              Get Your Quote
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
