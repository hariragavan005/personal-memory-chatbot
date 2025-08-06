import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Clock, Heart, Mic, Calendar, Tag, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface Memory {
  id: number;
  title: string;
  content: string;
  type: 'memory' | 'reminder' | 'reflection' | 'voice';
  timestamp: Date;
  tags: string[];
  mood?: string;
}

interface MemorySidebarProps {
  memories: Memory[];
}

export const MemorySidebar = ({ memories }: MemorySidebarProps) => {
  const [searchTerm, setSearchTerm] = useState("");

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

  const filteredMemories = memories.filter(memory =>
    memory.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    memory.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    memory.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <Card className="bg-white border-border shadow-sm h-fit">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-primary" />
          Memory Vault
        </h3>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search memories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-border focus:ring-primary"
          />
        </div>
      </div>

      <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
        {filteredMemories.map((memory) => {
          const IconComponent = getTypeIcon(memory.type);
          return (
            <div
              key={memory.id}
              className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 ${getTypeColor(memory.type)} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <IconComponent className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                    {memory.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {memory.content}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-muted-foreground">
                      {memory.timestamp.toLocaleDateString()}
                    </p>
                    {memory.mood && (
                      <Badge variant="secondary" className="text-xs">
                        {memory.mood}
                      </Badge>
                    )}
                  </div>
                  {memory.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {memory.tags.slice(0, 2).map((tag, index) => (
                        <div key={index} className="flex items-center text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </div>
                      ))}
                      {memory.tags.length > 2 && (
                        <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                          +{memory.tags.length - 2}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        
        {filteredMemories.length === 0 && (
          <div className="text-center py-8">
            <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-sm text-muted-foreground">
              {searchTerm ? 'No memories found' : 'Start chatting to create memories'}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};