import { useState, useCallback } from 'react';
import { Upload, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

type AnalysisResult = {
  isAiGenerated: boolean;
  confidence: number;
  details: {
    artifacts: string[];
    patterns: string[];
    reasoning: string;
  };
};

export default function ImageDetector() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setResult(null);

    try {
      const response = await fetch('/api/detect-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: selectedImage }),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data = await response.json() as AnalysisResult;
      setResult(data);
    } catch (error) {
      console.error('Analysis error:', error);
      setResult({
        isAiGenerated: false,
        confidence: 0,
        details: {
          artifacts: [],
          patterns: [],
          reasoning: 'Analysis failed. Please try again.',
        },
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setSelectedImage(null);
    setResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {!selectedImage ? (
        <Card
          className={`border-2 border-dashed transition-all duration-200 ${
            isDragging
              ? 'border-primary bg-primary/5 scale-[1.02]'
              : 'border-border hover:border-primary/50'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="p-12 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <Upload className="w-10 h-10 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-semibold text-foreground">
                Upload an Image
              </h3>
              <p className="text-muted-foreground max-w-md">
                Drag and drop your image here, or click to browse your files
              </p>
            </div>
            <label htmlFor="file-upload">
              <Button size="lg" className="cursor-pointer" asChild>
                <span>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Choose Image
                </span>
              </Button>
            </label>
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />
            <p className="text-xs text-muted-foreground">
              Supports JPG, PNG, WEBP up to 10MB
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <div className="relative">
              <img
                src={selectedImage}
                alt="Uploaded"
                className="w-full h-auto max-h-96 object-contain bg-muted"
              />
            </div>
          </Card>

          {!result && !isAnalyzing && (
            <div className="flex gap-4 justify-center">
              <Button size="lg" onClick={analyzeImage} className="min-w-40">
                <Sparkles className="w-4 h-4 mr-2" />
                Analyze Image
              </Button>
              <Button size="lg" variant="outline" onClick={reset}>
                Upload Different Image
              </Button>
            </div>
          )}

          {isAnalyzing && (
            <Card className="p-8">
              <div className="space-y-4 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto animate-pulse">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    Analyzing Image...
                  </h3>
                  <p className="text-muted-foreground">
                    Our AI is examining your image for artifacts and patterns
                  </p>
                </div>
                <Progress value={66} className="max-w-xs mx-auto" />
              </div>
            </Card>
          )}

          {result && (
            <Card className="p-8 space-y-6">
              <div className="text-center space-y-4">
                <div
                  className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${
                    result.isAiGenerated
                      ? 'bg-orange-500/10'
                      : 'bg-green-500/10'
                  }`}
                >
                  {result.isAiGenerated ? (
                    <AlertCircle className="w-10 h-10 text-orange-500" />
                  ) : (
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  )}
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-foreground">
                    {result.isAiGenerated
                      ? 'AI-Generated Image Detected'
                      : 'Real Image Detected'}
                  </h3>
                  <p className="text-muted-foreground">
                    Confidence: {result.confidence}%
                  </p>
                </div>
                <Progress
                  value={result.confidence}
                  className={`max-w-xs mx-auto ${
                    result.isAiGenerated ? '[&>div]:bg-orange-500' : '[&>div]:bg-green-500'
                  }`}
                />
              </div>

              <div className="border-t border-border pt-6 space-y-4">
                <h4 className="text-lg font-semibold text-foreground">
                  Analysis Details
                </h4>

                {result.details.artifacts.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">
                      Artifacts Detected
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {result.details.artifacts.map((artifact, i) => (
                        <Badge key={i} variant="secondary">
                          {artifact}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {result.details.patterns.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">
                      Patterns Found
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {result.details.patterns.map((pattern, i) => (
                        <Badge key={i} variant="outline">
                          {pattern}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {result.details.reasoning && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">
                      Reasoning
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {result.details.reasoning}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-4 justify-center pt-4">
                <Button size="lg" onClick={reset}>
                  Analyze Another Image
                </Button>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
