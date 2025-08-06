import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Calendar, Clock, Star, Trash2, Edit, Check } from "lucide-react";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  dueDate: string;
  category: string;
  color: string;
}

const TaskSchedule = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Call Mom for Birthday",
      description: "Don't forget to wish mom happy birthday and ask about weekend plans",
      priority: 'high',
      completed: false,
      dueDate: '2024-01-15',
      category: 'Personal',
      color: 'bg-gradient-to-br from-pink-400 to-pink-600'
    },
    {
      id: 2,
      title: "Finish Project Proposal",
      description: "Complete the Q1 project proposal with budget estimates",
      priority: 'high',
      completed: false,
      dueDate: '2024-01-12',
      category: 'Work',
      color: 'bg-gradient-to-br from-blue-400 to-blue-600'
    },
    {
      id: 3,
      title: "Grocery Shopping",
      description: "Buy ingredients for weekend dinner party",
      priority: 'medium',
      completed: true,
      dueDate: '2024-01-10',
      category: 'Personal',
      color: 'bg-gradient-to-br from-green-400 to-green-600'
    },
    {
      id: 4,
      title: "Book Dentist Appointment",
      description: "Schedule routine cleaning for next month",
      priority: 'low',
      completed: false,
      dueDate: '2024-01-20',
      category: 'Health',
      color: 'bg-gradient-to-br from-purple-400 to-purple-600'
    }
  ]);

  const [isAddingTask, setIsAddingTask] = useState(false);

  const toggleTaskCompletion = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-6 bg-gradient-to-br from-background via-muted/20 to-background">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 gradient-secondary rounded-2xl mb-8 shadow-glow animate-float">
              <Calendar className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              Task <span className="text-primary">Schedule</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-slide-up">
              Organize your life with beautiful sticky note-style tasks that keep you focused and productive.
            </p>
          </div>
        </section>

        {/* Task Management */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Add Task Button */}
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">Your Tasks</h2>
                <p className="text-muted-foreground">Stay organized with your personal task board</p>
              </div>
              <Button 
                onClick={() => setIsAddingTask(true)}
                className="gradient-primary text-white shadow-3d hover:scale-105 transition-smooth"
                size="lg"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Task
              </Button>
            </div>

            {/* Task Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tasks.map((task) => (
                <Card 
                  key={task.id}
                  className={`
                    p-0 border-0 shadow-card hover:shadow-3d transition-smooth transform hover:-translate-y-2
                    ${task.completed ? 'opacity-60' : ''}
                  `}
                >
                  <div className={`${task.color} p-1 rounded-t-lg`}>
                    <div className="bg-yellow-100 p-4 rounded-lg min-h-[200px] relative">
                      {/* Sticky Note Texture */}
                      <div className="absolute top-2 left-2 w-8 h-8 bg-yellow-200 rounded-full opacity-50"></div>
                      
                      {/* Task Header */}
                      <div className="flex items-start justify-between mb-3">
                        <Badge className={`${getPriorityColor(task.priority)} text-xs`}>
                          {task.priority.toUpperCase()}
                        </Badge>
                        <div className="flex space-x-1">
                          <button
                            onClick={() => toggleTaskCompletion(task.id)}
                            className="p-1 rounded-full hover:bg-green-200 transition-colors"
                          >
                            <Check className={`w-4 h-4 ${task.completed ? 'text-green-600' : 'text-gray-400'}`} />
                          </button>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="p-1 rounded-full hover:bg-red-200 transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-600" />
                          </button>
                        </div>
                      </div>

                      {/* Task Content */}
                      <h3 className={`font-bold text-gray-800 mb-2 ${task.completed ? 'line-through' : ''}`}>
                        {task.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {task.description}
                      </p>

                      {/* Task Footer */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {formatDate(task.dueDate)}
                          </span>
                          <Badge variant="secondary" className="text-xs">
                            {task.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              {/* Add Task Card */}
              {isAddingTask && (
                <Card className="p-0 border-0 shadow-card">
                  <div className="bg-gradient-to-br from-gray-400 to-gray-600 p-1 rounded-t-lg">
                    <div className="bg-yellow-100 p-4 rounded-lg min-h-[200px]">
                      <div className="space-y-3">
                        <Input placeholder="Task title..." className="border-none bg-transparent text-gray-800 placeholder:text-gray-500" />
                        <Textarea placeholder="Description..." className="border-none bg-transparent text-gray-800 placeholder:text-gray-500 resize-none" rows={3} />
                        <div className="flex space-x-2">
                          <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                            <Check className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="bg-red-100 hover:bg-red-200 text-red-600"
                            onClick={() => setIsAddingTask(false)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              )}
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center shadow-card">
                <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {tasks.filter(t => !t.completed).length}
                </h3>
                <p className="text-muted-foreground">Active Tasks</p>
              </Card>
              
              <Card className="p-6 text-center shadow-card">
                <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {tasks.filter(t => t.completed).length}
                </h3>
                <p className="text-muted-foreground">Completed</p>
              </Card>
              
              <Card className="p-6 text-center shadow-card">
                <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)}%
                </h3>
                <p className="text-muted-foreground">Completion Rate</p>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TaskSchedule;