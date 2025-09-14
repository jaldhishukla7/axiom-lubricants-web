import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Download, 
  Droplets,
  Wrench,
  Fuel,
  Cog,
  Shield,
  Zap,
  Filter
} from "lucide-react";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Metal Treatment",
    "Fuel Additives", 
    "Greases",
    "Hydraulic Fluids",
    "Engine Oils"
  ];

  const products = [
    {
      id: 1,
      name: "Metal Treatment Concentrate MTC-1000",
      category: "Metal Treatment",
      description: "Advanced metal conditioning formula that reduces friction and wear while extending equipment life.",
      features: ["Anti-wear protection", "Corrosion resistance", "Temperature stability"],
      applications: ["Manufacturing", "Automotive", "Heavy machinery"],
      specifications: {
        viscosity: "SAE 10W-30",
        flashPoint: "220°C",
        pourPoint: "-35°C"
      },
      icon: Shield,
      image: "/placeholder-product.jpg"
    },
    {
      id: 2,
      name: "Fuel Conditioner FC-500",
      category: "Fuel Additives",
      description: "Premium fuel additive that improves combustion efficiency and reduces emissions.",
      features: ["Fuel system cleaning", "Emission reduction", "Performance enhancement"],
      applications: ["Marine", "Transportation", "Power generation"],
      specifications: {
        density: "0.85 g/cm³",
        flashPoint: "65°C",
        solubility: "Fully miscible"
      },
      icon: Fuel,
      image: "/placeholder-product.jpg"
    },
    {
      id: 3,
      name: "Lithium Grease LG-2",
      category: "Greases",
      description: "High-performance lithium complex grease for extreme pressure applications.",
      features: ["Extreme pressure protection", "Water resistance", "Long service life"],
      applications: ["Bearings", "Gears", "Industrial equipment"],
      specifications: {
        nlgiGrade: "Grade 2",
        dropPoint: "250°C", 
        baseOil: "Mineral"
      },
      icon: Cog,
      image: "/placeholder-product.jpg"
    },
    {
      id: 4,
      name: "Hydraulic Fluid HF-46",
      category: "Hydraulic Fluids",
      description: "Premium hydraulic fluid designed for high-pressure industrial systems.",
      features: ["Anti-foam properties", "Oxidation stability", "Seal compatibility"],
      applications: ["Hydraulic systems", "Industrial machinery", "Mobile equipment"],
      specifications: {
        viscosity: "ISO VG 46",
        viscosityIndex: "105",
        density: "0.87 g/cm³"
      },
      icon: Droplets,
      image: "/placeholder-product.jpg"
    },
    {
      id: 5,
      name: "Engine Oil EO-15W40",
      category: "Engine Oils",
      description: "Heavy-duty engine oil for diesel and gasoline engines in demanding applications.",
      features: ["Multi-grade formula", "Sludge prevention", "Extended drain intervals"],
      applications: ["Heavy-duty trucks", "Construction equipment", "Marine engines"],
      specifications: {
        viscosity: "SAE 15W-40",
        apiRating: "CI-4/SL",
        flashPoint: "230°C"
      },
      icon: Zap,
      image: "/placeholder-product.jpg"
    },
    {
      id: 6,
      name: "Gear Oil GO-220",
      category: "Gear Oils",
      description: "Industrial gear oil providing superior protection for heavily loaded gears.",
      features: ["Load carrying capacity", "Thermal stability", "Rust protection"],
      applications: ["Industrial gearboxes", "Wind turbines", "Mining equipment"],
      specifications: {
        viscosity: "ISO VG 220",
        gearRating: "AGMA 5EP",
        pourPoint: "-20°C"
      },
      icon: Wrench,
      image: "/placeholder-product.jpg"
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="section-container">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
              Product Range
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed">
              Comprehensive selection of high-performance industrial lubricants 
              and additives engineered for maximum equipment protection and efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gradient-subtle border-b border-border">
        <div className="section-container">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-accent"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="industrial-card group">
                <CardContent className="p-0">
                  {/* Product Image */}
                  <div className="relative h-48 bg-gradient-metallic rounded-t-lg overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="p-6 bg-primary/10 rounded-2xl">
                        <product.icon className="h-16 w-16 text-primary" />
                      </div>
                    </div>
                    <Badge 
                      className="absolute top-4 right-4 bg-primary text-primary-foreground"
                    >
                      {product.category}
                    </Badge>
                  </div>

                  <div className="p-6">
                    {/* Product Header */}
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                        Key Features
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {product.features.map((feature, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Applications */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                        Applications
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {product.applications.map((app, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {app}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Specifications */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                        Specifications
                      </h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        {Object.entries(product.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t border-border">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Datasheet
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1 hover:bg-accent"
                      >
                        Technical Info
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
                <Search className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-heading font-semibold text-foreground mb-4">
                No products found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search terms or category filters.
              </p>
              <Button onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container text-center">
          <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
            Need Custom Solutions?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Our technical team can develop custom formulations to meet your specific 
            industrial lubrication requirements.
          </p>
          <Button 
            size="lg"
            className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold px-8 py-4"
          >
            Contact Technical Team
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Products;