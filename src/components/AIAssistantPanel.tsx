import { useState } from "react";
import { X, Send, Bot, Lightbulb, TrendingUp, AlertTriangle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";

type ActivePage = 'dashboard' | 'students' | 'teachers' | 'classes' | 'attendance' | 'assessments' | 'reports' | 'settings';

interface AIAssistantPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentModule: ActivePage;
}

interface Suggestion {
  id: string;
  type: 'insight' | 'recommendation' | 'alert';
  title: string;
  description: string;
  action?: string;
}

export function AIAssistantPanel({ isOpen, onClose, currentModule }: AIAssistantPanelProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);

  const getModuleSuggestions = (): Suggestion[] => {
    const suggestions: Record<ActivePage, Suggestion[]> = {
      dashboard: [
        {
          id: '1',
          type: 'insight',
          title: 'Student Performance Trend',
          description: 'Mathematics scores have improved by 15% this semester across Grade 10.',
          action: 'View detailed analysis'
        },
        {
          id: '2',
          type: 'alert',
          title: 'Attendance Alert',
          description: '12 students have attendance below 75% threshold.',
          action: 'Review attendance'
        }
      ],
      students: [
        {
          id: '3',
          type: 'recommendation',
          title: 'At-Risk Students',
          description: 'Consider scheduling parent meetings for 3 students showing declining performance.',
          action: 'Generate meeting schedule'
        },
        {
          id: '4',
          type: 'insight',
          title: 'Top Performers',
          description: 'Identify students ready for advanced coursework based on assessment scores.',
          action: 'View recommendations'
        }
      ],
      teachers: [
        {
          id: '5',
          type: 'recommendation',
          title: 'Professional Development',
          description: 'Suggest AI-enhanced teaching tools based on subject areas and performance metrics.',
          action: 'View training programs'
        }
      ],
      classes: [
        {
          id: '6',
          type: 'insight',
          title: 'Class Performance',
          description: 'Class 10-A shows exceptional group dynamics and collaborative learning.',
          action: 'Analyze teaching methods'
        }
      ],
      attendance: [
        {
          id: '7',
          type: 'alert',
          title: 'Pattern Recognition',
          description: 'Unusual absence patterns detected on Mondays and Fridays.',
          action: 'Investigate causes'
        }
      ],
      assessments: [
        {
          id: '8',
          type: 'recommendation',
          title: 'Assessment Strategy',
          description: 'Consider adaptive testing for students who consistently score above 90%.',
          action: 'Create adaptive tests'
        }
      ],
      reports: [
        {
          id: '9',
          type: 'insight',
          title: 'Report Automation',
          description: 'Generate automated parent reports based on recent performance data.',
          action: 'Create reports'
        }
      ],
      settings: [
        {
          id: '10',
          type: 'recommendation',
          title: 'System Optimization',
          description: 'Enable predictive analytics to improve student outcome predictions.',
          action: 'Configure settings'
        }
      ]
    };

    return suggestions[currentModule] || [];
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    
    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I can help you analyze student performance patterns in this module. What specific metrics would you like me to focus on?",
        "Based on the current data, I suggest implementing targeted interventions for students showing declining trends.",
        "Let me generate a comprehensive report with actionable insights for your review.",
        "I've identified several optimization opportunities in your current workflow. Would you like me to elaborate?"
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => [...prev, { role: 'assistant', content: randomResponse }]);
    }, 1000);

    setInput("");
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'insight':
        return <TrendingUp className="w-4 h-4" />;
      case 'recommendation':
        return <Lightbulb className="w-4 h-4" />;
      case 'alert':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  const getSuggestionColor = (type: string) => {
    switch (type) {
      case 'insight':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'recommendation':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'alert':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-background border-l border-border shadow-lg z-50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">AI Assistant</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          {currentModule.charAt(0).toUpperCase() + currentModule.slice(1)} Module
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Suggestions */}
        <div className="p-4 border-b border-border">
          <h3 className="font-medium mb-3">AI Insights & Recommendations</h3>
          <div className="space-y-2">
            {getModuleSuggestions().map((suggestion) => (
              <Card key={suggestion.id} className={`p-3 ${getSuggestionColor(suggestion.type)}`}>
                <div className="flex items-start gap-2">
                  {getSuggestionIcon(suggestion.type)}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium">{suggestion.title}</h4>
                    <p className="text-xs mt-1 opacity-80">{suggestion.description}</p>
                    {suggestion.action && (
                      <Button variant="link" className="h-auto p-0 mt-1 text-xs">
                        {suggestion.action}
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-muted-foreground text-sm">
                <Bot className="w-8 h-8 mx-auto mb-2 opacity-50" />
                Ask me anything about your {currentModule} data or request AI-powered insights.
              </div>
            )}
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              placeholder="Ask AI for insights..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button onClick={handleSendMessage} size="sm">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}