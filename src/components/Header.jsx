import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, ChevronDown } from 'lucide-react';
import logo from '../images/proformaLogo.png';

export const Header = () => {
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  // Handle scroll to show/hide navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Only show navbar when at the very top (within 50px)
      if (currentScrollY < 50) {
        setIsVisible(true);
      } else {
        // Hide navbar when scrolled down
        setIsVisible(false);
        setServicesDropdown(false); // Close dropdown when hiding
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleServicesHover = (isHovering) => {
    setServicesDropdown(isHovering);
  };

  const handleServiceSelect = () => {
    setServicesDropdown(false);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const services = [
    { name: "Accounting", path: "/accounting" },
    { name: "Tax Services", path: "/tax" },
    { name: "IT Solutions", path: "/it" },
    { name: "Digital Services", path: "/digital" },
  ];

  return (
    <header className={`header ${isVisible ? 'header-visible' : 'header-hidden'}`}>
      {/* Main Navigation */}
      <div className="header-main">
        <div className="container">
          <div className="nav-container">
            {/* Logo */}
            <div className="logo-container">
              <Link to="/" className="logo-link">
                <img src={logo} alt="Proforma Insights" className="logo-image" />
                <div className="logo-text">
                  <span className="logo-main">Proforma</span>
                  <span className="logo-sub">Insights</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="desktop-nav">
              <Link
                to="/"
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
              >
                About Us
              </Link>

              <div
                className="dropdown-container"
                onMouseEnter={() => handleServicesHover(true)}
                onMouseLeave={() => handleServicesHover(false)}
              >
                <Link
                  to="/services"
                  className={`dropdown-btn ${servicesDropdown ? 'active' : ''} ${location.pathname === '/services' ? 'active' : ''}`}
                >
                  Our Services
                  <ChevronDown size={16} className={`dropdown-icon ${servicesDropdown ? 'rotated' : ''}`} />
                </Link>

                {servicesDropdown && (
                  <div className="dropdown-content">
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="dropdown-item"
                        onClick={handleServiceSelect}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/team"
                className={`nav-link ${location.pathname === '/team' ? 'active' : ''}`}
              >
                Our Team
              </Link>

              <Link to="/insights" className={`nav-link ${location.pathname === '/insights' ? 'active' : ''}`}>
                Insights
              </Link>

              <Link
                to="/contact"
                className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
              >
                Contact
              </Link>
            </nav>

            {/* CTA Button */}
            <Link to="/contact#inquiry" className="cta-button" onClick={() => {
              if (location.pathname === '/contact') {
                const el = document.getElementById('inquiry');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}>
              <Phone size={16} />
              Get Consultation
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <div className="menu-icon">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-nav-content">
            <button
              className="mobile-close-btn"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <span></span>
              <span></span>
            </button>

            <Link
              to="/"
              className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`mobile-nav-link ${location.pathname === '/about' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>

            <div className="mobile-dropdown">
              <button
                className="mobile-dropdown-btn"
                onClick={() => setServicesDropdown(!servicesDropdown)}
              >
                Our Services
                <ChevronDown size={16} className={`dropdown-icon ${servicesDropdown ? 'rotated' : ''}`} />
              </button>

              <div className={`mobile-dropdown-content ${servicesDropdown ? 'open' : ''}`}>
                <Link
                  to="/services"
                  className="mobile-dropdown-item"
                  onClick={handleServiceSelect}
                >
                  All Services
                </Link>
                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="mobile-dropdown-item"
                    onClick={handleServiceSelect}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/team"
              className={`mobile-nav-link ${location.pathname === '/team' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Our Team
            </Link>


            <Link to="/insights" className={`mobile-nav-link ${location.pathname === '/insights' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Insights
            </Link>


            <Link
              to="/contact"
              className={`mobile-nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact Us
            </Link>

            {/* Get Consultation Button in Mobile Menu */}
            <Link 
              to="/contact#inquiry" 
              className="mobile-cta-button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (location.pathname === '/contact') {
                  setTimeout(() => {
                    const el = document.getElementById('inquiry');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }, 100);
                }
              }}
            >
              <Phone size={18} />
              Get Consultation
            </Link>

            <div className="mobile-contact-info">
              <a href="tel:+977061545445" className="mobile-contact-link">
                <Phone size={18} />
                <span>061-545445</span>
              </a>



              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=proformadigitaltech@gmail.com`}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-contact-link"
                title="Send Email" >
                <Mail size={18} />
                proformadigitaltech@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}