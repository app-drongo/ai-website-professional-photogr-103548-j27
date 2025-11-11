'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { motion } from 'framer-motion';
import { useState } from 'react';

const DEFAULT_HERO = {
  title: 'Capturing moments,',
  titleHighlight: 'creating memories',
  description:
    'Professional photographer specializing in portraits, weddings, and lifestyle photography. Discover the artistry behind every frame.',
  primaryCTA: 'View Portfolio',
  secondaryCTA: 'Book Session',
  primaryCTAHref: '/portfolio',
  secondaryCTAHref: '/contact',
  showMarquee: true,
  marqueeSpeed: 60,
  showDualMarquee: true,
  pauseOnHover: true,
  showcaseItems: [
    {
      image:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop',
      title: 'Wedding Photography',
      category: 'Weddings',
    },
    {
      image:
        'https://images.unsplash.com/photo-1494790108755-2616c9c0e8d3?q=80&w=800&auto=format&fit=crop',
      title: 'Portrait Sessions',
      category: 'Portraits',
    },
    {
      image:
        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800&auto=format&fit=crop',
      title: 'Nature & Landscape',
      category: 'Landscape',
    },
    {
      image:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop',
      title: 'Family Moments',
      category: 'Family',
    },
    {
      image:
        'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop',
      title: 'Event Photography',
      category: 'Events',
    },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate items for seamless loop
  const duplicatedItems = [...config.showcaseItems, ...config.showcaseItems];

  return (
    <section id="hero" className="relative overflow-hidden bg-background">
      <div className="container relative mx-auto px-4 py-20 sm:px-6 lg:px-8">
        {/* Header Content */}
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2"
          >
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="text-sm font-medium">Award-Winning Design Studio</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span data-editable="title" className="block text-foreground">
              {config.title}
            </span>
            <span
              data-editable="titleHighlight"
              className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            >
              {config.titleHighlight}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            data-editable="description"
            className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl"
          >
            {config.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <Button
              size="lg"
              className="group px-8"
              onClick={() => navigate(config.primaryCTAHref)}
              data-editable-href="primaryCTAHref"
              data-href={config.primaryCTAHref}
            >
              <span data-editable="primaryCTA">{config.primaryCTA}</span>
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8"
              onClick={() => navigate(config.secondaryCTAHref)}
              data-editable-href="secondaryCTAHref"
              data-href={config.secondaryCTAHref}
            >
              <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
            </Button>
          </motion.div>
        </div>

        {/* Marquee Showcase */}
        {config.showMarquee && (
          <div className="space-y-6">
            {/* First Marquee - Left to Right */}
            <div
              className="relative overflow-hidden"
              onMouseEnter={() => config.pauseOnHover && setIsPaused(true)}
              onMouseLeave={() => config.pauseOnHover && setIsPaused(false)}
            >
              <motion.div
                className="flex gap-6"
                animate={{
                  x: isPaused ? undefined : [0, -1 * (config.showcaseItems.length * 320)],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: config.marqueeSpeed,
                    ease: 'linear',
                  },
                }}
              >
                {duplicatedItems.map((item, idx) => (
                  <Card
                    key={idx}
                    className="group relative w-[300px] flex-shrink-0 overflow-hidden border-0 shadow-lg transition-transform hover:scale-105"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform group-hover:translate-y-0">
                      <p className="text-sm text-primary">{item.category}</p>
                      <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                    </div>
                  </Card>
                ))}
              </motion.div>
            </div>

            {/* Second Marquee - Right to Left */}
            {config.showDualMarquee && (
              <div
                className="relative overflow-hidden"
                onMouseEnter={() => config.pauseOnHover && setIsPaused(true)}
                onMouseLeave={() => config.pauseOnHover && setIsPaused(false)}
              >
                <motion.div
                  className="flex gap-6"
                  animate={{
                    x: isPaused ? undefined : [-1 * (config.showcaseItems.length * 320), 0],
                  }}
                  transition={{
                    x: {
                      repeat: Infinity,
                      repeatType: 'loop',
                      duration: config.marqueeSpeed,
                      ease: 'linear',
                    },
                  }}
                >
                  {duplicatedItems.map((item, idx) => (
                    <Card
                      key={idx}
                      className="group relative w-[300px] flex-shrink-0 overflow-hidden border-0 shadow-lg transition-transform hover:scale-105"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform group-hover:translate-y-0">
                        <p className="text-sm text-primary">{item.category}</p>
                        <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                      </div>
                    </Card>
                  ))}
                </motion.div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
