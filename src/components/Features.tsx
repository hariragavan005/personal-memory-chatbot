import { Brain, Clock, Sparkles, Search, Mic, Calendar } from "lucide-react";

export const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "Personal Memory Storage",
      description: "Store and organize your thoughts, experiences, and important moments with AI-powered categorization.",
      color: "bg-lavender",
      iconColor: "text-white"
    },
    {
      icon: Clock,
      title: "Reminders & Events",
      description: "Never forget important dates and get gentle reminders about your stored memories.",
      color: "bg-baby-blue",
      iconColor: "text-white"
    },
    {
      icon: Sparkles,
      title: "Daily Reflections",
      description: "Capture your daily thoughts and emotions with guided reflection prompts.",
      color: "bg-pastel-green",
      iconColor: "text-white"
    },
    {
      icon: Search,
      title: "Quick Recall",
      description: "Find any memory instantly with powerful search across all your stored content.",
      color: "bg-memory-purple",
      iconColor: "text-white"
    },
    {
      icon: Mic,
      title: "Voice Memory Capture",
      description: "Record voice notes and let AI transcribe and organize them for easy access.",
      color: "bg-gradient-to-br from-lavender to-baby-blue",
      iconColor: "text-white"
    },
    {
      icon: Calendar,
      title: "Memory Timeline",
      description: "Visualize your memories in a beautiful timeline view and see your growth over time.",
      color: "bg-gradient-to-br from-pastel-green to-memory-purple",
      iconColor: "text-white"
    }
  ];

  return (
    <section className="py-20 px-6 bg-muted/20 relative overflow-hidden">
      {/* Background 3D Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 gradient-primary rounded-3xl opacity-10 animate-float"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 gradient-secondary rounded-2xl opacity-15 animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl font-bold text-foreground mb-6">
            Large Memory Library
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Wide range of memory types with instant visual appeal and intelligent organization
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-card/50 backdrop-blur-sm rounded-3xl p-8 shadow-card border border-border/50 hover:shadow-3d transition-smooth transform hover:-translate-y-4 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-glow group-hover:scale-110 transition-smooth`}>
                <feature.icon className={`w-8 h-8 ${feature.iconColor}`} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};