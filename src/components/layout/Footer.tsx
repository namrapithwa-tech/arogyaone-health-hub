import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import logo from "../../../public/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-18 h-18 rounded-xl  flex items-center justify-center">
                <img src={logo} alt="ArogyaOne Logo" className="w-16 h-16" />
              </div>
              <div>
                <h3 className="text-xl font-medium"><span className="font-extrabold">Arogya</span>One</h3>
                <p className="text-sm text-muted-foreground">Multispecialist Hospital</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              One Platform, Complete Healthcare. Providing exceptional medical services with compassion and cutting-edge technology.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Our Services", path: "/services" },
                { name: "Our Doctors", path: "/doctors" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Departments</h4>
            <ul className="space-y-3">
              {[
                "General Medicine",
                "Cardiology",
                "Radiology",
                "Neurology",
                "Orthopedics",
                "Pediatrics",
              ].map((dept) => (
                <li key={dept}>
                  <Link
                    to="/services"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {dept}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Mavdi Chokadi,<br />
                  150ft Ring Road,<br />
                  Rajkot - 360004, Gujarat, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+919173316294" className="text-muted-foreground hover:text-primary transition-colors">
                  +91 91733 16294
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@arogyaone.com" className="text-muted-foreground hover:text-primary transition-colors">
                  info@arogyaone.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">
                  Mon - Sat: 8AM - 8PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="border-t border-background/10">
        <div className="container-custom py-8">
          <div className="w-full h-64 rounded-2xl overflow-hidden bg-background/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.393928037316!2d70.7836920753354!3d22.263062929713357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959ca5dbb9dce8b%3A0xb806abb2548939fb!2sMavdi%20Chowkdi%2C%20Rajkot%2C%20Gujarat%20360004!5e0!3m2!1sen!2sin!4v1768455927273!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hospital Location"
            />
          </div>
        </div>
      </div>

      {/* Emergency Bar */}
      <div className="bg-emergency py-4">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <span className="text-lg font-semibold">Emergency? Need Immediate Help?</span>
          <a href="tel:+919876543210" className="flex items-center gap-2 bg-background text-foreground px-6 py-2 rounded-lg font-semibold hover:bg-background/90 transition-colors">
            <Phone className="w-5 h-5" />
            Call +91 99790 16294
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-foreground border-t border-background/10 py-6">
        <div className="container-custom text-center text-muted-foreground text-sm">
          <p>© {currentYear} <span className="font-extrabold"> - Arogya</span><span className="font-medium">One</span> Hospital Managment System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
