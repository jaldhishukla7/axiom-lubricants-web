import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Award, 
  Factory, 
  Users, 
  Globe,
  Shield,
  Zap,
  Target,
  CheckCircle
} from "lucide-react";
import aboutImage from "@/assets/about-facility.jpg";

const About = () => {
  const milestones = [
    { year: "1999", event: "Company founded with focus on industrial lubricants" },
    { year: "2005", event: "ISO 9001 certification achieved" },
    { year: "2010", event: "Expanded to international markets" },
    { year: "2015", event: "Launched proprietary metal treatment technology" },
    { year: "2020", event: "Reached 50+ satisfied industrial clients" },
    { year: "2024", event: "Leading provider in high-performance lubricants" }
  ];

  const certifications = [
    "ISO 9001:2015 Quality Management",
    "ISO 14001:2015 Environmental Management", 
    "API American Petroleum Institute",
    "SAE Society of Automotive Engineers",
    "ASTM International Standards",
    "DIN German Industrial Standards"
  ];

  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "Continuously developing cutting-edge lubrication technologies to meet evolving industrial needs."
    },
    {
      icon: Shield,
      title: "Quality",
      description: "Maintaining the highest standards in product development, manufacturing, and customer service."
    },
    {
      icon: Users,
      title: "Partnership",
      description: "Building long-term relationships with clients through reliable support and technical expertise."
    },
    {
      icon: Zap,
      title: "Performance", 
      description: "Delivering measurable improvements in equipment efficiency and operational cost reduction."
    }
  ];

  const team = [
    {
      name: "Dr. Michael Chen",
      role: "Chief Technology Officer",
      expertise: "Lubrication Chemistry, 20+ years"
    },
    {
      name: "Sarah Rodriguez",
      role: "VP of Operations",
      expertise: "Manufacturing Excellence, 15+ years"
    },
    {
      name: "James Thompson",
      role: "Technical Director",
      expertise: "Industrial Applications, 18+ years"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white py-20 lg:py-32">
        <div className="section-container">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
              About Industrial Lubricants
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed">
              Twenty-five years of excellence in developing and manufacturing 
              high-performance industrial lubricants and additives that enhance 
              equipment longevity and operational efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-foreground mb-8">
                Our Mission & Vision
              </h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-foreground mb-4 flex items-center">
                    <Target className="h-6 w-6 text-primary mr-3" />
                    Mission
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    To provide innovative, high-performance lubrication solutions that 
                    maximize equipment efficiency, reduce operational costs, and support 
                    industrial excellence across global markets.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-2xl font-heading font-semibold text-foreground mb-4 flex items-center">
                    <Globe className="h-6 w-6 text-primary mr-3" />
                    Vision
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    To be the global leader in industrial lubrication technology, 
                    recognized for our commitment to innovation, quality, and 
                    sustainable manufacturing practices.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={aboutImage} 
                alt="Modern industrial facility showing manufacturing excellence"
                className="w-full rounded-2xl shadow-strong"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide our approach to innovation, manufacturing, 
              and customer service excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="industrial-card group">
                <CardContent className="p-8 text-center">
                  <div className="mb-6 mx-auto w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Innovation */}
      <section className="py-20">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-foreground mb-8">
                Proprietary Lubrication Technology
              </h2>
              
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our advanced formulation technology combines synthetic base oils with 
                  proprietary additive packages to deliver superior performance in extreme 
                  operating conditions.
                </p>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-heading font-semibold text-foreground">
                    Key Technological Advantages:
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Advanced anti-wear protection formulations",
                      "Extended drain intervals reducing maintenance costs",
                      "Superior thermal stability for high-temperature applications",
                      "Enhanced oxidation resistance for equipment longevity",
                      "Customizable viscosity grades for specific applications"
                    ].map((advantage, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-success mt-1 flex-shrink-0" />
                        <span className="text-muted-foreground">{advantage}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <Card className="industrial-card">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-hero rounded-lg">
                      <Factory className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground">
                      Manufacturing Excellence
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    State-of-the-art manufacturing facilities with automated quality 
                    control systems ensuring consistent product performance and reliability.
                  </p>
                </CardContent>
              </Card>

              <Card className="industrial-card">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-gradient-hero rounded-lg">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground">
                      Research & Development
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Dedicated R&D team continuously developing next-generation lubrication 
                    solutions to meet evolving industrial requirements.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-muted-foreground">
              Key milestones in our commitment to industrial lubrication excellence
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center text-white font-bold text-lg shadow-medium group-hover:scale-110 transition-transform duration-300">
                      {milestone.year.slice(-2)}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <Card className="industrial-card">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl font-heading font-semibold text-primary">
                            {milestone.year}
                          </h3>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {milestone.event}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Certifications & Standards
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our commitment to quality is validated by internationally recognized 
              certifications and industry standards compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="industrial-card group">
                <CardContent className="p-6 text-center">
                  <div className="mb-4 mx-auto w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="text-sm font-medium">
                    {cert}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground">
              Experienced professionals driving innovation and excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="industrial-card group">
                <CardContent className="p-8 text-center">
                  <div className="mb-6 mx-auto w-20 h-20 bg-gradient-metallic rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {member.expertise}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;