import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, 
  FileText, 
  Upload, 
  Settings,
  TrendingUp,
  Brain,
  Database
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const stats = [
    { label: 'Documents', value: '0', icon: FileText, color: 'text-blue-500' },
    { label: 'Conversations', value: '0', icon: MessageSquare, color: 'text-green-500' },
    { label: 'Queries Processed', value: '0', icon: Brain, color: 'text-purple-500' },
    { label: 'Vector Embeddings', value: '0', icon: Database, color: 'text-orange-500' },
  ];

  const quickActions = [
    { 
      title: 'Upload Documents', 
      description: 'Add new documents to your knowledge base',
      icon: Upload,
      to: '/upload',
      variant: 'default' as const
    },
    { 
      title: 'Start Chat', 
      description: 'Begin a conversation with your AI assistant',
      icon: MessageSquare,
      to: '/chat',
      variant: 'secondary' as const
    },
    { 
      title: 'Manage Documents', 
      description: 'View and organize your document library',
      icon: FileText,
      to: '/documents',
      variant: 'outline' as const
    },
    { 
      title: 'Configure Settings', 
      description: 'Set up API keys and preferences',
      icon: Settings,
      to: '/settings',
      variant: 'outline' as const
    },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">RAG Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your Retrieval-Augmented Generation assistant. Upload documents and start chatting with your knowledge base.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <TrendingUp className="w-3 h-3" />
                Ready to use
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quickActions.map((action) => (
            <Card key={action.title} className="group hover:shadow-lg transition-all duration-200">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <action.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button asChild variant={action.variant} className="w-full">
                  <Link to={action.to}>
                    Get Started
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Getting Started */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            Getting Started with RAG
          </CardTitle>
          <CardDescription>
            Follow these steps to set up your knowledge base and start using the AI assistant.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">1</div>
              <div>
                <p className="font-medium">Configure API Keys</p>
                <p className="text-sm text-muted-foreground">Set up OpenAI and other service keys in settings</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">2</div>
              <div>
                <p className="font-medium">Upload Documents</p>
                <p className="text-sm text-muted-foreground">Add PDFs, text files, and other documents</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">3</div>
              <div>
                <p className="font-medium">Start Chatting</p>
                <p className="text-sm text-muted-foreground">Ask questions about your uploaded content</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;