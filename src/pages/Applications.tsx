import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Factory, 
  Car, 
  Ship, 
  Plane,
  Zap,
  Building,
  Quote,
  Star,
  TrendingUp,
  Shield,
  DollarSign,
  Clock
} from "lucide-react";

const Applications = () => {
  const industries = [
    {
      icon: Factory,
      title: "Manufacturing",
      description: "Complete lubrication solutions for production machinery, conveyors, and assembly lines.",
      benefits: ["Reduced downtime", "Extended equipment life", "Improved efficiency"],
      products: ["Metal Treatment Concentrate", "Hydraulic Fluids", "Gear Oils"],
      savings: "Up to 30% reduction in maintenance costs"
    },
    {
      icon: Car,
      title: "Automotive",
      description: "High-performance lubricants for automotive manufacturing and maintenance operations.",
      benefits: ["Enhanced performance", "Fuel efficiency", "Engine protection"],
      products: ["Engine Oils", "Transmission Fluids", "Brake Fluids"],
      savings: "25% improvement in fuel economy"
    },
    {
      icon: Ship,
      title: "Marine",
      description: "Marine-grade lubricants designed for harsh saltwater environments and heavy-duty operations.",
      benefits: ["Corrosion resistance", "Water contamination protection", "Temperature stability"],
      products: ["Marine Engine Oils", "Hydraulic Fluids", "Gear Oils"],
      savings: "40% longer service intervals"
    },
    {
      icon: Building,
      title: "Construction",
      description: "Robust lubrication solutions for heavy construction equipment and machinery.",
      benefits: ["Extreme pressure protection", "Dust resistance", "All-weather performance"],
      products: ["Heavy-Duty Greases", "Hydraulic Fluids", "Engine Oils"],
      savings: "35% reduction in equipment wear"
    },
    {
      icon: Zap,
      title: "Power Generation",
      description: "Reliable lubricants for power plants, turbines, and electrical generation equipment.",
      benefits: ["High temperature stability", "Oxidation resistance", "Long service life"],
      products: ["Turbine Oils", "Generator Greases", "Cooling Fluids"],
      savings: "50% extended maintenance intervals"
    },
    {
      icon: Plane,
      title: "Aerospace",
      description: "Precision lubricants meeting stringent aerospace industry standards and requirements.",
      benefits: ["Extreme temperature range", "Vacuum stability", "Precision performance"],
      products: ["Aviation Greases", "Hydraulic Fluids", "Specialty Lubricants"],
      savings: "Enhanced safety and reliability"
    }
  ];

  const testimonials = [
    {
      company: "Global Manufacturing Corp",
      industry: "Manufacturing",
      testimonial: "Industrial Lubricants' metal treatment concentrate has reduced our machinery wear by 40% and extended maintenance intervals significantly. The cost savings have been remarkable.",
      savings: "$250,000 annually",
      contact: "Sarah Chen, Maintenance Director",
      rating: 5
    },
    {
      company: "Marine Solutions Ltd",
      industry: "Marine",
      testimonial: "Their marine-grade lubricants have proven exceptional in our harsh saltwater operations. Equipment reliability has improved dramatically since switching.",
      savings: "60% fewer breakdowns",
      contact: "Captain Mike Rodriguez",
      rating: 5
    },
    {
      company: "Power Systems Inc",
      industry: "Power Generation",
      testimonial: "The turbine oils from Industrial Lubricants have exceeded our expectations. We've seen improved efficiency and reduced maintenance costs across our facilities.",
      savings: "30% maintenance reduction",
      contact: "Dr. James Thompson, Chief Engineer",
      rating: 5
    }
  ];

  const caseStudies = [
    {
      title: "Manufacturing Excellence Case Study",
      industry: "Automotive Manufacturing",
      challenge: "High machinery wear rates causing frequent downtime and expensive part replacements.",
      solution: "Implemented comprehensive lubrication program with MTC-1000 metal treatment concentrate.",
      results: [
        "65% reduction in bearing failures",
        "40% decrease in maintenance costs", 
        "30% improvement in production uptime",
        "ROI achieved within 6 months"
      ],
      icon: TrendingUp
    },
    {
      title: "Marine Operations Optimization",
      industry: "Offshore Marine",
      challenge: "Saltwater corrosion and extreme operating conditions causing equipment failures.",
      solution: "Switched to marine-grade hydraulic fluids and corrosion-resistant greases.",
      results: [
        "50% reduction in corrosion-related failures",
        "Extended service intervals by 40%",
        "Improved operational reliability",
        "Significant cost savings on repairs"
      ],
      icon: Shield
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="section-container">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
              Industry Applications
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed">
              Discover how our high-performance lubricants deliver measurable results 
              across diverse industrial sectors, reducing costs and improving efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Industries Overview */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Industries We Serve
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tailored lubrication solutions for specific industry challenges and requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <Card key={index} className="industrial-card group hover:scale-105 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="mb-6 w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <industry.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-heading font-semibold text-foreground mb-4">
                    {industry.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {industry.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                      Key Benefits
                    </h4>
                    <div className="space-y-2">
                      {industry.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                      Recommended Products
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {industry.products.map((product, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center space-x-2 text-success">
                      <DollarSign className="h-4 w-4" />
                      <span className="text-sm font-medium">{industry.savings}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground">
              Real-world results from our industrial lubrication solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="industrial-card">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-hero rounded-lg">
                      <study.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-semibold text-foreground">
                        {study.title}
                      </h3>
                      <Badge variant="outline" className="mt-1">
                        {study.industry}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                        Challenge
                      </h4>
                      <p className="text-muted-foreground">{study.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">
                        Solution
                      </h4>
                      <p className="text-muted-foreground">{study.solution}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                        Results
                      </h4>
                      <div className="space-y-2">
                        {study.results.map((result, idx) => (
                          <div key={idx} className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-success rounded-full"></div>
                            <span className="text-muted-foreground">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Client Testimonials
            </h2>
            <p className="text-xl text-muted-foreground">
              Hear from industry leaders who trust our solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="industrial-card">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <div className="flex items-center space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Quote className="h-8 w-8 text-primary mb-4" />
                  </div>

                  <blockquote className="text-muted-foreground leading-relaxed mb-6">
                    "{testimonial.testimonial}"
                  </blockquote>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-success">
                      <TrendingUp className="h-4 w-4" />
                      <span className="text-sm font-medium">{testimonial.savings}</span>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <p className="font-semibold text-foreground">{testimonial.contact}</p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                        <Badge variant="secondary" className="text-xs">
                          {testimonial.industry}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Summary */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-6">
              Proven Results Across Industries
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Our lubrication solutions deliver consistent, measurable improvements 
              in equipment performance and operational efficiency.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, metric: "40%", label: "Average Cost Reduction" },
              { icon: Shield, metric: "65%", label: "Fewer Equipment Failures" },
              { icon: Clock, metric: "50%", label: "Extended Service Intervals" },
              { icon: DollarSign, metric: "6 Months", label: "Typical ROI Timeline" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mb-4 mx-auto w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-heading font-bold mb-2">
                  {stat.metric}
                </div>
                <div className="text-white/80 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container text-center">
          <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
            Ready to Optimize Your Operations?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Let our technical experts analyze your specific requirements and recommend 
            the optimal lubrication solutions for your industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-primary hover:bg-primary-hover text-primary-foreground font-semibold px-8 py-4"
            >
              Schedule Consultation
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="font-semibold px-8 py-4"
            >
              Download Case Studies
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Applications;