import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactPage() {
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
            CONTACT US
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-paragraph text-xl text-primary-foreground max-w-4xl leading-relaxed"
          >
            Get in touch with our team of insurance experts. We're here to answer your questions and help you find the perfect coverage solution.
          </motion.p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="w-full max-w-[120rem] mx-auto py-24 px-16">
        <div className="grid grid-cols-12 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-6 bg-secondary border border-gridline p-12"
          >
            <Mail className="w-16 h-16 text-secondary-foreground mb-6" />
            <h3 className="font-heading text-3xl font-bold text-secondary-foreground tracking-wide uppercase mb-4">
              EMAIL US
            </h3>
            <p className="font-paragraph text-base text-secondary-foreground mb-4 leading-relaxed">
              Send us an email and we'll respond within 24 hours.
            </p>
            <a 
              href="mailto:info@atrainsurance.com" 
              className="font-paragraph text-lg text-secondary-foreground underline hover:text-subtletext transition-colors"
            >
              info@atrainsurance.com
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-6 bg-secondary border border-gridline p-12"
          >
            <Phone className="w-16 h-16 text-secondary-foreground mb-6" />
            <h3 className="font-heading text-3xl font-bold text-secondary-foreground tracking-wide uppercase mb-4">
              CALL US
            </h3>
            <p className="font-paragraph text-base text-secondary-foreground mb-4 leading-relaxed">
              Speak directly with our insurance specialists.
            </p>
            <a 
              href="tel:+15551234567" 
              className="font-paragraph text-lg text-secondary-foreground underline hover:text-subtletext transition-colors"
            >
              +1 (555) 123-4567
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-6 bg-secondary border border-gridline p-12"
          >
            <MapPin className="w-16 h-16 text-secondary-foreground mb-6" />
            <h3 className="font-heading text-3xl font-bold text-secondary-foreground tracking-wide uppercase mb-4">
              VISIT US
            </h3>
            <p className="font-paragraph text-base text-secondary-foreground mb-4 leading-relaxed">
              Come to our office for a personal consultation.
            </p>
            <p className="font-paragraph text-lg text-secondary-foreground">
              123 Insurance Boulevard<br />
              Suite 100<br />
              New York, NY 10001
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-6 bg-secondary border border-gridline p-12"
          >
            <Clock className="w-16 h-16 text-secondary-foreground mb-6" />
            <h3 className="font-heading text-3xl font-bold text-secondary-foreground tracking-wide uppercase mb-4">
              OFFICE HOURS
            </h3>
            <p className="font-paragraph text-base text-secondary-foreground mb-4 leading-relaxed">
              Our team is available during the following hours:
            </p>
            <div className="font-paragraph text-base text-secondary-foreground space-y-2">
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Additional Contact Methods */}
      <section className="w-full max-w-[120rem] mx-auto py-24 px-16 bg-secondary">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-heading text-5xl font-bold text-secondary-foreground tracking-wider uppercase mb-8">
            NEED IMMEDIATE ASSISTANCE?
          </h2>
          <p className="font-paragraph text-lg text-secondary-foreground mb-12 leading-relaxed">
            For urgent matters or claims, our 24/7 emergency hotline is always available to provide immediate support and guidance.
          </p>
          <div className="flex justify-center gap-8">
            <a 
              href="tel:+15551234567" 
              className="inline-block font-paragraph text-base bg-primary text-primary-foreground px-12 py-5 hover:bg-foreground transition-colors tracking-wide uppercase"
            >
              Emergency Hotline
            </a>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="w-full max-w-[120rem] mx-auto">
        <div className="bg-primary border-t border-gridline" style={{ minHeight: '400px' }}>
          <div className="h-full flex items-center justify-center px-16 py-24">
            <div className="text-center">
              <MapPin className="w-20 h-20 text-primary-foreground mx-auto mb-6" />
              <h3 className="font-heading text-3xl font-bold text-primary-foreground tracking-wide uppercase mb-4">
                FIND US ON THE MAP
              </h3>
              <p className="font-paragraph text-lg text-primary-foreground">
                123 Insurance Boulevard, Suite 100, New York, NY 10001
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
