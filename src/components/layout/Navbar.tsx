import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
// import { Button } from "@/components/ui/button";
import { Menu, X, Wrench } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Applications", path: "/applications" },
    { name: "Distributors", path: "/distributors" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-soft">
      <div className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">

            {/* Logo as single image */}
            <div className="flex items-center space-x-3">
              <div className="h-10 flex items-center">
                <img
                  src="/src/assets/Logo/Axiom_Logo.jpg"
                  alt="Axiom Lubricants"
                  className="h-12 lg:h-16 w-auto object-contain transition-transform duration-150 hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"; // fallback if image fails
                  }}
                />
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive(item.path)
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          {/* <div className="hidden lg:block">
            <Button 
              asChild
              className="bg-primary hover:bg-primary-hover text-primary-foreground font-medium shadow-medium hover:shadow-strong transition-all duration-300"
            >
              <Link to="/contact">Get Quote</Link>
            </Button>
          </div> */}

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors duration-200 ${isActive(item.path)
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                >
                  {item.name}
                </Link>
              ))}
              {/* <div className="pt-2 mt-2 border-t border-border">
                <Button 
                  asChild
                  className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-medium"
                >
                  <Link to="/contact">Get Quote</Link>
                </Button>
              </div> */}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;