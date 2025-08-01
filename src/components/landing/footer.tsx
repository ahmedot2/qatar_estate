"use client";

import { EstateLogo, TheArkLogo } from '@/components/icons';
import DecryptedText from '../decrypted-text';

export default function Footer() {
  const invitationText = "We invite the Qatar Investment Authority to partner with ESTATE in shaping the future of real estate across the MENA region. We are prepared to move forward with immediate execution upon your commitment.";

  return (
    <footer className="bg-background border-t border-border/10 py-16 sm:py-24">
      <div className="container mx-auto px-4 text-left">
        <div className="max-w-4xl">
            <p className="mt-4 max-w-3xl text-lg">
              <DecryptedText 
                text={invitationText}
                animateOn="view"
                sequential={true}
                revealDirection='start'
                speed={10}
                maxIterations={0}
                encryptedClassName="text-muted-foreground/50"
              />
            </p>
        </div>
        <div className="mt-16 flex items-center space-x-8 text-foreground">
          <EstateLogo className="h-5 w-auto" />
          <div className="h-8 w-px bg-border/20"></div>
          <TheArkLogo className="h-5 w-auto" />
        </div>
        <div className="mt-16">
          <p className="text-sm font-semibold tracking-wider" style={{ color: 'hsl(var(--quantum-gold))' }}>
            HIS EXCELLENCY SHEIKH JABR BIN JASIM BIN THANI AL THANI
          </p>
          <p className="mt-4 text-sm">
            © {new Date().getFullYear()} ESTATE Fund. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
