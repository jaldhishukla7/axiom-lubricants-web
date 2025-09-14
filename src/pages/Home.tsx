import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Shield, 
  Zap, 
  Award, 
  TrendingUp, 
  Users, 
  Wrench,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import heroImage from "@/assets/hero-industrial.jpg";
import productsImage from "@/assets/products-overview.jpg";

const Home = () => {
  const benefits = [
    {
      icon: Shield,
      title: "Enhanced Equipment Protection",
      description: "Advanced formulations that protect your machinery from wear, corrosion, and extreme conditions."
    },
    {
      icon: TrendingUp,
      title: "Reduced Maintenance Costs",
      description: "Extend equipment lifespan and reduce downtime with our high-performance lubricants."
    },
    {
      icon: Zap,
      title: "Improved Efficiency",
      description: "Optimize performance and energy consumption across your industrial operations."
    },
    {
      icon: Award,
      title: "Industry Certified",
      description: "Meet and exceed industry standards with our certified high-quality products."
    }
  ];

  const stats = [
    { number: "1+", label: "Years of Excellence" },
    { number: "50+", label: "Industrial Clients" },
    { number: "100%", label: "Customer Satisfaction" },
    { number: "50+", label: "Product Solutions" }
  ];

  const features = [
    "Proprietary lubrication technology",
    "Comprehensive technical support",
    "Custom formulation capabilities",
    "Global distribution network",
    "ISO certified manufacturing",
    "24/7 customer service"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Industrial machinery with high-performance lubricants"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
        </div>
        
        <div className="relative section-container py-24 lg:py-32">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-7xl font-heading font-bold mb-6 leading-tight">
              Enhancing Equipment
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
                Longevity
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed max-w-3xl">
              Leading provider of high-performance industrial lubricants and additives. 
              Reduce maintenance costs and maximize operational efficiency with our 
              advanced lubrication solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button 
                size="lg" 
                asChild
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 text-lg shadow-strong hover:shadow-glow transition-all duration-300"
              >
                <Link to="/products">
                  Explore Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                asChild
                // className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 text-lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 text-lg shadow-strong hover:shadow-glow transition-all duration-300"
              >
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-white/20">
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-yellow-400" />
                <span className="text-white/80 text-sm font-medium">ISO Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-green-400" />
                <span className="text-white/80 text-sm font-medium">50+ Satisfied Clients</span>
              </div>
              <div className="flex items-center space-x-2">
                <Wrench className="h-5 w-5 text-blue-400" />
                <span className="text-white/80 text-sm font-medium">1+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Why Choose Our Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the advantages that make our industrial lubricants the preferred 
              choice for leading manufacturers worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="industrial-card group hover:scale-105 transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <div className="mb-6 mx-auto w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-6xl font-heading font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-white/80 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
                Professional Grade
                <span className="block text-primary">Product Range</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                From metal treatment concentrates to specialized lithium greases, 
                our comprehensive product line meets the demanding requirements of 
                modern industrial operations.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                    <span className="text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                size="lg" 
                asChild
                className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold px-8 py-4 shadow-medium hover:shadow-strong transition-all duration-300"
              >
                <Link to="/products">
                  View All Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            
            <div className="relative">
              <img 
                src={productsImage} 
                alt="Industrial lubricant products showcase"
                className="w-full rounded-2xl shadow-strong"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Ready to Optimize Your Operations?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Get expert recommendations for your specific industrial lubrication needs. 
              Our technical team is ready to help you maximize equipment performance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                asChild
                className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold px-8 py-4 text-lg shadow-medium hover:shadow-strong transition-all duration-300"
              >
                <Link to="/contact">
                  Get Technical Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                asChild
                className="border-border hover:bg-accent font-semibold px-8 py-4 text-lg"
              >
                <Link to="/distributors">Become a Distributor</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;