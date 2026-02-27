import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary border-b border-gridline">
      <div className="max-w-[120rem] mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-heading text-2xl font-bold text-primary-foreground tracking-wider">
            ATRA
          </Link>
          
          <nav className="flex items-center gap-12">
            <Link 
              to="/" 
              className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors tracking-wide uppercase"
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors tracking-wide uppercase"
            >
              About Us
            </Link>
            <Link 
              to="/services" 
              className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors tracking-wide uppercase"
            >
              Services
            </Link>
            <Link 
              to="/contact" 
              className="font-paragraph text-sm text-primary-foreground hover:text-subtletext transition-colors tracking-wide uppercase"
            >
              Contact
            </Link>
            <Link 
              to="/register" 
              className="font-paragraph text-sm bg-secondary text-secondary-foreground px-6 py-2 hover:bg-background transition-colors tracking-wide uppercase"
            >
              Get A Quote
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
