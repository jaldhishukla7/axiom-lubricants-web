import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Handshake, 
  Globe, 
  TrendingUp, 
  Award,
  Users,
  Truck,
  HeadphonesIcon,
  DollarSign,
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  FileText
} from "lucide-react";

const Distributors = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "High-Margin Products",
      description: "Premium industrial lubricants with competitive margins and strong market demand."
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "ISO certified products with proven performance and industry recognition."
    },
    {
      icon: HeadphonesIcon,
      title: "Technical Support", 
      description: "Comprehensive training and ongoing technical assistance for your sales team."
    },
    {
      icon: Truck,
      title: "Logistics Support",
      description: "Efficient supply chain management and flexible delivery options."
    },
    {
      icon: Users,
      title: "Marketing Partnership",
      description: "Co-marketing opportunities and promotional materials to drive sales."
    },
    {
      icon: Globe,
      title: "Territorial Protection",
      description: "Exclusive distribution rights in designated geographic areas."
    }
  ];

  const requirements = [
    "Established distribution network in industrial sectors",
    "Technical sales capability and customer support infrastructure", 
    "Minimum annual volume commitments",
    "Warehouse and logistics capabilities",
    "Financial stability and credit worthiness",
    "Commitment to brand representation and quality standards"
  ];

  const supportPrograms = [
    {
      title: "Sales Training Program",
      description: "Comprehensive product knowledge and technical training for your sales team.",
      duration: "2-week program",
      includes: ["Product specifications", "Application guidance", "Competitive analysis", "Sales tools"]
    },
    {
      title: "Marketing Support",
      description: "Professional marketing materials and promotional support.",
      resources: "Complete toolkit",
      includes: ["Brochures and catalogs", "Digital assets", "Trade show support", "Lead generation"]
    },
    {
      title: "Technical Assistance",
      description: "Ongoing technical support for complex customer applications.",
      availability: "24/7 support",
      includes: ["Application consulting", "Problem solving", "Custom formulations", "Field support"]
    }
  ];

  const territories = [
    { region: "North America", status: "Select Markets Available", priority: "high" },
    { region: "Europe", status: "Expanding Network", priority: "medium" },
    { region: "Asia Pacific", status: "Strategic Partners Needed", priority: "high" },
    { region: "Latin America", status: "Open Territory", priority: "high" },
    { region: "Middle East", status: "Partner Established", priority: "low" },
    { region: "Africa", status: "Opportunities Available", priority: "medium" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="section-container">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
              Distribution Partnership
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed mb-8">
              Join our global network of distributors and represent industry-leading 
              lubricant solutions in your market. Build a profitable partnership with 
              comprehensive support and exclusive territorial rights.
            </p>
            <Button 
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 text-lg shadow-strong"
            >
              Apply Now
            </Button>
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Partnership Benefits
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive support and attractive terms for qualified distributors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="industrial-card group">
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

      {/* Requirements */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-foreground mb-8">
                Distributor Requirements
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We partner with established distributors who share our commitment 
                to quality and customer service excellence.
              </p>
              
              <div className="space-y-4">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-success mt-1 flex-shrink-0" />
                    <span className="text-foreground font-medium">{requirement}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center space-x-3 mb-3">
                  <Handshake className="h-6 w-6 text-primary" />
                  <h3 className="text-lg font-heading font-semibold text-foreground">
                    Partnership Investment
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  Initial inventory investment required. Flexible terms available 
                  for qualified partners. ROI typically achieved within 12-18 months.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="industrial-card">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-hero rounded-lg">
                      <DollarSign className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground">
                      Financial Performance
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Average Margin</span>
                      <span className="font-semibold text-foreground">35-45%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Market Growth</span>
                      <span className="font-semibold text-success">8-12% annually</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Territory Protection</span>
                      <span className="font-semibold text-primary">Exclusive Rights</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="industrial-card">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-hero rounded-lg">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground">
                      Certification Benefits
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">ISO Certified Products</Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">Industry Recognition</Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">Quality Assurance</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Support Programs */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Distributor Support Programs
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive training and support to ensure your success
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {supportPrograms.map((program, index) => (
              <Card key={index} className="industrial-card">
                <CardContent className="p-8">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-foreground">
                        {program.duration || program.resources || program.availability}
                      </span>
                      <Badge variant="outline">Included</Badge>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                      Program Includes
                    </h4>
                    <div className="space-y-2">
                      {program.includes.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-sm text-muted-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Territory Availability */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Territory Availability
            </h2>
            <p className="text-xl text-muted-foreground">
              Opportunities available in key global markets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {territories.map((territory, index) => (
              <Card key={index} className="industrial-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-heading font-semibold text-foreground">
                      {territory.region}
                    </h3>
                    <Badge 
                      variant={territory.priority === 'high' ? 'default' : 
                              territory.priority === 'medium' ? 'secondary' : 'outline'}
                      className={territory.priority === 'high' ? 'bg-primary text-primary-foreground' : ''}
                    >
                      {territory.priority === 'high' ? 'High Priority' :
                       territory.priority === 'medium' ? 'Medium Priority' : 'Established'}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{territory.status}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
                Apply for Partnership
              </h2>
              <p className="text-xl text-muted-foreground">
                Start your journey as an Industrial Lubricants distributor
              </p>
            </div>

            <Card className="industrial-card">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Company Name *
                      </label>
                      <Input placeholder="Your company name" className="bg-background" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Industry Focus *
                      </label>
                      <Input placeholder="e.g., Manufacturing, Automotive" className="bg-background" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Contact Person *
                      </label>
                      <Input placeholder="Your full name" className="bg-background" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Position/Title *
                      </label>
                      <Input placeholder="Your position" className="bg-background" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input type="email" placeholder="your.email@company.com" className="bg-background" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Phone Number *
                      </label>
                      <Input placeholder="+1 (555) 123-4567" className="bg-background" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Target Territory *
                    </label>
                    <Input placeholder="Geographic area you wish to serve" className="bg-background" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Current Business Description *
                    </label>
                    <Textarea 
                      placeholder="Describe your current business, customer base, and distribution capabilities..."
                      className="bg-background min-h-24"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Experience with Industrial Lubricants
                    </label>
                    <Textarea 
                      placeholder="Tell us about your experience with lubricants and related products..."
                      className="bg-background min-h-24"
                    />
                  </div>

                  <div className="flex items-center space-x-3 pt-6 border-t border-border">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      Company profile and financial statements may be requested upon review
                    </span>
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold py-4"
                  >
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-6">
              Have Questions?
            </h2>
            <p className="text-xl text-white/90">
              Our partnership team is ready to discuss opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-heading font-semibold mb-2">Call Us</h3>
              <p className="text-white/80">+91 99781 12996</p>
              <p className="text-sm text-white/60">Mon-Fri 8AM-6PM EST</p>
            </div>

            <div className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-heading font-semibold mb-2">Email Us</h3>
              <p className="text-white/80">partnerships@industriallubricants.com</p>
              <p className="text-sm text-white/60">Response within 24 hours</p>
            </div>

            <div className="text-center">
              <div className="mb-4 mx-auto w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-heading font-semibold mb-2">Visit Us</h3>
              <p className="text-white/80">A-610 World Trade Tower</p>
              <p className="text-sm text-white/60">Schedule an appointment</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Distributors;