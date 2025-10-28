import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Headphones,
  FileText,
  Send,
  User,
  Building
} from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Phone Support",
      primary: "+91 99781 12996",
      secondary: "Toll-free: 1-800-LUBRICANT",
      hours: "Monday-Friday 8:00 AM - 6:00 PM EST",
      description: "Direct access to our technical support team"
    },
    {
      icon: Mail,
      title: "Email Support",
      primary: "info@industriallubricants.com",
      secondary: "technical@industriallubricants.com",
      hours: "Response within 24 hours",
      description: "Detailed technical inquiries and documentation"
    },
    {
      icon: MapPin,
      title: "Visit Our Facility",
      primary: "A-610 World Trade Tower",
      secondary: "Behind Skoda Showroom, Village Makarba, Ahmedabad - 380051",
      hours: "Monday-Friday 9:00 AM - 5:00 PM EST",
      description: "Tours available by appointment"
    },
    {
      icon: Headphones,
      title: "Emergency Support",
      primary: "+1 (234) 567-8911",
      secondary: "24/7 Critical Support Line",
      hours: "Available 24/7",
      description: "For urgent technical assistance"
    }
  ];

  const departments = [
    {
      name: "Sales & Product Information",
      email: "sales@industriallubricants.com",
      phone: "+91 99781 12996 ext. 101"
    },
    {
      name: "Technical Support",
      email: "technical@industriallubricants.com",
      phone: "+91 99781 12996 ext. 102"
    },
    {
      name: "Distributor Partnerships",
      email: "partnerships@industriallubricants.com",
      phone: "+91 99781 12996 ext. 103"
    },
    {
      name: "Customer Service",
      email: "support@industriallubricants.com",
      phone: "+91 99781 12996 ext. 104"
    }
  ];

  const offices = [
    {
      name: "Headquarters & Manufacturing",
      address: "A-610 World Trade Tower, Behind Skoda Showroom, Village Makarba",
      city: "Ahmedabad - 380051",
      phone: "+91 99781 12996",
      email: "headquarters@industriallubricants.com"
    },
    {
      name: "West Coast Distribution Center",
      address: "456 Pacific Industrial Way",
      city: "Los Angeles, CA 90028",
      phone: "+1 (213) 555-0123",
      email: "westcoast@industriallubricants.com"
    },
    {
      name: "International Office",
      address: "789 Global Trade Center",
      city: "Houston, TX 77002",
      phone: "+1 (713) 555-0456",
      email: "international@industriallubricants.com"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="section-container">
          <div className="max-w-4xl">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed">
              Get expert guidance on industrial lubrication solutions. Our technical
              team is ready to help optimize your equipment performance and operational efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              How Can We Help You?
            </h2>
            <p className="text-xl text-muted-foreground">
              Multiple ways to connect with our team of experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <Card key={index} className="industrial-card group">
                <CardContent className="p-8 text-center">
                  <div className="mb-6 mx-auto w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <method.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                    {method.title}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <p className="font-medium text-foreground">{method.primary}</p>
                    <p className="text-sm text-muted-foreground">{method.secondary}</p>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-center space-x-2 text-primary mb-2">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-medium">{method.hours}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{method.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-heading font-bold text-foreground mb-8">
                Get Technical Consultation
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Fill out the form below and our technical experts will contact you
                within 24 hours to discuss your specific lubrication requirements.
              </p>

              <Card className="industrial-card">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          First Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input placeholder="Your first name" className="pl-10 bg-background" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Last Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input placeholder="Your last name" className="pl-10 bg-background" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Company Name *
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input placeholder="Your company name" className="pl-10 bg-background" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input type="email" placeholder="your.email@company.com" className="pl-10 bg-background" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input placeholder="+1 (555) 123-4567" className="pl-10 bg-background" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Industry/Application
                      </label>
                      <Input placeholder="e.g., Manufacturing, Automotive, Marine" className="bg-background" />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Inquiry Type
                      </label>
                      <select className="w-full p-3 border border-border rounded-md bg-background text-foreground">
                        <option>Product Information</option>
                        <option>Technical Support</option>
                        <option>Custom Formulation</option>
                        <option>Distributor Partnership</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Message *
                      </label>
                      <Textarea
                        placeholder="Please describe your specific requirements, current challenges, or questions about our products..."
                        className="bg-background min-h-32"
                      />
                    </div>

                    <div className="flex items-center space-x-3 pt-6 border-t border-border">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        All inquiries are treated confidentially and responded to within 24 hours
                      </span>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold py-4"
                    >
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Additional Information */}
            <div className="space-y-8">
              {/* Department Contacts */}
              <Card className="industrial-card">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-heading font-semibold text-foreground mb-6">
                    Department Contacts
                  </h3>
                  <div className="space-y-6">
                    {departments.map((dept, index) => (
                      <div key={index} className="border-b border-border last:border-b-0 pb-4 last:pb-0">
                        <h4 className="font-semibold text-foreground mb-2">{dept.name}</h4>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4" />
                            <a href={`mailto:${dept.email}`} className="hover:text-primary transition-colors">
                              {dept.email}
                            </a>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4" />
                            <a href={`tel:${dept.phone}`} className="hover:text-primary transition-colors">
                              {dept.phone}
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Business Hours */}
              <Card className="industrial-card">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <Clock className="h-6 w-6 text-primary" />
                    <h3 className="text-2xl font-heading font-semibold text-foreground">
                      Business Hours
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-foreground font-medium">Monday - Friday</span>
                      <span className="text-muted-foreground">8:00 AM - 6:00 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground font-medium">Saturday</span>
                      <span className="text-muted-foreground">9:00 AM - 2:00 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground font-medium">Sunday</span>
                      <span className="text-muted-foreground">Emergency Support Only</span>
                    </div>
                    <div className="pt-3 mt-3 border-t border-border">
                      <p className="text-sm text-primary font-medium">
                        🟢 Emergency technical support available 24/7
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Response Times */}
              <Card className="industrial-card">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-heading font-semibold text-foreground mb-6">
                    Response Times
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-foreground">General Inquiries</span>
                      <span className="text-primary font-medium">24 hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-foreground">Technical Support</span>
                      <span className="text-primary font-medium">4-8 hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-foreground">Emergency Issues</span>
                      <span className="text-primary font-medium">&lt; 1 hour</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-foreground">Quote Requests</span>
                      <span className="text-primary font-medium">48 hours</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Our Locations
            </h2>
            <p className="text-xl text-muted-foreground">
              Multiple facilities to serve you better
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <Card key={index} className="industrial-card">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <MapPin className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-heading font-semibold text-foreground">
                        {office.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 text-muted-foreground">
                    <p className="font-medium text-foreground">{office.address}</p>
                    <p>{office.city}</p>

                    <div className="pt-4 border-t border-border space-y-2">
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4" />
                        <a href={`tel:${office.phone}`} className="hover:text-primary transition-colors">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4" />
                        <a href={`mailto:${office.email}`} className="hover:text-primary transition-colors">
                          {office.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      {/* <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Find Us
            </h2>
            <p className="text-xl text-muted-foreground">
              Visit our headquarters and manufacturing facility
            </p>
          </div>

          <Card className="industrial-card">
            <CardContent className="p-0">
              <div className="h-96 bg-gradient-metallic rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-heading font-semibold text-foreground mb-2">
                    Interactive Map
                  </h3>
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.936793956066!2d72.49446167600728!3d22.989351617565692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9ac1e08efc69%3A0xfab7c177ee1d4fcb!2sWorld%20Trade%20Tower%2C%20Makarba%2C%20Ahmedabad%2C%20Gujarat%20382210!5e0!3m2!1sen!2sin!4v1761655860271!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                  <p className="text-muted-foreground">
                    A-610 World Trade Tower, Behind Skoda Showroom
                    Village Makarba
                  </p>
                  <Button className="mt-4 bg-primary hover:bg-primary-hover text-primary-foreground">
                    Get Directions
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section> */}

      <section className="py-20 bg-gradient-subtle">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-6">
              Find Us
            </h2>
            <p className="text-xl text-muted-foreground">
              Visit our headquarters and manufacturing facility
            </p>
          </div>

          <Card className="industrial-card overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gradient-metallic rounded-lg overflow-hidden">
                
                {/* Map section */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.936793956066!2d72.49446167600728!3d22.989351617565692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9ac1e08efc69%3A0xfab7c177ee1d4fcb!2sWorld%20Trade%20Tower%2C%20Makarba%2C%20Ahmedabad%2C%20Gujarat%20382210!5e0!3m2!1sen!2sin!4v1761655860271!5m2!1sen!2sin"
                  className="w-full h-[450px] border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>

                <div className="text-center py-6 px-4">
                  <p className="font-semibold text-white mb-4">
                    A-610 World Trade Tower, Behind Skoda Showroom, Village Makarba
                  </p>
                  <Button
                    asChild
                    className="bg-primary hover:bg-primary-hover text-primary-foreground"
                  >
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=World+Trade+Tower,+Makarba,+Ahmedabad,+Gujarat+382210"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>


    </div>
  );
};

export default Contact;