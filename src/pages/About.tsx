import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Zap, Shield, Heart, Users, Sparkles, ArrowRight, Github, Twitter, Mail } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Intelligence",
      description: "Advanced artificial intelligence that understands context, emotion, and meaning in your memories.",
      color: "gradient-primary"
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your memories are encrypted and stored securely. We never share your personal data with third parties.",
      color: "gradient-secondary"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant search and retrieval of your memories with our optimized indexing system.",
      color: "gradient-accent"
    },
    {
      icon: Heart,
      title: "Emotional Intelligence",
      description: "MindMate understands emotions and helps you process feelings through guided reflections.",
      color: "gradient-primary"
    },
    {
      icon: Users,
      title: "Family Sharing",
      description: "Share special moments with family members while maintaining control over your privacy.",
      color: "gradient-secondary"
    },
    {
      icon: Sparkles,
      title: "Smart Insights",
      description: "Discover patterns in your memories and receive personalized insights about your life journey.",
      color: "gradient-accent"
    }
  ];

  const team = [
    {
      name: "Alex Chen",
      role: "Founder & CEO",
      description: "Former Google engineer passionate about AI and human memory.",
      avatar: "👨‍💻"
    },
    {
      name: "Sarah Kim",
      role: "Head of AI",
      description: "PhD in Machine Learning from Stanford, specializing in natural language processing.",
      avatar: "👩‍🔬"
    },
    {
      name: "Mike Rodriguez",
      role: "Lead Designer",
      description: "Award-winning UX designer focused on creating beautiful, intuitive experiences.",
      avatar: "👨‍🎨"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-6 bg-gradient-to-br from-background via-muted/20 to-background">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 gradient-primary rounded-2xl mb-8 shadow-glow animate-float">
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              About <span className="text-primary">MindMate</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up">
              We believe that memories are the foundation of who we are. MindMate was created to help you capture, organize, and cherish life's precious moments through the power of artificial intelligence.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 md:p-12 shadow-card">
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="prose prose-lg text-muted-foreground max-w-none">
                <p className="mb-6">
                  MindMate was born from a simple yet profound realization: in our fast-paced digital world, we're constantly creating memories but struggling to preserve and revisit them meaningfully.
                </p>
                <p className="mb-6">
                  Our founder, Alex Chen, experienced this firsthand when trying to remember details from his grandmother's stories. Despite having recorded conversations, finding specific moments felt like searching for a needle in a haystack. This sparked the idea for an AI companion that could understand, organize, and help recall our most precious memories.
                </p>
                <p>
                  Today, MindMate serves thousands of users worldwide, helping them create a digital sanctuary for their memories, thoughts, and life experiences. We're committed to making memory preservation accessible, secure, and deeply personal.
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-6 bg-muted/20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                What Makes MindMate Special
              </h2>
              <p className="text-xl text-muted-foreground">
                Cutting-edge technology meets human-centered design
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <Card 
                    key={index}
                    className="p-6 shadow-card hover:shadow-3d transition-smooth transform hover:-translate-y-2 animate-scale-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-glow`}>
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Meet Our Team
              </h2>
              <p className="text-xl text-muted-foreground">
                Passionate individuals dedicated to preserving your memories
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card 
                  key={index}
                  className="p-6 text-center shadow-card hover:shadow-3d transition-smooth transform hover:-translate-y-2"
                >
                  <div className="text-6xl mb-4">{member.avatar}</div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {member.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 px-6 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-8">
              Our Mission
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-6 shadow-card">
                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Preserve
                </h3>
                <p className="text-muted-foreground text-sm">
                  Help people capture and preserve their most precious memories
                </p>
              </Card>

              <Card className="p-6 shadow-card">
                <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Enhance
                </h3>
                <p className="text-muted-foreground text-sm">
                  Use AI to make memories more accessible and meaningful
                </p>
              </Card>

              <Card className="p-6 shadow-card">
                <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Connect
                </h3>
                <p className="text-muted-foreground text-sm">
                  Strengthen relationships through shared memories and experiences
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-8">
              Get in Touch
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              We'd love to hear from you. Reach out with questions, feedback, or just to say hello.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button className="gradient-primary text-white shadow-3d hover:scale-105 transition-smooth" size="lg">
                <Mail className="w-5 h-5 mr-2" />
                Contact Us
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <div className="flex space-x-4">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Github className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;