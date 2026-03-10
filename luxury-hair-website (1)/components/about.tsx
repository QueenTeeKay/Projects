"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    number: "01",
    title: "Premium Quality",
    description: "100% virgin human hair sourced from the finest suppliers worldwide.",
  },
  {
    number: "02",
    title: "HD Technology",
    description: "Invisible lace that blends seamlessly with all skin tones.",
  },
  {
    number: "03",
    title: "Long Lasting",
    description: "With proper care, our hair maintains its quality for years.",
  },
]

export function About() {
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <span className="text-xs tracking-[0.3em] text-muted-foreground">
              ABOUT US
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground leading-tight">
              Redefining the Essence of{" "}
              <span className="italic text-accent">Beauty</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Luxe hair embodies the epitome of luxury and sophistication, redefining 
              the very essence of beauty and self-indulgence. It&apos;s not merely strands 
              of hair; it&apos;s an experience crafted from the finest quality materials.
            </p>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Each strand is carefully selected and processed to ensure unparalleled 
              softness, natural shine, and longevity that surpasses industry standards.
            </p>

            {/* Features */}
            <div className="mt-10 space-y-6">
              {features.map((feature) => (
                <div key={feature.number} className="flex gap-6">
                  <span className="font-serif text-2xl text-accent/50">
                    {feature.number}
                  </span>
                  <div>
                    <h3 className="font-medium text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              asChild
              className="mt-10 h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90 text-sm tracking-wider"
            >
              <Link href="/shop">
                DISCOVER MORE
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Right Content - Decorative */}
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/5] bg-secondary rounded-sm overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="block font-serif text-[8rem] sm:text-[12rem] text-foreground/5 leading-none">
                    LB
                  </span>
                  <span className="block text-xs tracking-[0.5em] text-muted-foreground mt-4">
                    EST. 2020
                  </span>
                </div>
              </div>
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent/20 rounded-sm -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
