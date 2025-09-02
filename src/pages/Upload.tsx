import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Upload as UploadIcon, 
  FileText, 
  X, 
  CheckCircle,
  AlertCircle,
  Cloud
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface UploadFile {
  id: string;
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
}

const Upload = () => {
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const { toast } = useToast();

  const acceptedTypes = ['.pdf', '.txt', '.docx', '.md'];
  const maxFileSize = 10 * 1024 * 1024; // 10MB

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;

    const newFiles: UploadFile[] = [];
    
    Array.from(files).forEach((file) => {
      if (file.size > maxFileSize) {
        toast({
          title: "File too large",
          description: `${file.name} exceeds 10MB limit`,
          variant: "destructive"
        });
        return;
      }

      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
      if (!acceptedTypes.includes(fileExtension)) {
        toast({
          title: "Unsupported file type",
          description: `${file.name} is not a supported format`,
          variant: "destructive"
        });
        return;
      }

      newFiles.push({
        id: Date.now().toString() + Math.random(),
        file,
        progress: 0,
        status: 'pending'
      });
    });

    setUploadFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeFile = (id: string) => {
    setUploadFiles(prev => prev.filter(f => f.id !== id));
  };

  const startUpload = () => {
    toast({
      title: "Feature coming soon",
      description: "Document upload will be available once Supabase is connected",
    });

    // Simulate upload progress for demo
    uploadFiles.forEach((uploadFile, index) => {
      if (uploadFile.status === 'pending') {
        setTimeout(() => {
          setUploadFiles(prev => prev.map(f => 
            f.id === uploadFile.id 
              ? { ...f, status: 'uploading', progress: 0 }
              : f
          ));

          // Simulate progress
          let progress = 0;
          const interval = setInterval(() => {
            progress += Math.random() * 20;
            if (progress >= 100) {
              setUploadFiles(prev => prev.map(f => 
                f.id === uploadFile.id 
                  ? { ...f, status: 'completed', progress: 100 }
                  : f
              ));
              clearInterval(interval);
            } else {
              setUploadFiles(prev => prev.map(f => 
                f.id === uploadFile.id 
                  ? { ...f, progress }
                  : f
              ));
            }
          }, 200);
        }, index * 500);
      }
    });
  };

  const getStatusIcon = (status: UploadFile['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <FileText className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Upload Documents</h1>
        <p className="text-muted-foreground">
          Upload documents to add them to your knowledge base for AI-powered querying
        </p>
      </div>

      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle>Select Files</CardTitle>
          <CardDescription>
            Drag and drop files here or click to browse. Supported formats: {acceptedTypes.join(', ')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={`
              border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
              ${isDragOver 
                ? 'border-primary bg-primary/5' 
                : 'border-border hover:border-primary/50 hover:bg-primary/5'
              }
            `}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Cloud className="w-8 h-8 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Drop files here</h3>
                <p className="text-muted-foreground">or click to browse from your computer</p>
              </div>
              <Button 
                variant="outline"
                onClick={() => document.getElementById('file-input')?.click()}
              >
                <UploadIcon className="w-4 h-4 mr-2" />
                Choose Files
              </Button>
              <input
                id="file-input"
                type="file"
                multiple
                className="hidden"
                accept={acceptedTypes.join(',')}
                onChange={(e) => handleFileSelect(e.target.files)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File List */}
      {uploadFiles.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Files to Upload</CardTitle>
                <CardDescription>
                  {uploadFiles.length} file{uploadFiles.length !== 1 ? 's' : ''} selected
                </CardDescription>
              </div>
              <Button 
                onClick={startUpload}
                disabled={uploadFiles.some(f => f.status === 'uploading')}
              >
                <UploadIcon className="w-4 h-4 mr-2" />
                Upload All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {uploadFiles.map((uploadFile) => (
                <div key={uploadFile.id} className="flex items-center gap-4 p-4 border rounded-lg">
                  {getStatusIcon(uploadFile.status)}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{uploadFile.file.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {(uploadFile.file.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                    </div>
                    {uploadFile.status === 'uploading' && (
                      <Progress value={uploadFile.progress} className="h-2" />
                    )}
                  </div>
                  {uploadFile.status === 'pending' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(uploadFile.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Instructions */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Upload Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Maximum file size: 10MB per file</li>
            <li>• Supported formats: PDF, TXT, DOCX, Markdown</li>
            <li>• Files will be automatically processed and chunked for optimal retrieval</li>
            <li>• Large documents may take a few minutes to process</li>
            <li>• Make sure documents contain clear, readable text</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default Upload;