import { Button } from "@/components/ui/button";
import { Brain, MessageCircle, Vault } from "lucide-react";

export const Hero = () => {
  const scrollToChat = () => {
    document.getElementById('chat-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMemories = () => {
    document.getElementById('memory-vault')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
      {/* Background 3D Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 gradient-primary rounded-2xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 gradient-secondary rounded-full opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 gradient-accent rounded-xl opacity-25 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        {/* 3D Chatbot Avatar */}
        <div className="relative mb-8 animate-scale-in">
          <div className="w-32 h-32 mx-auto gradient-primary rounded-3xl flex items-center justify-center shadow-glow animate-glow">
            <Brain className="w-16 h-16 text-white" />
          </div>
          <div className="absolute -top-3 -right-3 w-8 h-8 gradient-secondary rounded-full animate-bounce shadow-3d"></div>
          <div className="absolute -bottom-2 -left-2 w-6 h-6 gradient-accent rounded-full animate-pulse"></div>
        </div>

        {/* Hero Text with 3D Effects */}
        <div className="space-y-6 animate-slide-up">
          <h1 className="text-6xl md:text-7xl font-bold text-foreground tracking-tight">
            Fast, intuitive, <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">3D memory design</span>
          </h1>
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="flex items-center justify-center space-x-3 text-lg text-muted-foreground">
              <div className="w-3 h-3 gradient-primary rounded-full"></div>
              <span>AI-powered memory organization</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-lg text-muted-foreground">
              <div className="w-3 h-3 gradient-secondary rounded-full"></div>
              <span>Instant memory rendering engine</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-lg text-muted-foreground">
              <div className="w-3 h-3 gradient-accent rounded-full"></div>
              <span>Intuitive timeline controls</span>
            </div>
          </div>
        </div>

        {/* 3D Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Button 
            onClick={scrollToChat}
            size="lg" 
            className="gradient-primary text-white px-10 py-4 text-lg rounded-2xl shadow-3d hover:scale-110 transition-bounce font-semibold"
          >
            <MessageCircle className="w-6 h-6 mr-3" />
            Start Your Journey
          </Button>
          <Button 
            onClick={scrollToMemories}
            variant="outline" 
            size="lg"
            className="border-2 border-primary/30 text-foreground hover:bg-primary/10 px-10 py-4 text-lg rounded-2xl transition-smooth backdrop-blur-sm bg-background/20"
          >
            <Vault className="w-6 h-6 mr-3" />
            Explore Features
          </Button>
        </div>

        {/* 3D Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-primary/50 rounded-full flex justify-center backdrop-blur-sm bg-background/20 shadow-card">
            <div className="w-1.5 h-4 gradient-primary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};