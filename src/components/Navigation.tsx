import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Brain, MessageCircle, Vault, Calendar, Clock, Info } from "lucide-react";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: "/", label: "Chat", icon: MessageCircle },
    { path: "/memory-vault", label: "Memory Vault", icon: Vault },
    { path: "/task-schedule", label: "Task Schedule", icon: Calendar },
    { path: "/timeline", label: "Timeline", icon: Clock },
    { path: "/about", label: "About", icon: Info },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    return path !== "/" && location.pathname.startsWith(path);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-lg border-b border-border shadow-card' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-smooth">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-foreground">MindMate</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex">
            <div className="flex items-center space-x-2 bg-muted/50 backdrop-blur-sm rounded-full px-2 py-2 border border-border/50">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const active = isActive(item.path);
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`
                      flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-smooth
                      ${active 
                        ? 'bg-primary text-primary-foreground shadow-3d' 
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                      }
                    `}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="hidden lg:inline">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-lg bg-muted/50 border border-border/50">
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className="w-full h-0.5 bg-foreground rounded"></div>
              <div className="w-full h-0.5 bg-foreground rounded"></div>
              <div className="w-full h-0.5 bg-foreground rounded"></div>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};