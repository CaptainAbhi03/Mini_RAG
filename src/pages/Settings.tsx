import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { 
  Settings as SettingsIcon, 
  Key, 
  Database, 
  Brain,
  Eye,
  EyeOff,
  Save
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Settings = () => {
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [settings, setSettings] = useState({
    openaiApiKey: '',
    mongoUri: '',
    chunkSize: '1000',
    chunkOverlap: '200',
    maxTokens: '4000',
    temperature: '0.7',
    enableCaching: true,
    autoProcess: true,
  });
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your configuration has been updated successfully",
    });
  };

  const handleInputChange = (key: string, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Configure your RAG system, API keys, and processing preferences
        </p>
      </div>

      <Tabs defaultValue="api-keys" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="api-keys">API Keys</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        {/* API Keys Tab */}
        <TabsContent value="api-keys" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="w-5 h-5" />
                API Configuration
              </CardTitle>
              <CardDescription>
                Configure your API keys for LLM and database services. These will be stored securely.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="openai-key">OpenAI API Key</Label>
                <div className="relative">
                  <Input
                    id="openai-key"
                    type={showApiKeys ? "text" : "password"}
                    placeholder="sk-..."
                    value={settings.openaiApiKey}
                    onChange={(e) => handleInputChange('openaiApiKey', e.target.value)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2"
                    onClick={() => setShowApiKeys(!showApiKeys)}
                  >
                    {showApiKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Required for AI responses and embeddings generation
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="mongo-uri">MongoDB Atlas Connection String</Label>
                <Input
                  id="mongo-uri"
                  type={showApiKeys ? "text" : "password"}
                  placeholder="mongodb+srv://..."
                  value={settings.mongoUri}
                  onChange={(e) => handleInputChange('mongoUri', e.target.value)}
                />
                <p className="text-sm text-muted-foreground">
                  MongoDB Atlas connection string with vector search enabled
                </p>
              </div>

              <Button onClick={handleSave} className="w-full">
                <Save className="w-4 h-4 mr-2" />
                Save API Keys
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Processing Tab */}
        <TabsContent value="processing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                Document Processing
              </CardTitle>
              <CardDescription>
                Configure how documents are processed and chunked for optimal retrieval
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="chunk-size">Chunk Size (characters)</Label>
                  <Input
                    id="chunk-size"
                    type="number"
                    value={settings.chunkSize}
                    onChange={(e) => handleInputChange('chunkSize', e.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">
                    Size of text chunks for processing
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chunk-overlap">Chunk Overlap (characters)</Label>
                  <Input
                    id="chunk-overlap"
                    type="number"
                    value={settings.chunkOverlap}
                    onChange={(e) => handleInputChange('chunkOverlap', e.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">
                    Overlap between consecutive chunks
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Auto-process uploads</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically process documents after upload
                  </p>
                </div>
                <Switch
                  checked={settings.autoProcess}
                  onCheckedChange={(checked) => handleInputChange('autoProcess', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                AI Model Settings
              </CardTitle>
              <CardDescription>
                Configure AI model parameters and behavior
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="max-tokens">Max Tokens</Label>
                  <Input
                    id="max-tokens"
                    type="number"
                    value={settings.maxTokens}
                    onChange={(e) => handleInputChange('maxTokens', e.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">
                    Maximum tokens in AI responses
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="temperature">Temperature</Label>
                  <Input
                    id="temperature"
                    type="number"
                    step="0.1"
                    min="0"
                    max="2"
                    value={settings.temperature}
                    onChange={(e) => handleInputChange('temperature', e.target.value)}
                  />
                  <p className="text-sm text-muted-foreground">
                    Creativity level (0.0 - 2.0)
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Enable response caching</Label>
                  <p className="text-sm text-muted-foreground">
                    Cache similar queries for faster responses
                  </p>
                </div>
                <Switch
                  checked={settings.enableCaching}
                  onCheckedChange={(checked) => handleInputChange('enableCaching', checked)}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="w-5 h-5 text-primary" />
                Configuration Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">OpenAI API Key</span>
                  <span className="text-sm text-red-500">Not configured</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">MongoDB Atlas</span>
                  <span className="text-sm text-red-500">Not configured</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Supabase Integration</span>
                  <span className="text-sm text-red-500">Not connected</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;