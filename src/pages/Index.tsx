import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Stethoscope, 
  Clock, 
  Shield, 
  Heart, 
  Star,
  ArrowRight,
  Phone,
  MapPin,
  Award,
  Users,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import heroImage from '@/assets/hero-vet-dog.jpg';

const Index = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const services = [
    {
      icon: <Stethoscope className="h-8 w-8 text-primary" />,
      title: "General Health Check",
      description: "Comprehensive wellness examinations to keep your pet healthy and prevent illness."
    },
    {
      icon: <Shield className="h-8 w-8 text-emergency" />,
      title: "Emergency Care", 
      description: "24/7 emergency services for urgent pet health situations with ICU monitoring."
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Dental Care",
      description: "Professional dental cleanings and oral health maintenance for your pet."
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Specialist Consultation",
      description: "Access to veterinary specialists for complex medical conditions."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      petName: "Max",
      rating: 5,
      quote: "Dr. Mitchell and her team saved Max's life during an emergency. Their quick response and expertise was incredible!",
      location: "Birmingham"
    },
    {
      name: "Michael Thompson", 
      petName: "Luna",
      rating: 5,
      quote: "The dental surgery for Luna was handled with such care and professionalism. Truly special clinic.",
      location: "Solihull"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <Badge variant="secondary" className="mb-4">
                  <Shield className="h-4 w-4 mr-1" />
                  Birmingham's Premier Veterinary Clinic
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
                  Expert Care for Your
                  <span className="text-primary block">Beloved Pets</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Professional 24/7 veterinary care in Birmingham. From routine check-ups to 
                  emergency treatments, we provide compassionate care when your pet needs it most.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="text-lg px-8 py-6" asChild>
                    <Link to="/contact">
                      <Phone className="h-5 w-5 mr-2" />
                      Book Appointment
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-8 py-6" asChild>
                    <Link to="/services">
                      <ArrowRight className="h-5 w-5 mr-2" />
                      Our Services
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative animate-slide-in-right">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src={heroImage}
                    alt="Professional veterinarian caring for a happy dog"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Services */}
        <div className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Comprehensive Pet Care Services
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From preventive care to complex treatments, we provide complete veterinary 
                services for pets at every stage of life.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <Card 
                  key={index} 
                  className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="mx-auto mb-4">{service.icon}</div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-gradient-to-r from-primary/10 to-emergency/10 py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              24/7 Emergency Care Available
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Call us immediately for urgent pet emergencies
            </p>
            <Button 
              variant="destructive" 
              size="lg" 
              className="animate-gentle-pulse text-lg px-8 py-6"
              onClick={() => window.open('tel:+447911123456')}
            >
              <Phone className="h-5 w-5 mr-2" />
              Emergency: +44 7911 123456
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
