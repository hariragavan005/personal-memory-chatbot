import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Brain, 
  Clock, 
  Heart, 
  Mic, 
  Calendar, 
  Tag, 
  Search,
  Filter,
  GridIcon,
  List,
  BarChart3
} from "lucide-react";

interface Memory {
  id: number;
  title: string;
  content: string;
  type: 'memory' | 'reminder' | 'reflection' | 'voice';
  timestamp: Date;
  tags: string[];
  mood?: string;
}

export const MemoryVault = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'timeline'>('grid');
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState("");

  const memories: Memory[] = [
    {
      id: 1,
      title: "First Day at New Job",
      content: "Started my dream job at the tech company. Feeling excited and nervous but ready for new challenges ahead!",
      type: 'memory',
      timestamp: new Date(Date.now() - 86400000),
      tags: ['work', 'milestone', 'career'],
      mood: 'excited'
    },
    {
      id: 2,
      title: "Call Mom - Birthday",
      content: "Don't forget to call mom for her birthday next week. Need to order flowers too.",
      type: 'reminder',
      timestamp: new Date(Date.now() + 604800000),
      tags: ['family', 'birthday', 'important']
    },
    {
      id: 3,
      title: "Evening Reflection",
      content: "Today was productive. Learned something new about React hooks and feeling good about progress.",
      type: 'reflection',
      timestamp: new Date(),
      tags: ['learning', 'coding', 'growth'],
      mood: 'satisfied'
    },
    {
      id: 4,
      title: "Weekend Plans Voice Note",
      content: "Voice recording about weekend hiking plans with friends at Blue Mountain trail.",
      type: 'voice',
      timestamp: new Date(Date.now() - 43200000),
      tags: ['recreation', 'friends', 'outdoor']
    },
    {
      id: 5,
      title: "Book Club Discussion",
      content: "Amazing discussion about 'Atomic Habits' today. Key insight: small changes compound over time.",
      type: 'memory',
      timestamp: new Date(Date.now() - 172800000),
      tags: ['books', 'learning', 'social'],
      mood: 'inspired'
    },
    {
      id: 6,
      title: "Doctor Appointment",
      content: "Annual checkup scheduled for next month. Remember to bring insurance card.",
      type: 'reminder',
      timestamp: new Date(Date.now() + 2592000000),
      tags: ['health', 'appointment']
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'memory': return Brain;
      case 'reminder': return Clock;
      case 'reflection': return Heart;
      case 'voice': return Mic;
      default: return Brain;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'memory': return 'bg-lavender';
      case 'reminder': return 'bg-baby-blue';
      case 'reflection': return 'bg-pastel-green';
      case 'voice': return 'bg-memory-purple';
      default: return 'bg-gentle-gray';
    }
  };

  const filteredMemories = memories.filter(memory => {
    const matchesSearch = memory.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         memory.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         memory.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterType === 'all' || memory.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const typeFilters = [
    { value: 'all', label: 'All', icon: GridIcon },
    { value: 'memory', label: 'Memories', icon: Brain },
    { value: 'reminder', label: 'Reminders', icon: Clock },
    { value: 'reflection', label: 'Reflections', icon: Heart },
    { value: 'voice', label: 'Voice Notes', icon: Mic }
  ];

  return (
    <section id="memory-vault" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Your Memory Vault
          </h2>
          <p className="text-xl text-muted-foreground">
            Explore and organize your captured memories, thoughts, and reminders
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search your memories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 border-border focus:ring-primary"
            />
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 overflow-x-auto">
            {typeFilters.map((filter) => {
              const IconComponent = filter.icon;
              return (
                <Button
                  key={filter.value}
                  variant={filterType === filter.value ? "default" : "outline"}
                  onClick={() => setFilterType(filter.value)}
                  className="whitespace-nowrap h-12"
                >
                  <IconComponent className="w-4 h-4 mr-2" />
                  {filter.label}
                </Button>
              );
            })}
          </div>

          {/* View Mode */}
          <div className="flex gap-1 bg-muted p-1 rounded-lg">
            <Button
              variant={viewMode === 'grid' ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <GridIcon className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'timeline' ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode('timeline')}
            >
              <BarChart3 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Memory Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 
          viewMode === 'list' ? 'grid-cols-1' : 
          'grid-cols-1'
        }`}>
          {filteredMemories.map((memory) => {
            const IconComponent = getTypeIcon(memory.type);
            return (
              <Card key={memory.id} className="bg-white border-border shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 ${getTypeColor(memory.type)} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {memory.timestamp.toLocaleDateString()}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {memory.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {memory.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {memory.content}
                  </p>

                  {/* Tags and Mood */}
                  <div className="space-y-3">
                    {memory.mood && (
                      <div className="flex items-center">
                        <Heart className="w-4 h-4 text-muted-foreground mr-2" />
                        <Badge variant="secondary" className="text-xs">
                          {memory.mood}
                        </Badge>
                      </div>
                    )}
                    
                    {memory.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {memory.tags.map((tag, index) => (
                          <div key={index} className="flex items-center text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredMemories.length === 0 && (
          <div className="text-center py-16">
            <Brain className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No memories found</h3>
            <p className="text-muted-foreground">
              {searchTerm || filterType !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Start chatting with MindMate to create your first memory'
              }
            </p>
          </div>
        )}
      </div>
    </section>
  );
};