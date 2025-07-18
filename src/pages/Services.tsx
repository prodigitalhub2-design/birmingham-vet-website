import React from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Stethoscope, 
  Heart, 
  Shield, 
  Scissors, 
  Zap, 
  Eye, 
  Pill, 
  Activity,
  Siren,
  UserCheck,
  Brain,
  Camera
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Stethoscope className="h-8 w-8 text-primary" />,
      title: "General Health Check",
      description: "Comprehensive wellness examinations to keep your pet healthy and prevent illness.",
      features: ["Physical examination", "Preventive care", "Health assessments", "Wellness planning"]
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Vaccinations",
      description: "Complete vaccination programs to protect your pet from serious diseases.",
      features: ["Core vaccines", "Lifestyle vaccines", "Vaccination scheduling", "Health monitoring"]
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Dental Care",
      description: "Professional dental cleanings and oral health maintenance for your pet.",
      features: ["Dental cleanings", "Oral examinations", "Tooth extractions", "Dental X-rays"]
    },
    {
      icon: <Activity className="h-8 w-8 text-primary" />,
      title: "Surgery",
      description: "Advanced surgical procedures in our state-of-the-art operating theatre.",
      features: ["Soft tissue surgery", "Orthopedic surgery", "Emergency surgery", "Post-op care"]
    },
    {
      icon: <Siren className="h-8 w-8 text-emergency" />,
      title: "Emergency Care",
      description: "24/7 emergency services for urgent pet health situations.",
      features: ["24/7 availability", "Critical care", "Emergency surgery", "ICU monitoring"]
    },
    {
      icon: <UserCheck className="h-8 w-8 text-primary" />,
      title: "Specialist Consultation",
      description: "Access to veterinary specialists for complex medical conditions.",
      features: ["Cardiology", "Dermatology", "Oncology", "Internal medicine"]
    },
    {
      icon: <Camera className="h-8 w-8 text-primary" />,
      title: "X-Ray & Diagnostics",
      description: "Advanced diagnostic imaging and laboratory services.",
      features: ["Digital X-rays", "Ultrasound", "Blood tests", "Urinalysis"]
    },
    {
      icon: <Scissors className="h-8 w-8 text-primary" />,
      title: "Grooming",
      description: "Professional grooming services to keep your pet looking and feeling great.",
      features: ["Full grooming", "Nail trimming", "Ear cleaning", "Coat care"]
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Microchipping",
      description: "Permanent identification for your pet's safety and security.",
      features: ["Microchip implantation", "Registration", "Database updates", "Lost pet assistance"]
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "Behavioral Consultation",
      description: "Expert guidance for pet behavioral issues and training.",
      features: ["Behavior assessment", "Training plans", "Anxiety treatment", "Socialization"]
    },
    {
      icon: <Pill className="h-8 w-8 text-primary" />,
      title: "Pharmacy Services",
      description: "Complete pharmacy with prescription medications and health supplements.",
      features: ["Prescription medications", "Health supplements", "Flea & tick prevention", "Nutrition advice"]
    },
    {
      icon: <Eye className="h-8 w-8 text-primary" />,
      title: "Ophthalmology",
      description: "Specialized eye care for various ocular conditions.",
      features: ["Eye examinations", "Cataract surgery", "Glaucoma treatment", "Corneal repair"]
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Our Services
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive veterinary care for your beloved pets. From routine check-ups 
                to specialized treatments, we're here for every stage of your pet's life.
              </p>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card 
                  key={index} 
                  className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-2">
                      {service.icon}
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-primary/5 py-16">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Need a Service Not Listed?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We offer many additional services and can refer you to trusted specialists. 
              Contact us to discuss your pet's specific needs.
            </p>
            <div className="text-center">
              <span className="inline-block bg-card border rounded-lg px-6 py-3 shadow-sm">
                <span className="text-foreground font-semibold">Call us: </span>
                <span className="text-primary font-bold">+44 121 345 6789</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Services;