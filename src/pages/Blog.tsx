import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Calendar, 
  User, 
  ArrowRight,
  Heart,
  Stethoscope,
  Apple,
  Shield,
  Thermometer,
  Scissors
} from 'lucide-react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const blogPosts = [
    {
      id: 1,
      title: "Essential Pet First Aid: What Every Owner Should Know",
      excerpt: "Learn basic first aid techniques that could save your pet's life in an emergency situation. From CPR to wound care, be prepared for the unexpected.",
      category: "Health & Safety",
      author: "Dr. Sarah Mitchell",
      date: "2024-01-15",
      readTime: "5 min read",
      image: "🏥",
      tags: ["emergency", "first aid", "safety"]
    },
    {
      id: 2,
      title: "Winter Pet Care: Keeping Your Furry Friends Safe",
      excerpt: "As temperatures drop, learn how to protect your pets from cold weather hazards and keep them comfortable throughout the winter months.",
      category: "Seasonal Care",
      author: "Dr. Sarah Mitchell",
      date: "2024-01-12",
      readTime: "4 min read",
      image: "❄️",
      tags: ["winter", "safety", "care"]
    },
    {
      id: 3,
      title: "The Complete Guide to Pet Nutrition",
      excerpt: "Understanding your pet's nutritional needs is crucial for their health. Discover what makes a balanced diet for dogs and cats of all ages.",
      category: "Nutrition",
      author: "Dr. Sarah Mitchell",
      date: "2024-01-10",
      readTime: "7 min read",
      image: "🥗",
      tags: ["nutrition", "diet", "health"]
    },
    {
      id: 4,
      title: "Signs Your Pet Needs Immediate Veterinary Attention",
      excerpt: "Recognize the warning signs that indicate your pet needs emergency care. Early intervention can make all the difference.",
      category: "Emergency Care",
      author: "Dr. Sarah Mitchell",
      date: "2024-01-08",
      readTime: "6 min read",
      image: "🚨",
      tags: ["emergency", "symptoms", "health"]
    },
    {
      id: 5,
      title: "Dental Health: Why Your Pet's Teeth Matter",
      excerpt: "Dental disease is one of the most common health issues in pets. Learn how to maintain your pet's oral health and prevent dental problems.",
      category: "Dental Care",
      author: "Dr. Sarah Mitchell",
      date: "2024-01-05",
      readTime: "5 min read",
      image: "🦷",
      tags: ["dental", "oral health", "prevention"]
    },
    {
      id: 6,
      title: "Vaccination Schedule: Protecting Your Pet's Health",
      excerpt: "Stay up-to-date with your pet's vaccination schedule. Understanding which vaccines your pet needs and when.",
      category: "Preventive Care",
      author: "Dr. Sarah Mitchell",
      date: "2024-01-03",
      readTime: "4 min read",
      image: "💉",
      tags: ["vaccines", "prevention", "health"]
    },
    {
      id: 7,
      title: "Senior Pet Care: Special Needs for Aging Animals",
      excerpt: "As pets age, their needs change. Learn how to provide the best care for your senior pet and maintain their quality of life.",
      category: "Senior Care",
      author: "Dr. Sarah Mitchell",
      date: "2024-01-01",
      readTime: "6 min read",
      image: "👴",
      tags: ["senior pets", "aging", "care"]
    },
    {
      id: 8,
      title: "Behavioral Issues: Understanding Your Pet's Actions",
      excerpt: "Decode your pet's behavior and learn effective strategies for addressing common behavioral issues in dogs and cats.",
      category: "Behavior",
      author: "Dr. Sarah Mitchell",
      date: "2023-12-28",
      readTime: "8 min read",
      image: "🧠",
      tags: ["behavior", "training", "psychology"]
    }
  ];

  const categories = ["All", "Health & Safety", "Nutrition", "Emergency Care", "Dental Care", "Preventive Care", "Senior Care", "Behavior", "Seasonal Care"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: JSX.Element } = {
      "Health & Safety": <Shield className="h-4 w-4" />,
      "Nutrition": <Apple className="h-4 w-4" />,
      "Emergency Care": <Thermometer className="h-4 w-4" />,
      "Dental Care": <Scissors className="h-4 w-4" />,
      "Preventive Care": <Stethoscope className="h-4 w-4" />,
      "Senior Care": <Heart className="h-4 w-4" />,
      "Behavior": <Heart className="h-4 w-4" />,
      "Seasonal Care": <Shield className="h-4 w-4" />
    };
    return icons[category] || <Heart className="h-4 w-4" />;
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Pet Care Blog & Tips
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Expert advice, helpful tips, and the latest insights in veterinary care 
                to keep your pets healthy and happy.
              </p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="py-8 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="text-xs"
                  >
                    {category !== "All" && getCategoryIcon(category)}
                    <span className={category !== "All" ? "ml-1" : ""}>{category}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Blog Posts */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No articles found matching your search criteria.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                  <Card 
                    key={post.id} 
                    className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in cursor-pointer"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardHeader>
                      <div className="text-4xl mb-3 text-center">{post.image}</div>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {getCategoryIcon(post.category)}
                          <span className="ml-1">{post.category}</span>
                        </Badge>
                        <span className="text-xs text-muted-foreground">{post.readTime}</span>
                      </div>
                      <CardTitle className="text-lg leading-tight hover:text-primary transition-colors">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed mb-4">
                        {post.excerpt}
                      </CardDescription>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                        <div className="flex items-center space-x-1">
                          <User className="h-3 w-3" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {post.tags.map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <Button variant="ghost" size="sm" className="w-full group">
                        Read Full Article
                        <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-primary/5 py-16">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Subscribe to our newsletter for the latest pet care tips, health advice, 
              and updates from Veterinary Specialists of Birmingham.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email address" 
                type="email"
                className="flex-1"
              />
              <Button>
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Blog;