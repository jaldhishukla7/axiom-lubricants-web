import { Link } from "react-router-dom";
import { Wrench, Mail, Phone, MapPin, Facebook, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-hero text-white">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-white/10 rounded-lg">
                <Wrench className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">Industrial Lubricants</h3>
                <p className="text-sm text-white/80">High-Performance Solutions</p>
              </div>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Leading provider of industrial lubricants and additives, enhancing equipment 
              longevity and reducing maintenance costs across industries.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/about" },
                { name: "Products", path: "/products" },
                { name: "Applications", path: "/applications" },
                { name: "Distributors", path: "/distributors" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Products</h4>
            <ul className="space-y-3">
              {[
                "Metal Treatment Concentrate",
                "Fuel Conditioner",
                "Lithium Grease",
                "Hydraulic Fluids",
                "Engine Oils",
              ].map((product) => (
                <li key={product}>
                  <span className="text-white/80">{product}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 text-white/80 flex-shrink-0" />
                <div className="text-white/80">
                  <p>A-610 World Trade Tower</p>
                  <p>Behind Skoda Showroom, </p>
                  <p>Village Makarba</p>
                  <p>Ahmedabad - 380051</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-white/80 flex-shrink-0" />
                <a 
                  href="tel:+1234567890" 
                  className="text-white/80 hover:text-white transition-colors"
                >
                  +91 99781 12996
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-white/80 flex-shrink-0" />
                <a 
                  href="mailto:info@industriallubricants.com" 
                  className="text-white/80 hover:text-white transition-colors"
                >
                  info@industriallubricants.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm">
            © 2024 Industrial Lubricants. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-white/60 hover:text-white/80 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white/60 hover:text-white/80 text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;