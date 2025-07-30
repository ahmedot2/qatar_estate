"use client";

import { useState } from 'react';
import { EstateLogo, TheArkLogo } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function Footer() {
  const { toast } = useToast();
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const email = "contact@estate.fund";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    toast({
      title: "Copied to clipboard",
      description: email,
    });
  };

  return (
    <footer className="bg-black border-t border-white/10 py-16 sm:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-balance">
          Partner with ESTATE.
        </h2>
        <div className="mt-8 text-muted-foreground text-lg space-y-2">
          <p>John Doe, Managing Partner</p>
          <TooltipProvider>
            <Tooltip open={tooltipOpen} onOpenChange={setTooltipOpen}>
              <TooltipTrigger asChild>
                <p 
                  className="cursor-pointer hover:text-white transition-colors"
                  onClick={copyToClipboard}
                >
                  {email}
                </p>
              </TooltipTrigger>
              <TooltipContent>
                <p>Copy to Clipboard</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <p>+1 (555) 123-4567</p>
        </div>
        <div className="mt-16 flex justify-center items-center space-x-8 text-white">
          <EstateLogo className="h-5 w-auto" />
          <div className="h-8 w-px bg-white/20"></div>
          <TheArkLogo className="h-5 w-auto" />
        </div>
        <p className="mt-16 text-sm text-muted-foreground">
          © {new Date().getFullYear()} ESTATE Fund. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
