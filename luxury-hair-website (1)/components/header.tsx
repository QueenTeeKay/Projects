"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Search, Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

const navItems = [
  { name: "HOME", href: "/" },
  { name: "SHOP", href: "/shop" },
  { name: "BUNDLES", href: "/shop?category=bundles" },
  { name: "HAIRCARE", href: "/shop?category=haircare" },
  { name: "CONTACT", href: "/contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Mobile Menu */}
          <div className="flex lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] bg-background">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col gap-8 pt-8">
                  <Link
                    href="/"
                    className="font-serif text-2xl tracking-widest text-foreground"
                    onClick={() => setIsOpen(false)}
                  >
                    LUXEBEAUTE
                  </Link>
                  <nav className="flex flex-col gap-4">
                    {navItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-sm font-medium tracking-wider text-foreground/80 transition-colors hover:text-accent"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Navigation - Left */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navItems.slice(0, 2).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs font-medium tracking-wider text-foreground/80 transition-colors hover:text-accent"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Logo - Center */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 font-serif text-xl sm:text-2xl tracking-[0.3em] text-foreground"
          >
            LUXEBEAUTE
          </Link>

          {/* Desktop Navigation - Right */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navItems.slice(2).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs font-medium tracking-wider text-foreground/80 transition-colors hover:text-accent"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-foreground/80 hover:text-accent">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            <Button variant="ghost" size="icon" className="text-foreground/80 hover:text-accent">
              <ShoppingBag className="h-5 w-5" />
              <span className="sr-only">Shopping bag</span>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  )
}
