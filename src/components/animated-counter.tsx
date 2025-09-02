"use client";

import { useEffect, useRef, useState } from 'react';

type AnimatedCounterProps = {
  targetValue: number;
  duration?: number;
  className?: string;
  startVisible?: boolean;
  decimals?: number;
};

const AnimatedCounter = ({ targetValue, duration = 1000, className, startVisible = false, decimals = 0 }: AnimatedCounterProps) => {
  const [currentValue, setCurrentValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isIntersecting, setIntersecting] = useState(startVisible);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = ref.current;
    if (currentRef && !startVisible) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, startVisible]);

  useEffect(() => {
    if (!isIntersecting) return;

    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const easedValue = percentage < 0.5 
        ? 4 * percentage * percentage * percentage 
        : 1 - Math.pow(-2 * percentage + 2, 3) / 2;

      setCurrentValue(easedValue * targetValue);

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setCurrentValue(targetValue);
      }
    };

    requestAnimationFrame(animate);
  }, [isIntersecting, targetValue, duration]);

  const displayValue = (currentValue / Math.pow(10, decimals)).toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
};

export default AnimatedCounter;
