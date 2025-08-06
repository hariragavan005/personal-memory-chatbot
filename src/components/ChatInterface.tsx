import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, Mic, MicOff, Heart, Calendar, Tag } from "lucide-react";
import { MemorySidebar } from "./MemorySidebar";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
  type?: 'memory' | 'reminder' | 'reflection';
}

interface Memory {
  id: number;
  title: string;
  content: string;
  type: 'memory' | 'reminder' | 'reflection' | 'voice';
  timestamp: Date;
  tags: string[];
  mood?: string;
}

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm MindMate, your personal memory companion. I'm here to help you capture and organize your thoughts, memories, and important moments. What would you like to share with me today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [memories, setMemories] = useState<Memory[]>([
    {
      id: 1,
      title: "First Day at New Job",
      content: "Started my dream job at the tech company. Feeling excited and nervous!",
      type: 'memory',
      timestamp: new Date(Date.now() - 86400000),
      tags: ['work', 'milestone'],
      mood: 'excited'
    },
    {
      id: 2,
      title: "Call Mom - Birthday",
      content: "Don't forget to call mom for her birthday next week",
      type: 'reminder',
      timestamp: new Date(Date.now() + 604800000),
      tags: ['family', 'birthday']
    },
    {
      id: 3,
      title: "Evening Reflection",
      content: "Today was productive. Learned something new about React hooks.",
      type: 'reflection',
      timestamp: new Date(),
      tags: ['learning', 'coding']
    }
  ]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        text: "I've saved that as a memory for you! Would you like me to set any reminders or add tags to help you find it later?",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);

    // Save as memory
    const newMemory: Memory = {
      id: memories.length + 1,
      title: inputValue.slice(0, 30) + (inputValue.length > 30 ? "..." : ""),
      content: inputValue,
      type: 'memory',
      timestamp: new Date(),
      tags: ['chat']
    };
    setMemories(prev => [...prev, newMemory]);

    setInputValue("");
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        // In a real app, you'd send this to a speech-to-text service
        const voiceMemory: Memory = {
          id: memories.length + 1,
          title: "Voice Note " + new Date().toLocaleDateString(),
          content: "Voice recording captured (transcription would happen here)",
          type: 'voice',
          timestamp: new Date(),
          tags: ['voice', 'audio']
        };
        setMemories(prev => [...prev, voiceMemory]);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <section id="chat-section" className="py-20 px-6 bg-background relative overflow-hidden">
      {/* Background 3D Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 gradient-accent rounded-full opacity-5 animate-float"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 gradient-primary rounded-3xl opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-5xl font-bold text-foreground mb-6">
            Instant Visual Appeal
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start conversations that transform into beautifully organized memories with 3D visual elements
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 3D Chat Interface */}
          <div className="lg:col-span-3">
            <Card className="bg-card/50 backdrop-blur-sm border border-border/50 shadow-card hover:shadow-3d transition-smooth rounded-3xl overflow-hidden">
              {/* Chat Messages */}
              <div className="h-96 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-transparent to-muted/10">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-6 py-4 rounded-3xl shadow-card transition-smooth hover:scale-105 ${
                        message.isUser
                          ? 'gradient-primary text-white shadow-glow'
                          : 'bg-card/80 backdrop-blur-sm text-foreground border border-border/50'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 3D Chat Input */}
              <div className="border-t border-border/50 p-6 bg-muted/20 backdrop-blur-sm">
                <div className="flex space-x-3">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Share a memory, thought, or ask MindMate anything..."
                    className="flex-1 h-12 px-6 bg-background/50 backdrop-blur-sm border border-border/50 rounded-2xl focus:ring-primary focus:ring-2 focus:border-primary transition-smooth"
                  />
                  <Button
                    onClick={isRecording ? stopRecording : startRecording}
                    variant="outline"
                    size="icon"
                    className={`h-12 w-12 rounded-2xl border-2 transition-smooth ${
                      isRecording 
                        ? 'bg-destructive text-destructive-foreground shadow-glow' 
                        : 'border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground shadow-card'
                    }`}
                  >
                    {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </Button>
                  <Button 
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className="h-12 px-8 gradient-primary text-white rounded-2xl shadow-3d hover:scale-105 transition-smooth disabled:opacity-50 disabled:transform-none"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
                {isRecording && (
                  <p className="text-sm text-destructive mt-2 flex items-center">
                    <div className="w-2 h-2 bg-destructive rounded-full animate-pulse mr-2"></div>
                    Recording... Tap the microphone to stop
                  </p>
                )}
              </div>
            </Card>
          </div>

          {/* Memory Sidebar */}
          <div className="lg:col-span-1">
            <MemorySidebar memories={memories} />
          </div>
        </div>
      </div>
    </section>
  );
};