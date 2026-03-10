"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 100px,
            currentColor 100px,
            currentColor 101px
          )`
        }} />
      </div>

      {/* Floating Text Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute top-1/4 -left-20 text-[8rem] sm:text-[12rem] lg:text-[16rem] font-serif font-bold text-foreground/[0.03] whitespace-nowrap leading-none">
          LUXURY
        </div>
        <div className="absolute top-1/2 -right-20 text-[8rem] sm:text-[12rem] lg:text-[16rem] font-serif font-bold text-foreground/[0.03] whitespace-nowrap leading-none">
          HAIR
        </div>
        <div className="absolute bottom-20 left-1/4 text-[6rem] sm:text-[10rem] lg:text-[14rem] font-serif font-bold text-foreground/[0.03] whitespace-nowrap leading-none">
          EXPERIENCE
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col items-center gap-8">
          {/* Badge */}
          <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium tracking-wider text-accent">
            PREMIUM COLLECTION
          </span>

          {/* Main Heading */}
          <h1 className="max-w-4xl font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] tracking-tight text-foreground text-balance">
            Best Hair
            <br />
            <span className="italic">Experience</span>
          </h1>

          {/* Subheading */}
          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
            Experience the best luxury hair. Indulge in the epitome of sophistication 
            and redefine the very essence of beauty.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Button
              asChild
              size="lg"
              className="h-14 px-10 bg-primary text-primary-foreground hover:bg-primary/90 text-sm tracking-wider"
            >
              <Link href="/shop">
                SHOP NOW
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-14 px-10 border-foreground/20 text-foreground hover:bg-foreground hover:text-background text-sm tracking-wider bg-transparent"
            >
              <Link href="#collection">
                VIEW COLLECTION
              </Link>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs tracking-wider text-muted-foreground">SCROLL</span>
            <div className="h-8 w-[1px] bg-muted-foreground/30" />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 h-32 w-32 rounded-full border border-accent/20" />
      <div className="absolute bottom-40 left-10 h-20 w-20 rounded-full border border-accent/10" />
    </section>
  )
}
