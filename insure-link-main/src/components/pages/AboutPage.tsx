import { motion } from 'framer-motion';
import { Target, Users, Award, TrendingUp } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Image } from '@/components/ui/image';

export default function AboutPage() {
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
            ABOUT ATRA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-paragraph text-xl text-primary-foreground max-w-4xl leading-relaxed"
          >
            Leading the industry with innovative insurance solutions and unwavering commitment to client protection since our establishment.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="w-full max-w-[120rem] mx-auto py-24 px-16">
        <div className="grid grid-cols-12 gap-16">
          <div className="col-span-6">
            <div className="border border-gridline p-12 h-full">
              <Target className="w-16 h-16 text-foreground mb-8" />
              <h2 className="font-heading text-4xl font-bold text-foreground tracking-wider uppercase mb-6">
                OUR MISSION
              </h2>
              <p className="font-paragraph text-lg text-foreground leading-relaxed">
                To provide comprehensive insurance solutions that protect our clients' assets, secure their future, and deliver peace of mind through exceptional service and innovative coverage options tailored to individual needs.
              </p>
            </div>
          </div>
          
          <div className="col-span-6">
            <div className="border border-gridline p-12 h-full">
              <TrendingUp className="w-16 h-16 text-foreground mb-8" />
              <h2 className="font-heading text-4xl font-bold text-foreground tracking-wider uppercase mb-6">
                OUR VISION
              </h2>
              <p className="font-paragraph text-lg text-foreground leading-relaxed">
                To become the most trusted insurance provider, recognized for excellence in customer service, innovative solutions, and unwavering commitment to protecting what matters most to our clients and their families.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="w-full max-w-[120rem] mx-auto py-24 px-16 bg-secondary">
        <div className="grid grid-cols-12 gap-16 items-center">
          <div className="col-span-7">
            <h2 className="font-heading text-5xl font-bold text-secondary-foreground tracking-wider uppercase mb-8">
              OUR STORY
            </h2>
            <div className="space-y-6">
              <p className="font-paragraph text-lg text-secondary-foreground leading-relaxed">
                Founded with a vision to revolutionize the insurance industry, ATRA has grown from a small local agency to a comprehensive insurance provider serving thousands of clients nationwide.
              </p>
              <p className="font-paragraph text-lg text-secondary-foreground leading-relaxed">
                Our journey began with a simple belief: insurance should be accessible, transparent, and tailored to individual needs. This philosophy continues to guide every decision we make and every policy we write.
              </p>
              <p className="font-paragraph text-lg text-secondary-foreground leading-relaxed">
                Today, we combine cutting-edge technology with personalized service to deliver insurance solutions that truly protect what matters most to our clients.
              </p>
            </div>
          </div>
          
          <div className="col-span-5">
            <Image 
              src="https://static.wixstatic.com/media/800b50_c70a8e6df03a4d07a5c7cb22cdb32644~mv2.png?originWidth=576&originHeight=448"
              alt="ATRA insurance company building"
              className="w-full h-[500px] object-cover border border-gridline"
              width={600}
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="w-full max-w-[120rem] mx-auto py-24 px-16">
        <h2 className="font-heading text-5xl font-bold text-foreground tracking-wider uppercase mb-16 text-center">
          OUR VALUES
        </h2>
        
        <div className="grid grid-cols-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-4 bg-secondary border border-gridline p-10"
          >
            <Award className="w-14 h-14 text-secondary-foreground mb-6" />
            <h3 className="font-heading text-2xl font-bold text-secondary-foreground tracking-wide uppercase mb-4">
              EXCELLENCE
            </h3>
            <p className="font-paragraph text-base text-secondary-foreground leading-relaxed">
              We strive for excellence in every aspect of our service, from policy design to claims processing, ensuring our clients receive the highest quality protection.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-4 bg-secondary border border-gridline p-10"
          >
            <Users className="w-14 h-14 text-secondary-foreground mb-6" />
            <h3 className="font-heading text-2xl font-bold text-secondary-foreground tracking-wide uppercase mb-4">
              INTEGRITY
            </h3>
            <p className="font-paragraph text-base text-secondary-foreground leading-relaxed">
              Transparency and honesty guide our relationships with clients, ensuring trust and confidence in every interaction and transaction.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="col-span-4 bg-secondary border border-gridline p-10"
          >
            <Target className="w-14 h-14 text-secondary-foreground mb-6" />
            <h3 className="font-heading text-2xl font-bold text-secondary-foreground tracking-wide uppercase mb-4">
              COMMITMENT
            </h3>
            <p className="font-paragraph text-base text-secondary-foreground leading-relaxed">
              Our dedication to client satisfaction drives us to go above and beyond, providing support and protection when it matters most.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full max-w-[120rem] mx-auto">
        <div className="bg-primary py-24 px-16">
          <div className="grid grid-cols-12 gap-12">
            <div className="col-span-3 text-center border-r border-gridline">
              <div className="font-heading text-6xl font-bold text-primary-foreground mb-4">
                15+
              </div>
              <p className="font-paragraph text-lg text-primary-foreground uppercase tracking-wide">
                Years Experience
              </p>
            </div>
            
            <div className="col-span-3 text-center border-r border-gridline">
              <div className="font-heading text-6xl font-bold text-primary-foreground mb-4">
                50K+
              </div>
              <p className="font-paragraph text-lg text-primary-foreground uppercase tracking-wide">
                Clients Served
              </p>
            </div>
            
            <div className="col-span-3 text-center border-r border-gridline">
              <div className="font-heading text-6xl font-bold text-primary-foreground mb-4">
                98%
              </div>
              <p className="font-paragraph text-lg text-primary-foreground uppercase tracking-wide">
                Client Satisfaction
              </p>
            </div>
            
            <div className="col-span-3 text-center">
              <div className="font-heading text-6xl font-bold text-primary-foreground mb-4">
                24/7
              </div>
              <p className="font-paragraph text-lg text-primary-foreground uppercase tracking-wide">
                Support Available
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
