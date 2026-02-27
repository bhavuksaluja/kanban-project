import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary border-t border-gridline">
      <div className="max-w-[120rem] mx-auto px-8 py-16">
        <div className="grid grid-cols-12 gap-12">
          <div className="col-span-4">
            <h3 className="font-heading text-2xl font-bold text-primary-foreground tracking-wider mb-6">
              ATRA
            </h3>
            <p className="font-paragraph text-base text-primary-foreground mb-6">
              Providing comprehensive insurance solutions tailored to your needs. Protecting what matters most to you.
            </p>
          </div>
          
          <div className="col-span-2">
            <h4 className="font-heading text-lg font-semibold text-primary-foreground tracking-wide mb-6 uppercase">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-4">
              <Link 
                to="/" 
                className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors"
              >
                About Us
              </Link>
              <Link 
                to="/services" 
                className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors"
              >
                Services
              </Link>
              <Link 
                to="/contact" 
                className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>
          
          <div className="col-span-3">
            <h4 className="font-heading text-lg font-semibold text-primary-foreground tracking-wide mb-6 uppercase">
              Services
            </h4>
            <nav className="flex flex-col gap-4">
              <Link 
                to="/services" 
                className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors"
              >
                Life Insurance
              </Link>
              <Link 
                to="/services" 
                className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors"
              >
                Health Insurance
              </Link>
              <Link 
                to="/services" 
                className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors"
              >
                Auto Insurance
              </Link>
              <Link 
                to="/services" 
                className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors"
              >
                Property Insurance
              </Link>
            </nav>
          </div>
          
          <div className="col-span-3">
            <h4 className="font-heading text-lg font-semibold text-primary-foreground tracking-wide mb-6 uppercase">
              Contact Info
            </h4>
            <div className="flex flex-col gap-4">
              <p className="font-paragraph text-sm text-primary-foreground">
                Email: info@atrainsurance.com
              </p>
              <p className="font-paragraph text-sm text-primary-foreground">
                Phone: +1 (555) 123-4567
              </p>
              <p className="font-paragraph text-sm text-primary-foreground">
                Address: 123 Insurance Blvd, Suite 100
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gridline mt-12 pt-8">
          <p className="font-paragraph text-sm text-subtletext text-center">
            © 2026 ATRA Insurance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
