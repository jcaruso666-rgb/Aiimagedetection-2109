import { Sparkles, Shield, Zap, Eye } from 'lucide-react';
import ImageDetector from '@/components/ImageDetector';
import { siteConfig } from '@/config';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 space-y-20">
        <section className="text-center space-y-8 pt-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            100% Free, No Login Required
          </div>
          
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight">
              {siteConfig.site.name}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              {siteConfig.site.tagline}
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto rounded-2xl overflow-hidden border border-border shadow-2xl">
            <img
              src="/hero.png"
              alt="AI Image Detection"
              className="w-full h-auto"
            />
          </div>
        </section>

        <section className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Advanced Detection
              </h3>
              <p className="text-muted-foreground">
                Powered by cutting-edge AI to identify generated images with high accuracy
              </p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                <Zap className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Instant Results
              </h3>
              <p className="text-muted-foreground">
                Get detailed analysis in seconds with confidence scores and explanations
              </p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Privacy First
              </h3>
              <p className="text-muted-foreground">
                Your images are analyzed securely and never stored on our servers
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Try It Now
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Upload any image and discover whether it was created by AI or captured in reality
            </p>
          </div>
          
          <ImageDetector />
        </section>

        <section className="text-center py-12 space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            How It Works
          </h2>
          <div className="max-w-3xl mx-auto space-y-6 text-left">
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Upload Your Image
                </h3>
                <p className="text-muted-foreground">
                  Drag and drop or click to select any image from your device
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  AI Analysis
                </h3>
                <p className="text-muted-foreground">
                  Our AI examines the image for telltale signs of AI generation including artifacts, patterns, and anomalies
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Get Results
                </h3>
                <p className="text-muted-foreground">
                  View confidence scores, detailed analysis, and reasoning behind the detection
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
