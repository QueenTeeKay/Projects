"use client"

import React from "react"

import Link from "next/link"
import { useState } from "react"
import { Instagram, Facebook, Twitter, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  shop: [
    { name: "All Products", href: "/shop" },
    { name: "Bundles", href: "/shop?category=bundles" },
    { name: "Frontals", href: "/shop?category=frontals" },
    { name: "Closures", href: "/shop?category=closures" },
    { name: "Haircare", href: "/shop?category=haircare" },
  ],
  company: [
    { name: "About Us", href: "/#about" },
    { name: "Contact", href: "/contact" },
    { name: "Shipping", href: "/contact" },
    { name: "Returns", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
}

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
]

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
    }
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl">
                Join the Luxe Experience
              </h3>
              <p className="mt-2 text-sm text-primary-foreground/70">
                Subscribe to receive exclusive offers, styling tips, and early access to new collections.
              </p>
            </div>
            <div>
              {subscribed ? (
                <p className="text-sm text-accent">
                  Thank you for subscribing! Check your inbox for exclusive offers.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-12 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent"
                  />
                  <Button
                    type="submit"
                    className="h-12 px-6 bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <span className="sr-only sm:not-sr-only sm:inline">Subscribe</span>
                    <ArrowRight className="h-4 w-4 sm:ml-2" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-xl tracking-[0.2em]">
              LUXEBEAUTE
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              Redefining the essence of beauty with premium luxury hair products.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-xs font-medium tracking-wider text-primary-foreground/50 mb-4">
              SHOP
            </h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-medium tracking-wider text-primary-foreground/50 mb-4">
              COMPANY
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-xs font-medium tracking-wider text-primary-foreground/50 mb-4">
              LEGAL
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/50">
            &copy; {new Date().getFullYear()} LUXEBEAUTE. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/50">
            Crafted with elegance
          </p>
        </div>
      </div>
    </footer>
  )
}
