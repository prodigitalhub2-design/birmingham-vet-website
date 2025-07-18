import React from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Heart, 
  Clock, 
  MapPin, 
  Users, 
  Award, 
  Shield,
  Target,
  Star
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Compassionate Care",
      description: "We treat every pet with love and respect, understanding the special bond between pets and their families."
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Excellence",
      description: "We maintain the highest standards of veterinary care using the latest medical technology and techniques."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Trust & Integrity",
      description: "We build lasting relationships through honest communication and transparent, ethical practices."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Family-Centered",
      description: "We understand that pets are family members and include you in every decision about their care."
    }
  ];

  const stats = [
    { number: "15+", label: "Years Serving Birmingham", icon: <Clock className="h-6 w-6" /> },
    { number: "10,000+", label: "Happy Patients", icon: <Heart className="h-6 w-6" /> },
    { number: "24/7", label: "Emergency Care", icon: <Shield className="h-6 w-6" /> },
    { number: "100%", label: "Dedication", icon: <Star className="h-6 w-6" /> }
  ];

  const timeline = [
    {
      year: "1995",
      title: "Founded",
      description: "Dr. James Milton founded our clinic, originally known as Veterinary Surgery of Birmingham, driven by a mission to provide the best surgical care possible to pets in Birmingham."
    },
    {
      year: "2003",
      title: "Expansion",
      description: "Thanks to the success of our services and growing demand, we expanded and relocated to a larger facility."
    },
    {
      year: "2004",
      title: "Team Growth",
      description: "Dr. Antonio \"Tony\" Ballagas joined the team, bringing his expertise and dedication, helping to elevate the clinic's standard of care."
    },
    {
      year: "2019",
      title: "Multi-Specialty Referral Hospital",
      description: "We moved to our current location at 146 Resource Center Parkway and transitioned into a full multi-specialty referral hospital, rebranding as Veterinary Specialists of Birmingham under Dr. Ballagas' leadership."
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
                About Our Practice
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                For over 15 years, we've been Birmingham's trusted partner in pet care, 
                combining advanced veterinary medicine with genuine compassion.
              </p>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-foreground leading-relaxed mb-6">
                  At Veterinary Specialists of Birmingham, our mission is to provide exceptional 
                  veterinary care that enhances the health and well-being of pets while strengthening 
                  the human-animal bond that makes life so special.
                </p>
                <p className="text-lg text-foreground leading-relaxed">
                  We believe every pet deserves the highest quality medical care delivered with 
                  compassion, respect, and understanding. Our commitment extends beyond treatment 
                  to education, prevention, and supporting families through every stage of their 
                  pet's life.
                </p>
              </div>
              <div className="animate-slide-in-right">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <div className="text-primary mb-2">{stat.icon}</div>
                        <div className="text-3xl font-bold text-primary">{stat.number}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-muted/30 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card 
                  key={index} 
                  className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="mx-auto mb-2">{value.icon}</div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* History Timeline */}
        <div className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-muted-foreground">
                Milestones in our commitment to exceptional pet care
              </p>
            </div>
            <div className="space-y-8">
              {timeline.map((event, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-6 animate-fade-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                    {event.year}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Location & Commitment */}
        <div className="bg-primary/5 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Proud to Serve Birmingham
                </h2>
                <p className="text-lg text-foreground leading-relaxed mb-6">
                  Located in the heart of Birmingham, we're deeply rooted in this vibrant community. 
                  Our convenient location on Bishop Street makes it easy for families throughout 
                  Birmingham and surrounding areas to access quality veterinary care.
                </p>
                <p className="text-lg text-foreground leading-relaxed mb-6">
                  We're not just a veterinary clinic – we're your neighbors, fellow pet lovers, 
                  and partners in keeping Birmingham's pets healthy and happy.
                </p>
                <div className="flex items-center space-x-3 text-primary">
                  <MapPin className="h-6 w-6" />
                  <span className="text-lg font-semibold">
                    32 Bishop Street, Birmingham B15 1EP
                  </span>
                </div>
              </div>
              <Card className="animate-slide-in-right">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="h-6 w-6 text-primary" />
                    <span>Our Commitment</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <span>24/7 emergency care with ICU staff always on-site</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <span>Continuing education to stay current with veterinary advances</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <span>Comprehensive care from puppyhood to senior years</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <span>Support for local animal rescue organizations</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <span>Transparent communication about your pet's health</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;