import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Car, 
  MessageSquare,
  Send,
  AlertTriangle
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: 'Please fill in all required fields',
        description: 'Name, email, and message are required.',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: 'Message Sent!',
      description: 'Thank you for contacting us. We\'ll get back to you within 24 hours.',
    });

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Contact Us
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We're here to help you and your pet. Get in touch with us for appointments, 
                questions, or emergency care.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Emergency Alert */}
            <div className="bg-emergency/10 border border-emergency/20 rounded-lg p-6 mb-12 animate-fade-in">
              <div className="flex items-center space-x-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-emergency" />
                <h2 className="text-xl font-bold text-emergency">Emergency?</h2>
              </div>
              <p className="text-foreground mb-4">
                If your pet is experiencing a medical emergency, please call our emergency line immediately:
              </p>
              <Button 
                variant="destructive" 
                size="lg"
                className="animate-gentle-pulse"
                onClick={() => window.open('tel:+447911123456')}
              >
                <Phone className="h-5 w-5 mr-2" />
                +44 7911 123456
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Contact Information */}
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-8">
                    Get In Touch
                  </h2>
                  
                  <div className="space-y-6">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <Phone className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                            <p className="text-muted-foreground">General inquiries & appointments</p>
                            <p className="text-primary font-semibold">+44 121 345 6789</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-emergency/10 p-3 rounded-lg">
                            <Phone className="h-6 w-6 text-emergency" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">Emergency Line</h3>
                            <p className="text-muted-foreground">24/7 emergency care</p>
                            <p className="text-emergency font-semibold">+44 7911 123456</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <Mail className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">Email</h3>
                            <p className="text-muted-foreground">Send us a message anytime</p>
                            <p className="text-primary font-semibold">info@vsbham.com</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <MapPin className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">Address</h3>
                            <p className="text-muted-foreground">Visit us in Birmingham</p>
                            <p className="text-foreground">
                              146 Resource Center Parkway<br />
                              Birmingham, AL 35242<br />
                              United States
                            </p>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="mt-2"
                              onClick={() => window.open('https://maps.google.com/?q=146+Resource+Center+Parkway+Birmingham+AL+35242', '_blank')}
                            >
                              <Car className="h-4 w-4 mr-2" />
                              Get Directions
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-primary/10 p-3 rounded-lg">
                            <Clock className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">Opening Hours</h3>
                            <p className="text-muted-foreground mb-2">We're open 24/7 for you</p>
                            <div className="space-y-1">
                              <p className="text-foreground font-semibold">Monday - Sunday: 24 hours</p>
                              <p className="text-sm text-muted-foreground">
                                Referrals available by appointment
                              </p>
                              <p className="text-sm text-muted-foreground">
                                ICU staff on-site 24/7 for hospitalized pets
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="animate-slide-in-right">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageSquare className="h-6 w-6 text-primary" />
                      <span>Send us a Message</span>
                    </CardTitle>
                    <CardDescription>
                      Have a question or want to schedule an appointment? Fill out the form below 
                      and we'll get back to you within 24 hours.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            placeholder="Your full name"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            placeholder="+44 XXX XXX XXXX"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="your.email@example.com"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="subject">Subject</Label>
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => handleChange('subject', e.target.value)}
                          placeholder="What's this about?"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                          placeholder="Tell us how we can help you and your pet..."
                          rows={6}
                          required
                        />
                      </div>

                      <Button type="submit" className="w-full">
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section Placeholder */}
        <div className="bg-muted/30 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Find Us
              </h2>
              <p className="text-lg text-muted-foreground">
                Conveniently located in the heart of Birmingham
              </p>
            </div>
            <div className="bg-card rounded-lg p-8 text-center border border-border">
              <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Interactive Map
              </h3>
              <p className="text-muted-foreground mb-4">
                146 Resource Center Parkway, Birmingham, AL 35242, United States
              </p>
              <Button 
                onClick={() => window.open('https://maps.google.com/?q=146+Resource+Center+Parkway+Birmingham+AL+35242', '_blank')}
              >
                <Car className="h-4 w-4 mr-2" />
                View on Google Maps
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;