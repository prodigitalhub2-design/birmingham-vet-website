import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Star, 
  Heart, 
  Quote,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar
} from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      petName: "Max",
      petType: "Golden Retriever",
      rating: 5,
      date: "2024-01-10",
      location: "Birmingham",
      quote: "Dr. Mitchell and her team saved Max's life when he had a severe allergic reaction. Their quick response and expertise during the emergency was incredible. The 24/7 availability gave us peace of mind, and the follow-up care was exceptional. We can't thank them enough!",
      service: "Emergency Care"
    },
    {
      id: 2,
      name: "Michael Thompson",
      petName: "Luna",
      petType: "British Shorthair Cat",
      rating: 5,
      date: "2024-01-08",
      location: "Solihull",
      quote: "The dental surgery for Luna was handled with such care and professionalism. The team explained everything clearly, and Luna recovered beautifully. The modern facilities and compassionate staff make this clinic truly special.",
      service: "Dental Surgery"
    },
    {
      id: 3,
      name: "Emma Wilson",
      petName: "Buddy",
      petType: "Labrador Mix",
      rating: 5,
      date: "2024-01-05",
      location: "Birmingham",
      quote: "Buddy has been a patient here for 8 years, from puppy to senior dog. The consistency of care and the genuine love the staff shows for each animal is remarkable. They remember every pet's name and history. Truly exceptional!",
      service: "General Care"
    },
    {
      id: 4,
      name: "James Roberts",
      petName: "Whiskers",
      petType: "Persian Cat",
      rating: 5,
      date: "2024-01-03",
      location: "Edgbaston",
      quote: "When Whiskers needed specialist surgery, the team arranged everything seamlessly. The communication was excellent, and the post-operative care instructions were detailed and easy to follow. Outstanding service from start to finish.",
      service: "Specialist Surgery"
    },
    {
      id: 5,
      name: "Rachel Green",
      petName: "Charlie",
      petType: "Cocker Spaniel",
      rating: 5,
      date: "2023-12-28",
      location: "Kings Heath",
      quote: "Charlie had severe behavioral issues that were affecting our whole family. The behavioral consultation and ongoing support have transformed our lives. Dr. Mitchell's expertise in animal behavior is truly impressive.",
      service: "Behavioral Consultation"
    },
    {
      id: 6,
      name: "David Mitchell",
      petName: "Bella",
      petType: "German Shepherd",
      rating: 5,
      date: "2023-12-25",
      location: "Moseley",
      quote: "The orthopedic surgery for Bella's hip dysplasia was performed with incredible skill. The entire team went above and beyond to ensure her comfort. Six months later, she's running and playing like a puppy again!",
      service: "Orthopedic Surgery"
    },
    {
      id: 7,
      name: "Lisa Anderson",
      petName: "Mittens",
      petType: "Tabby Cat",
      rating: 5,
      date: "2023-12-20",
      location: "Harborne",
      quote: "As a senior cat, Mittens requires specialized care. The geriatric care program has helped maintain her quality of life wonderfully. The staff treats her with such gentleness and respect. We feel so grateful.",
      service: "Senior Care"
    },
    {
      id: 8,
      name: "Tom Williams",
      petName: "Rex",
      petType: "German Shepherd",
      rating: 5,
      date: "2023-12-15",
      location: "Selly Oak",
      quote: "The diagnostic imaging helped identify Rex's condition quickly and accurately. The state-of-the-art equipment and expert interpretation led to a treatment plan that has Rex back to his energetic self.",
      service: "Diagnostic Imaging"
    }
  ];

  const stats = [
    { number: "500+", label: "Five-Star Reviews" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "15+", label: "Years of Trust" },
    { number: "10,000+", label: "Happy Pets" }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentReview = testimonials[currentTestimonial];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                What Our Clients Say
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Read real experiences from pet owners who trust us with their beloved companions. 
                Their stories reflect our commitment to exceptional veterinary care.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Testimonial Carousel */}
        <div className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Featured Stories
              </h2>
              <p className="text-lg text-muted-foreground">
                Heartwarming experiences from our pet families
              </p>
            </div>

            <Card className="relative overflow-hidden animate-fade-in">
              <CardContent className="p-8 md:p-12">
                <div className="absolute top-4 left-4">
                  <Quote className="h-8 w-8 text-primary/20" />
                </div>
                
                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    {[...Array(currentReview.rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  
                  <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-6 italic">
                    "{currentReview.quote}"
                  </blockquote>
                  
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground">
                      {currentReview.name}
                    </h3>
                    <p className="text-muted-foreground">
                      Owner of {currentReview.petName}, {currentReview.petType}
                    </p>
                    <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{currentReview.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(currentReview.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="mt-2">
                      {currentReview.service}
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevTestimonial}
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex space-x-2 items-center">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentTestimonial ? 'bg-primary' : 'bg-muted-foreground/30'
                        }`}
                        onClick={() => setCurrentTestimonial(index)}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* All Testimonials Grid */}
        <div className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                More Happy Clients
              </h2>
              <p className="text-lg text-muted-foreground">
                Every review tells a story of compassionate care
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card 
                  key={testimonial.id} 
                  className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {testimonial.service}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">
                      {testimonial.name}
                    </CardTitle>
                    <CardDescription>
                      Owner of {testimonial.petName} ({testimonial.petType})
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <blockquote className="text-sm text-muted-foreground leading-relaxed mb-4 italic">
                      "{testimonial.quote.length > 150 
                        ? testimonial.quote.substring(0, 150) + '...' 
                        : testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{testimonial.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(testimonial.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="py-16">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <div className="bg-primary/5 rounded-2xl p-8">
              <Heart className="h-16 w-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Join Our Family of Happy Pet Owners
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Experience the same exceptional care that our clients rave about. 
                Your pet deserves the best, and we're here to provide it.
              </p>
              <div className="space-y-4">
                <p className="text-foreground font-semibold">
                  Ready to give your pet the care they deserve?
                </p>
                <div className="text-center">
                  <span className="inline-block bg-card border rounded-lg px-6 py-3 shadow-sm">
                    <span className="text-foreground font-semibold">Call us today: </span>
                    <span className="text-primary font-bold">+44 121 345 6789</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Testimonials;