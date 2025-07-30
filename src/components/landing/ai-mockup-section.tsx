"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { generateArchitecturalMockup } from "@/ai/flows/generate-architectural-mockups";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function AiMockupSection() {
  const [blueprint, setBlueprint] = useState<string | null>(null);
  const [mockup, setMockup] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBlueprint(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!blueprint) {
      toast({
        title: "Error",
        description: "Please upload a blueprint image.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setMockup(null);

    try {
      const result = await generateArchitecturalMockup({
        blueprintDataUri: blueprint,
        description,
      });
      setMockup(result.mockupDataUri);
    } catch (error) {
      console.error("Error generating mockup:", error);
      toast({
        title: "Generation Failed",
        description: "Could not generate the architectural mockup. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-left mb-16 max-w-4xl">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
            Generative Vision
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-balance">
            Use our AI to generate realistic architectural mockups from blueprints.
            Visually represent potential developments and explore design possibilities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            <div className="space-y-6">
              <Card 
                className={cn("bg-transparent border-dashed border-2 transition-colors", isHovering && "border-primary")}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <CardContent className="p-2 h-full">
                  <Label
                    htmlFor="blueprint-upload"
                    className={cn(
                      "flex flex-col items-center justify-center w-full h-full rounded-md cursor-pointer",
                      !blueprint && "hover:bg-accent"
                    )}
                  >
                    {blueprint ? (
                      <div className="relative w-full h-64 md:h-96">
                        <Image
                          src={blueprint}
                          alt="Blueprint preview"
                          layout="fill"
                          objectFit="contain"
                          className="rounded-md"
                        />
                      </div>
                    ) : (
                      <div className="text-center text-muted-foreground py-20">
                        <UploadCloud className="mx-auto h-12 w-12" />
                        <p className="mt-4 font-semibold text-foreground">Click to upload or drag and drop</p>
                        <p className="text-sm">PNG, JPG, or GIF</p>
                      </div>
                    )}
                    <Input
                      id="blueprint-upload"
                      type="file"
                      className="sr-only"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/png, image/jpeg, image/gif"
                    />
                  </Label>
                </CardContent>
              </Card>

              <div>
                <Label htmlFor="description" className="text-lg font-medium text-foreground">
                  Architectural Style (Optional)
                </Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., 'A minimalist design with brutalist influences, using concrete and glass...'"
                  className="mt-2 min-h-[120px] text-base bg-transparent"
                />
              </div>
            </div>

            <div className="space-y-6">
              <Button type="submit" size="lg" className="w-full text-lg h-14" disabled={isLoading || !blueprint}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  "Generate Mockup"
                )}
              </Button>
              <Card className={cn(
                  "bg-transparent transition-all duration-500 border-2", 
                  mockup || isLoading ? 'opacity-100' : 'opacity-0'
                )}>
                <CardContent className="p-2">
                  <div className="relative w-full h-64 md:h-96 bg-black rounded-md flex items-center justify-center">
                    {isLoading && <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />}
                    {mockup && !isLoading && (
                      <Image
                        src={mockup}
                        alt="Generated architectural mockup"
                        layout="fill"
                        objectFit="contain"
                        className="rounded-md"
                        data-ai-hint="architectural rendering"
                      />
                    )}
                     {!isLoading && !mockup && <p>Mockup will appear here</p>}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
