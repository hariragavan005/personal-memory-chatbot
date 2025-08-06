import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, Clock, Heart, Mic, Calendar, Filter, TrendingUp, Zap } from "lucide-react";

interface TimelineEntry {
  id: number;
  title: string;
  content: string;
  type: 'memory' | 'reminder' | 'reflection' | 'voice' | 'milestone';
  timestamp: Date;
  tags: string[];
  mood?: string;
  importance: 'low' | 'medium' | 'high';
}

const Timeline = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'timeline' | 'stats'>('timeline');

  const entries: TimelineEntry[] = [
    {
      id: 1,
      title: "Started New Job at TechCorp",
      content: "Today marks the beginning of my journey at TechCorp. Excited about the new challenges and opportunities ahead. The team seems amazing and the office culture is exactly what I was looking for.",
      type: 'milestone',
      timestamp: new Date('2024-01-10T09:00:00'),
      tags: ['career', 'milestone', 'tech'],
      mood: 'excited',
      importance: 'high'
    },
    {
      id: 2,
      title: "Evening Reflection on First Week",
      content: "Reflecting on my first week at the new job. Learning curve is steep but manageable. Met some great colleagues and already starting to contribute to the project.",
      type: 'reflection',
      timestamp: new Date('2024-01-12T20:30:00'),
      tags: ['work', 'reflection', 'growth'],
      mood: 'satisfied',
      importance: 'medium'
    },
    {
      id: 3,
      title: "Weekend Hiking Adventure",
      content: "Amazing hike up Blue Mountain today with Sarah and Mike. The view from the top was breathtaking. Feeling grateful for good friends and beautiful nature.",
      type: 'memory',
      timestamp: new Date('2024-01-13T16:45:00'),
      tags: ['outdoor', 'friends', 'nature'],
      mood: 'joyful',
      importance: 'high'
    },
    {
      id: 4,
      title: "Voice Note: Project Ideas",
      content: "Recorded some thoughts about the mobile app project. Key insights about user experience and potential features to implement.",
      type: 'voice',
      timestamp: new Date('2024-01-14T11:20:00'),
      tags: ['work', 'ideas', 'mobile'],
      importance: 'medium'
    },
    {
      id: 5,
      title: "Call Mom - Check-in",
      content: "Had a lovely conversation with mom. She's doing well and planning to visit next month. Need to prepare the guest room.",
      type: 'memory',
      timestamp: new Date('2024-01-14T19:15:00'),
      tags: ['family', 'personal'],
      mood: 'warm',
      importance: 'high'
    },
    {
      id: 6,
      title: "Complete Q1 Planning",
      content: "Reminder to finalize Q1 project planning and submit budget proposal by Friday.",
      type: 'reminder',
      timestamp: new Date('2024-01-15T14:00:00'),
      tags: ['work', 'planning', 'deadline'],
      importance: 'high'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'memory': return Brain;
      case 'reminder': return Clock;
      case 'reflection': return Heart;
      case 'voice': return Mic;
      case 'milestone': return Zap;
      default: return Brain;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'memory': return 'from-lavender to-lavender-light';
      case 'reminder': return 'from-baby-blue to-baby-blue-light';
      case 'reflection': return 'from-pastel-green to-pastel-green-light';
      case 'voice': return 'from-memory-purple to-lavender';
      case 'milestone': return 'from-primary to-accent';
      default: return 'from-muted to-accent';
    }
  };

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const filteredEntries = entries.filter(entry => {
    if (selectedFilter === 'all') return true;
    return entry.type === selectedFilter;
  });

  const sortedEntries = [...filteredEntries].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const filters = [
    { value: 'all', label: 'All', icon: Filter },
    { value: 'memory', label: 'Memories', icon: Brain },
    { value: 'reminder', label: 'Reminders', icon: Clock },
    { value: 'reflection', label: 'Reflections', icon: Heart },
    { value: 'voice', label: 'Voice Notes', icon: Mic },
    { value: 'milestone', label: 'Milestones', icon: Zap }
  ];

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-6 bg-gradient-to-br from-background via-muted/20 to-background">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 gradient-primary rounded-2xl mb-8 shadow-glow animate-float">
              <TrendingUp className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              Life <span className="text-primary">Timeline</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-slide-up">
              Journey through your memories, milestones, and moments in a beautiful chronological story of your life.
            </p>
          </div>
        </section>

        {/* Controls */}
        <section className="py-8 px-6 border-b border-border">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* View Mode Toggle */}
              <div className="flex gap-2">
                <Button
                  variant={viewMode === 'timeline' ? 'default' : 'outline'}
                  onClick={() => setViewMode('timeline')}
                  className="transition-smooth"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Timeline
                </Button>
                <Button
                  variant={viewMode === 'stats' ? 'default' : 'outline'}
                  onClick={() => setViewMode('stats')}
                  className="transition-smooth"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Statistics
                </Button>
              </div>

              {/* Filters */}
              <div className="flex gap-2 overflow-x-auto">
                {filters.map((filter) => {
                  const IconComponent = filter.icon;
                  return (
                    <Button
                      key={filter.value}
                      variant={selectedFilter === filter.value ? 'default' : 'outline'}
                      onClick={() => setSelectedFilter(filter.value)}
                      className="whitespace-nowrap transition-smooth"
                      size="sm"
                    >
                      <IconComponent className="w-4 h-4 mr-2" />
                      {filter.label}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Content */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            {viewMode === 'timeline' ? (
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent"></div>
                
                <div className="space-y-12">
                  {sortedEntries.map((entry, index) => {
                    const IconComponent = getTypeIcon(entry.type);
                    return (
                      <div key={entry.id} className="relative flex items-start space-x-8">
                        {/* Timeline Dot */}
                        <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${getTypeColor(entry.type)} rounded-2xl flex items-center justify-center shadow-glow z-10`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>

                        {/* Content Card */}
                        <Card className={`flex-1 p-6 shadow-card border-l-4 ${getImportanceColor(entry.importance)} hover:shadow-3d transition-smooth animate-slide-up`}>
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-foreground mb-2">
                                {entry.title}
                              </h3>
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <span>{formatDate(entry.timestamp)}</span>
                                <span>{formatTime(entry.timestamp)}</span>
                              </div>
                            </div>
                            <Badge 
                              variant="secondary" 
                              className={`bg-gradient-to-r ${getTypeColor(entry.type)} text-white border-0`}
                            >
                              {entry.type}
                            </Badge>
                          </div>

                          <p className="text-muted-foreground mb-4 leading-relaxed">
                            {entry.content}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {entry.mood && (
                              <Badge variant="outline" className="text-xs">
                                <Heart className="w-3 h-3 mr-1" />
                                {entry.mood}
                              </Badge>
                            )}
                            {entry.tags.map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="secondary" className="text-xs">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              // Statistics View
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="p-6 text-center shadow-card">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-2">
                    {entries.filter(e => e.type === 'memory').length}
                  </h3>
                  <p className="text-muted-foreground">Memories Captured</p>
                </Card>

                <Card className="p-6 text-center shadow-card">
                  <div className="w-16 h-16 gradient-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-2">
                    {entries.filter(e => e.type === 'milestone').length}
                  </h3>
                  <p className="text-muted-foreground">Milestones Reached</p>
                </Card>

                <Card className="p-6 text-center shadow-card">
                  <div className="w-16 h-16 gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-2">
                    {entries.filter(e => e.type === 'reflection').length}
                  </h3>
                  <p className="text-muted-foreground">Reflections</p>
                </Card>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Timeline;