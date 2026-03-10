"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const collections = [
  {
    id: 1,
    title: "Boho Braids",
    subtitle: "Best Hair Experience",
    description: "Premium HD lace frontals for a flawless, undetectable hairline.",
    image: "/images/boho.jpeg",
    href: "/shop?category=frontals",
  },
  {
    id: 2,
    title: "Fulani Braids",
    subtitle: "Experience the Best",
    description: "Indulge in our finest quality virgin hair bundles.",
    image: "/images/fulani.jpeg",
    href: "/shop?category=bundles",
  },
  {
    id: 3,
    title: "Knotless Braids",
    subtitle: "Indulge in Luxury",
    description: "Seamless closures crafted for natural perfection.",
    image: "/images/knotless-braids-1.jpeg",
    href: "/shop?category=closures",
  },
  {
    id: 4,
    title: "Haircare",
    subtitle: "Best Luxury Hair",
    description: "Premium products to maintain your luxurious locks.",
    image: "/images/collection-4.jpg",
    href: "/shop?category=haircare",
  },
]

export function Collection() {
  return (
    <section id="collection" className="py-24 sm:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs tracking-[0.3em] text-muted-foreground mb-4">
            EXPLORE
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground">
            The Collection
          </h2>
          <div className="mt-6 h-[1px] w-24 bg-accent" />
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((item, index) => (
            <Link
              key={item.id}
              href={item.href}
              className={`group relative overflow-hidden bg-card rounded-sm ${
                index === 0 ? "md:col-span-2 aspect-[2/1]" : "aspect-[4/3]"
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0 bg-charcoal">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-40"
                />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                <span className="text-xs tracking-[0.2em] text-gold-light mb-2">
                  {item.subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-card mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-card/70 max-w-md mb-4 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {item.description}
                </p>
                <div className="flex items-center gap-2 text-gold">
                  <span className="text-xs tracking-wider">EXPLORE</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 border border-transparent transition-colors duration-300 group-hover:border-gold/30" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
