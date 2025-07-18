import React from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  GraduationCap, 
  Award, 
  Heart, 
  Clock, 
  MapPin, 
  Stethoscope,
  BookOpen,
  Users
} from 'lucide-react';
import vetProfile from '@/assets/vet-profile.jpg';

const MeetVet = () => {
  const qualifications = [
    "Bachelor of Veterinary Medicine (BVetMed) - Royal Veterinary College",
    "Member of the Royal College of Veterinary Surgeons (MRCVS)",
    "Postgraduate Certificate in Small Animal Internal Medicine",
    "Advanced Training in Emergency and Critical Care",
    "Certified in Animal Behavior and Welfare"
  ];

  const specialties = [
    "Emergency and Critical Care",
    "Internal Medicine",
    "Cardiology",
    "Behavioral Medicine",
    "Preventive Care",
    "Geriatric Pet Care"
  ];

  const achievements = [
    "15+ years of veterinary experience",
    "Over 10,000 successful treatments",
    "Featured speaker at UK Veterinary Conferences",
    "Published researcher in veterinary journals",
    "Volunteer with local animal rescue organizations"
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Meet Dr. Sarah Mitchell
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  Lead Veterinarian & Practice Owner
                </p>
                <p className="text-lg text-foreground leading-relaxed">
                  With over 15 years of dedicated service to the Birmingham pet community, 
                  Dr. Mitchell combines advanced veterinary expertise with genuine compassion 
                  for every animal that comes through our doors.
                </p>
              </div>
              <div className="animate-slide-in-right">
                <div className="relative">
                  <img 
                    src={vetProfile}
                    alt="Dr. Sarah Mitchell"
                    className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground rounded-full p-4">
                    <Stethoscope className="h-8 w-8" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            
            {/* About Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Heart className="h-6 w-6 text-primary" />
                    <span>About Dr. Mitchell</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-foreground">
                  <p>
                    Dr. Sarah Mitchell founded Veterinary Specialists of Birmingham with a simple 
                    mission: to provide the highest quality veterinary care while treating every 
                    pet as if they were her own. Her passion for animal welfare began in childhood 
                    and has only grown stronger throughout her distinguished career.
                  </p>
                  <p>
                    She specializes in emergency and critical care, having saved countless lives 
                    through her quick thinking and advanced medical skills. Dr. Mitchell believes 
                    in staying at the forefront of veterinary medicine, regularly attending 
                    conferences and continuing education programs.
                  </p>
                  <p>
                    Outside the clinic, she volunteers with local animal rescue organizations 
                    and enjoys hiking with her two rescue dogs, Max and Luna.
                  </p>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  <CardContent className="pt-6">
                    <div className="text-center space-y-2">
                      <Clock className="h-8 w-8 text-primary mx-auto" />
                      <h3 className="font-semibold">Experience</h3>
                      <p className="text-2xl font-bold text-primary">15+ Years</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                  <CardContent className="pt-6">
                    <div className="text-center space-y-2">
                      <Users className="h-8 w-8 text-primary mx-auto" />
                      <h3 className="font-semibold">Patients Treated</h3>
                      <p className="text-2xl font-bold text-primary">10,000+</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Qualifications */}
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <GraduationCap className="h-6 w-6 text-primary" />
                  <span>Education & Qualifications</span>
                </CardTitle>
                <CardDescription>
                  Comprehensive training and certifications in veterinary medicine
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {qualifications.map((qualification, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-foreground">{qualification}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Specialties */}
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="h-6 w-6 text-primary" />
                  <span>Areas of Expertise</span>
                </CardTitle>
                <CardDescription>
                  Specialized knowledge and advanced training
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {specialties.map((specialty, index) => (
                    <Badge key={index} variant="secondary" className="text-sm py-2 px-4">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-6 w-6 text-primary" />
                  <span>Professional Achievements</span>
                </CardTitle>
                <CardDescription>
                  Recognition and contributions to veterinary medicine
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Award className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Philosophy */}
            <div className="bg-primary/5 rounded-2xl p-8 text-center animate-fade-in">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                "Every pet deserves compassionate, expert care"
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Dr. Mitchell's philosophy centers on treating every pet with the same love and 
                attention she would give her own. She believes in clear communication with pet 
                owners and involving them in every decision about their pet's care.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MeetVet;