// HPI 1.7-V
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Heart, Car, Home, ArrowRight, CheckCircle2, Star, ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';

// --- Canonical Data Sources ---
// Preserving original content logic in a structured format for mapping
const SERVICES = [
  {
    id: 'life',
    title: 'LIFE INSURANCE',
    description: "Secure your family's financial future with comprehensive life insurance coverage that provides peace of mind and long-term protection.",
    icon: Shield,
    link: '/services'
  },
  {
    id: 'health',
    title: 'HEALTH INSURANCE',
    description: "Protect your health and well-being with comprehensive medical coverage that ensures access to quality healthcare when you need it most.",
    icon: Heart,
    link: '/services'
  },
  {
    id: 'auto',
    title: 'AUTO INSURANCE',
    description: "Drive with confidence knowing your vehicle is protected with comprehensive auto insurance coverage for all road situations.",
    icon: Car,
    link: '/services'
  },
  {
    id: 'property',
    title: 'PROPERTY INSURANCE',
    description: "Safeguard your home and belongings with property insurance that provides comprehensive protection against unexpected events.",
    icon: Home,
    link: '/services'
  }
];

const STATS = [
  { label: "Clients Protected", value: "15k+" },
  { label: "Claims Paid", value: "$50M+" },
  { label: "Support Available", value: "24/7" },
];

const FEATURES = [
  {
    title: "Tailored Coverage",
    description: "We don't believe in one-size-fits-all. Our experts craft policies that match your specific lifestyle and assets."
  },
  {
    title: "Rapid Claims",
    description: "Experience a streamlined claims process designed to get you back on your feet faster than industry standards."
  },
  {
    title: "Digital First",
    description: "Manage your entire portfolio, file claims, and adjust coverage through our secure, state-of-the-art digital portal."
  }
];

// --- Components ---

const SectionDivider = () => (
  <div className="w-full h-px bg-gridline/30" />
);

const Marquee = () => {
  return (
    <div className="w-full bg-foreground text-background overflow-hidden py-4 border-y border-gridline">
      <motion.div 
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...Array(8)].map((_, i) => (
          <span key={i} className="font-heading text-2xl md:text-4xl font-bold uppercase tracking-wider mx-8 flex items-center gap-4">
            Protection <span className="w-2 h-2 bg-background rounded-full" /> 
            Security <span className="w-2 h-2 bg-background rounded-full" /> 
            Peace of Mind <span className="w-2 h-2 bg-background rounded-full" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroRef = useRef<HTMLDivElement>(null);
  const heroScroll = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroY = useTransform(heroScroll.scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(heroScroll.scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-foreground overflow-clip selection:bg-foreground selection:text-background">
      <Header />

      {/* --- HERO SECTION --- */}
      {/* Replicating the structural layout of the inspiration image: Split Top, Full Image Bottom */}
      <section ref={heroRef} className="w-full max-w-[120rem] mx-auto pt-20 md:pt-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-gridline">
          {/* Top Left: Title */}
          <div className="border-r border-gridline p-8 md:p-16 lg:p-24 flex flex-col justify-end min-h-[40vh] lg:min-h-[50vh]">
            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase leading-[0.9]"
            >
              Insurance<br />Protection
            </motion.h1>
          </div>

          {/* Top Right: Intro & CTA */}
          <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-between min-h-[30vh] lg:min-h-[50vh] bg-secondary/30">
            <div className="max-w-md">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-paragraph text-lg md:text-xl leading-relaxed mb-8"
              >
                This is the space to introduce the Product section. Showcase the types of products available and underline any important or unique features.
                <br /><br />
                Comprehensive coverage solutions designed to protect your future. Experience peace of mind with our tailored insurance services.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Link 
                  to="/register" 
                  className="group inline-flex items-center gap-2 font-heading text-lg uppercase tracking-wide border-b border-foreground pb-1 hover:text-subtletext transition-colors"
                >
                  Get A Quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
            
            {/* Decorative Element */}
            <div className="hidden lg:flex justify-end">
               <div className="w-12 h-12 border border-gridline rounded-full flex items-center justify-center animate-spin-slow">
                  <Star className="w-6 h-6" />
               </div>
            </div>
          </div>
        </div>

        {/* Bottom: Full Bleed Image with Parallax */}
        <div className="w-full h-[60vh] md:h-[80vh] overflow-hidden relative border-b border-gridline">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="w-full h-[120%] relative -top-[10%]">
            <Image 
              src="https://static.wixstatic.com/media/800b50_ea3fec73b2c44ddca421c352b4dafbd6~mv2.png?originWidth=1920&originHeight=704"
              alt="Luxury vehicle showcasing auto insurance protection"
              className="w-full h-full object-cover"
              width={1920}
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
          </motion.div>
        </div>
      </section>

      <Marquee />

      {/* --- SERVICES GRID SECTION --- */}
      <section className="w-full max-w-[120rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Sticky Header for Services */}
          <div className="lg:col-span-4 border-r border-gridline p-8 md:p-12 lg:p-16 lg:sticky lg:top-0 lg:h-screen bg-background z-10 flex flex-col justify-between">
            <div>
              <span className="font-heading text-sm tracking-widest uppercase text-subtletext mb-4 block">Our Expertise</span>
              <h2 className="font-heading text-5xl md:text-6xl font-bold uppercase leading-none mb-8">
                Comprehensive<br />Services
              </h2>
              <p className="font-paragraph text-lg text-subtletext max-w-xs">
                We offer a comprehensive range of insurance products designed to meet your unique needs and provide complete protection.
              </p>
            </div>
            <div className="hidden lg:block">
               <Link to="/services" className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-gridline hover:bg-foreground hover:text-background transition-all duration-300">
                  <ArrowUpRight className="w-6 h-6" />
               </Link>
            </div>
          </div>

          {/* Scrollable Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {SERVICES.map((service, index) => (
                <Link 
                  key={service.id} 
                  to={service.link}
                  className="group relative border-b border-r border-gridline p-12 min-h-[400px] flex flex-col justify-between hover:bg-foreground hover:text-background transition-colors duration-500"
                >
                  <div className="flex justify-between items-start">
                    <service.icon className="w-12 h-12 stroke-1 group-hover:stroke-[1.5] transition-all" />
                    <span className="font-heading text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">0{index + 1}</span>
                  </div>
                  
                  <div>
                    <h3 className="font-heading text-3xl font-bold uppercase mb-4 tracking-wide">{service.title}</h3>
                    <p className="font-paragraph text-base opacity-70 group-hover:opacity-90 leading-relaxed max-w-sm">
                      {service.description}
                    </p>
                  </div>

                  <div className="absolute bottom-12 right-12 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="w-full max-w-[120rem] mx-auto border-b border-gridline bg-secondary">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gridline">
          {STATS.map((stat, i) => (
            <div key={i} className="p-12 md:p-16 text-center group hover:bg-background transition-colors duration-300">
              <h3 className="font-heading text-6xl md:text-7xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300 inline-block">{stat.value}</h3>
              <p className="font-paragraph text-sm uppercase tracking-widest text-subtletext">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- WHY CHOOSE US (Sticky Scroll) --- */}
      <section className="w-full max-w-[120rem] mx-auto py-24 md:py-32 px-6 md:px-12 lg:px-24 border-b border-gridline">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="relative">
            <div className="sticky top-32">
              <h2 className="font-heading text-5xl md:text-7xl font-bold uppercase leading-none mb-8">
                Why Choose<br />Atra Insurance?
              </h2>
              <p className="font-paragraph text-xl text-subtletext mb-12 max-w-md">
                We combine traditional values of trust and reliability with modern technology to deliver an unmatched insurance experience.
              </p>
              <Link 
                to="/register" 
                className="hidden lg:inline-block bg-foreground text-background px-10 py-4 font-heading uppercase tracking-wider hover:bg-destructive transition-colors"
              >
                Start Your Journey
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-12 md:gap-24">
            {FEATURES.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="bg-secondary p-8 md:p-12 border border-gridline relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Shield className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-foreground text-background rounded-full flex items-center justify-center mb-6 font-heading text-xl">
                    {i + 1}
                  </div>
                  <h3 className="font-heading text-3xl font-bold uppercase mb-4">{feature.title}</h3>
                  <p className="font-paragraph text-lg text-subtletext leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- LARGE IMAGE BREAK --- */}
      <section className="w-full max-w-[120rem] mx-auto h-[60vh] md:h-[80vh] relative overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="https://static.wixstatic.com/media/800b50_0b1de8b48d4444ba8da96dd1b1004574~mv2.png?originWidth=1920&originHeight=704"
            alt="Peace of mind"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 hover:scale-100"
            width={1920}
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="font-heading text-6xl md:text-8xl lg:text-9xl text-white font-bold uppercase tracking-tighter text-center mix-blend-overlay opacity-80">
            Secure<br />Your Future
          </h2>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="w-full max-w-[120rem] mx-auto bg-foreground text-background py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        {/* Abstract Background Lines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="absolute top-0 left-1/4 w-px h-full bg-background" />
           <div className="absolute top-0 left-2/4 w-px h-full bg-background" />
           <div className="absolute top-0 left-3/4 w-px h-full bg-background" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold uppercase mb-8 leading-none"
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-paragraph text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Take the first step towards comprehensive protection. Get a personalized quote today and discover the right insurance solution for your needs.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link 
              to="/register" 
              className="inline-block bg-background text-foreground px-16 py-6 font-heading text-xl uppercase tracking-widest hover:bg-destructive hover:text-white transition-all duration-300"
            >
              Get Your Quote
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}