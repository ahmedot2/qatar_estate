"use client";

import { useState } from 'react';
import { EstateLogo, TheArkLogo } from '@/components/icons';
import { useToast } from '@/hooks/use-toast';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function Footer() {
  const { toast } = useToast();
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const email = "contact@theark.com";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    toast({
      title: "Copied to clipboard",
      description: email,
    });
  };

  return (
    <footer className="bg-background border-t border-border/10 py-16 sm:py-24">
      <div className="container mx-auto px-4 text-left">
        <div className="max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-balance text-foreground">
              Partner with ESTATE.
            </h2>
            <p className="mt-4 max-w-3xl text-lg">
              We invite the Qatar Investment Authority to partner with ESTATE in shaping the future of real estate across the MENA region. We are prepared to move forward with immediate execution upon your commitment.
            </p>
        </div>
        <div className="mt-8 text-lg space-y-2">
          <p>For further discussion:</p>
          <p className="text-foreground">Contact Person Name</p>
          <p>Title</p>
          <TooltipProvider>
            <Tooltip open={tooltipOpen} onOpenChange={setTooltipOpen}>
              <TooltipTrigger asChild>
                <p 
                  className="cursor-pointer hover:text-foreground transition-colors"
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
          <p>(123) 456-7890</p>
        </div>
        <div className="mt-16 flex items-center space-x-8 text-foreground">
          <EstateLogo className="h-5 w-auto" />
          <div className="h-8 w-px bg-border/20"></div>
          <TheArkLogo className="h-5 w-auto" />
        </div>
        <p className="mt-16 text-sm">
          © {new Date().getFullYear()} ESTATE Fund. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
