import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BaseCrudService } from '@/integrations';
import { Registrations } from '@/entities';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    applicantName: '',
    emailAddress: '',
    phoneNumber: '',
    insuranceType: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const registration: Registrations = {
        _id: crypto.randomUUID(),
        applicantName: formData.applicantName,
        emailAddress: formData.emailAddress,
        phoneNumber: formData.phoneNumber,
        insuranceType: formData.insuranceType,
        submissionDate: new Date().toISOString(),
      };

      await BaseCrudService.create('registrations', registration);
      
      // Reset form
      setFormData({
        applicantName: '',
        emailAddress: '',
        phoneNumber: '',
        insuranceType: '',
      });

      // Show success and redirect
      alert('Registration submitted successfully! We will contact you soon.');
      navigate('/');
    } catch (error) {
      console.error('Error submitting registration:', error);
      alert('There was an error submitting your registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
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
            GET A QUOTE
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-paragraph text-xl text-primary-foreground max-w-4xl leading-relaxed"
          >
            Take the first step towards comprehensive protection. Fill out the form below and our insurance specialists will contact you with a personalized quote.
          </motion.p>
        </div>
      </section>

      {/* Registration Form */}
      <section className="w-full max-w-[120rem] mx-auto py-24 px-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-secondary border border-gridline p-16"
          >
            <h2 className="font-heading text-4xl font-bold text-secondary-foreground tracking-wider uppercase mb-12">
              REGISTRATION FORM
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <Label 
                  htmlFor="applicantName" 
                  className="font-heading text-base font-semibold text-secondary-foreground tracking-wide uppercase mb-3 block"
                >
                  Full Name *
                </Label>
                <Input
                  id="applicantName"
                  name="applicantName"
                  type="text"
                  required
                  value={formData.applicantName}
                  onChange={handleChange}
                  className="w-full bg-background border-gridline text-foreground font-paragraph text-base px-4 py-6"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <Label 
                  htmlFor="emailAddress" 
                  className="font-heading text-base font-semibold text-secondary-foreground tracking-wide uppercase mb-3 block"
                >
                  Email Address *
                </Label>
                <Input
                  id="emailAddress"
                  name="emailAddress"
                  type="email"
                  required
                  value={formData.emailAddress}
                  onChange={handleChange}
                  className="w-full bg-background border-gridline text-foreground font-paragraph text-base px-4 py-6"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <Label 
                  htmlFor="phoneNumber" 
                  className="font-heading text-base font-semibold text-secondary-foreground tracking-wide uppercase mb-3 block"
                >
                  Phone Number *
                </Label>
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  required
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full bg-background border-gridline text-foreground font-paragraph text-base px-4 py-6"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <Label 
                  htmlFor="insuranceType" 
                  className="font-heading text-base font-semibold text-secondary-foreground tracking-wide uppercase mb-3 block"
                >
                  Insurance Type *
                </Label>
                <select
                  id="insuranceType"
                  name="insuranceType"
                  required
                  value={formData.insuranceType}
                  onChange={handleChange}
                  className="w-full bg-background border border-gridline text-foreground font-paragraph text-base px-4 py-6 focus:outline-none focus:ring-2 focus:ring-foreground"
                >
                  <option value="">Select insurance type</option>
                  <option value="Life Insurance">Life Insurance</option>
                  <option value="Health Insurance">Health Insurance</option>
                  <option value="Auto Insurance">Auto Insurance</option>
                  <option value="Property Insurance">Property Insurance</option>
                  <option value="Business Insurance">Business Insurance</option>
                  <option value="Travel Insurance">Travel Insurance</option>
                </select>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full font-paragraph text-base bg-primary text-primary-foreground px-12 py-6 hover:bg-foreground transition-colors tracking-wide uppercase disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <LoadingSpinner />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    'Submit Registration'
                  )}
                </button>
              </div>
            </form>

            <div className="mt-12 pt-12 border-t border-gridline">
              <p className="font-paragraph text-sm text-subtletext text-center leading-relaxed">
                By submitting this form, you agree to be contacted by our insurance specialists regarding your quote request. We respect your privacy and will never share your information with third parties.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="w-full max-w-[120rem] mx-auto py-24 px-16 bg-secondary">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-heading text-4xl font-bold text-secondary-foreground tracking-wider uppercase mb-8">
            WHAT HAPPENS NEXT?
          </h2>
          <div className="grid grid-cols-3 gap-12 mt-12">
            <div>
              <div className="font-heading text-5xl font-bold text-secondary-foreground mb-4">
                01
              </div>
              <h3 className="font-heading text-xl font-semibold text-secondary-foreground tracking-wide uppercase mb-3">
                REVIEW
              </h3>
              <p className="font-paragraph text-base text-secondary-foreground leading-relaxed">
                Our team reviews your information and insurance needs
              </p>
            </div>
            
            <div>
              <div className="font-heading text-5xl font-bold text-secondary-foreground mb-4">
                02
              </div>
              <h3 className="font-heading text-xl font-semibold text-secondary-foreground tracking-wide uppercase mb-3">
                CONTACT
              </h3>
              <p className="font-paragraph text-base text-secondary-foreground leading-relaxed">
                We reach out within 24 hours to discuss your options
              </p>
            </div>
            
            <div>
              <div className="font-heading text-5xl font-bold text-secondary-foreground mb-4">
                03
              </div>
              <h3 className="font-heading text-xl font-semibold text-secondary-foreground tracking-wide uppercase mb-3">
                PROTECT
              </h3>
              <p className="font-paragraph text-base text-secondary-foreground leading-relaxed">
                Get your personalized quote and start your coverage
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
