import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { companyInfo } from '../mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'PM Surya Ghar', path: '/pm-surya-ghar' },
    { name: 'Calculator', path: '/calculator' },
    { name: 'Partners', path: '/partners' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => location.pathname === path;

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}`, '_blank');
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-secondary text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a href={`tel:${companyInfo.phone}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone size={14} />
                <span className="hidden sm:inline">{companyInfo.phone}</span>
              </a>
              <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail size={14} />
                <span className="hidden md:inline">{companyInfo.email}</span>
              </a>
            </div>
            <div className="text-xs sm:text-sm">
              <span className="font-medium">UPNEDA &amp; PM Surya Ghar Approved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-white py-2'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="/brand/radion-power-logo.png" 
                alt="Radion Power - Built on Trust. Powered by Light." 
                className="h-20 md:h-24 lg:h-28 w-auto object-contain"
                data-testid="header-logo-img"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive(link.path)
                      ? 'text-primary bg-accent'
                      : 'text-foreground hover:text-primary hover:bg-accent/50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleWhatsApp}
                className="gap-2"
              >
                <MessageCircle size={16} />
                <span className="hidden lg:inline">WhatsApp</span>
              </Button>
              <Link to="/refer-earn">
                <Button size="sm" data-testid="header-refer-earn-btn">Refer & Earn</Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 text-base font-medium rounded-md transition-colors ${
                    isActive(link.path)
                      ? 'text-primary bg-accent'
                      : 'text-foreground hover:text-primary hover:bg-accent/50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-4">
                <Button onClick={handleWhatsApp} variant="outline" className="w-full gap-2">
                  <MessageCircle size={16} />
                  WhatsApp Us
                </Button>
                <Link to="/refer-earn" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full">Refer & Earn</Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Floating WhatsApp Button — real WhatsApp glyph */}
      <a
        href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Hi Radion Power, I'm interested in a free solar consultation.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20b959] transition-all hover:scale-110"
        aria-label="Contact on WhatsApp"
        data-testid="floating-whatsapp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 01-.315-.1c-.802-.402-1.504-.817-2.163-1.4-.545-.484-1.09-1.077-1.474-1.692-.24-.375-.024-.578.168-.766.168-.165.354-.418.516-.606.174-.2.24-.351.348-.573.108-.222.054-.414-.03-.577-.084-.163-.36-.9-.492-1.229-.132-.328-.264-.271-.372-.271-.096 0-.204-.012-.312-.012a.605.605 0 00-.437.204c-.145.155-.564.55-.564 1.343 0 .793.577 1.56.659 1.669.084.107 1.114 1.702 2.7 2.393.647.28 1.15.446 1.542.573.649.208 1.239.18 1.706.108.52-.079 1.601-.653 1.826-1.285.226-.634.226-1.177.156-1.286-.066-.108-.24-.166-.502-.294z"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M27.286 4.71C24.192 1.616 20.202 0 16.001 0 7.336 0 .366 7.014.312 15.68c0 2.755.744 5.474 2.087 7.878L.19 32l8.665-2.275a15.917 15.917 0 007.146 1.716h.007c8.664 0 15.653-7.014 15.673-15.68a15.503 15.503 0 00-4.395-11.05zm-11.29 24.144h-.008a13.06 13.06 0 01-6.657-1.828l-.478-.284-4.947 1.297 1.325-4.844-.311-.5A13.078 13.078 0 012.87 15.68c0-7.203 5.884-13.06 13.128-13.06 3.51 0 6.802 1.375 9.28 3.852a13.02 13.02 0 013.847 9.229c-.003 7.199-5.882 13.056-13.13 13.056z"/>
        </svg>
      </a>
    </>
  );
};

export default Header;