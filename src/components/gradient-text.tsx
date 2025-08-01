"use client";

import { createElement } from 'react';
import './gradient-text.css';

type GradientTextProps = {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
};

export default function GradientText({
  children,
  as: Component = 'div',
  className = '',
  colors = ['hsl(var(--foreground))', 'hsl(var(--muted-foreground))', 'hsl(var(--foreground))'],
  animationSpeed = 10,
}: GradientTextProps) {
  const gradientStyle = {
    '--gradient-colors': `linear-gradient(to right, ${colors.join(', ')})`,
    '--animation-speed': `${animationSpeed}s`,
  } as React.CSSProperties;

  return createElement(
    Component,
    {
      className: `animated-gradient-text ${className}`,
      style: gradientStyle,
    },
    children
  );
}
