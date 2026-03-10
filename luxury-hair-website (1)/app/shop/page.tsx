"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ShoppingBag, Filter, X } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"

const products = [
  {
    id: 1,
    name: "Brazilian Straight Bundle",
    price: 189,
    category: "bundles",
    image: "/images/product-1.jpg",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "HD Lace Frontal 13x6",
    price: 249,
    category: "frontals",
    image: "/images/product-2.jpg",
    badge: "New",
  },
  {
    id: 3,
    name: "Body Wave Bundle",
    price: 169,
    category: "bundles",
    image: "/images/product-3.jpg",
    badge: null,
  },
  {
    id: 4,
    name: "5x5 HD Closure",
    price: 179,
    category: "closures",
    image: "/images/product-4.jpg",
    badge: null,
  },
  {
    id: 5,
    name: "Deep Wave Bundle",
    price: 199,
    category: "bundles",
    image: "/images/product-5.jpg",
    badge: "Popular",
  },
  {
    id: 6,
    name: "Silk Press Serum",
    price: 45,
    category: "haircare",
    image: "/images/product-6.jpg",
    badge: null,
  },
  {
    id: 7,
    name: "HD Frontal 13x4",
    price: 199,
    category: "frontals",
    image: "/images/product-7.jpg",
    badge: null,
  },
  {
    id: 8,
    name: "Argan Oil Treatment",
    price: 38,
    category: "haircare",
    image: "/images/product-8.jpg",
    badge: "Organic",
  },
  {
    id: 9,
    name: "Curly Bundle Set",
    price: 459,
    category: "bundles",
    image: "/images/product-9.jpg",
    badge: "Bundle Deal",
  },
  {
    id: 10,
    name: "4x4 Closure",
    price: 129,
    category: "closures",
    image: "/images/product-10.jpg",
    badge: null,
  },
  {
    id: 11,
    name: "Leave-In Conditioner",
    price: 32,
    category: "haircare",
    image: "/images/product-11.jpg",
    badge: null,
  },
  {
    id: 12,
    name: "Straight HD Frontal",
    price: 229,
    category: "frontals",
    image: "/images/product-12.jpg",
    badge: "Premium",
  },
]

const categories = [
  { value: "all", label: "All Products" },
  { value: "bundles", label: "Bundles" },
  { value: "frontals", label: "Frontals" },
  { value: "closures", label: "Closures" },
  { value: "haircare", label: "Haircare" },
]

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name A-Z" },
]

function ShopContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "all"
  
  const [category, setCategory] = useState(initialCategory)
  const [sortBy, setSortBy] = useState("featured")
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    let result = [...products]
    
    // Filter by category
    if (category !== "all") {
      result = result.filter((p) => p.category === category)
    }
    
    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        // Keep original order for featured
        break
    }
    
    return result
  }, [category, sortBy])

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs tracking-[0.3em] text-muted-foreground">
            EXPLORE OUR
          </span>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground">
            Collection
          </h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Discover our curated selection of premium hair products, crafted for those who demand excellence.
          </p>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-8 border-b border-border">
            {/* Desktop Filters */}
            <div className="hidden sm:flex items-center gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat.value}
                  variant={category === cat.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCategory(cat.value)}
                  className={`text-xs tracking-wider ${
                    category === cat.value 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  {cat.label}
                </Button>
              ))}
            </div>

            {/* Mobile Filter Button */}
            <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="sm:hidden flex items-center gap-2 bg-transparent">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[50vh]">
                <SheetTitle className="font-serif text-xl mb-6">Filter Products</SheetTitle>
                <div className="space-y-4">
                  {categories.map((cat) => (
                    <Button
                      key={cat.value}
                      variant={category === cat.value ? "default" : "outline"}
                      className="w-full justify-start"
                      onClick={() => {
                        setCategory(cat.value)
                        setMobileFilterOpen(false)
                      }}
                    >
                      {cat.label}
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>

            {/* Sort & Results Count */}
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <span className="text-sm text-muted-foreground">
                {filteredProducts.length} products
              </span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filter Pill (Mobile) */}
          {category !== "all" && (
            <div className="sm:hidden mb-6">
              <Button
                variant="secondary"
                size="sm"
                className="flex items-center gap-2"
                onClick={() => setCategory("all")}
              >
                {categories.find((c) => c.value === category)?.label}
                <X className="h-3 w-3" />
              </Button>
            </div>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group">
                <div className="relative aspect-[3/4] bg-secondary rounded-sm overflow-hidden mb-4">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs px-3 py-1 tracking-wider">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
                  <Button
                    size="sm"
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Bag
                  </Button>
                </div>
                <div className="text-center">
                  <h3 className="font-medium text-foreground group-hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    ${product.price}.00
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No products found in this category.</p>
              <Button
                variant="outline"
                className="mt-4 bg-transparent"
                onClick={() => setCategory("all")}
              >
                View All Products
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-background">
        <Header />
        <section className="pt-32 pb-16 bg-secondary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <div className="h-8 w-32 bg-muted animate-pulse mx-auto mb-4 rounded" />
            <div className="h-12 w-64 bg-muted animate-pulse mx-auto rounded" />
          </div>
        </section>
      </main>
    }>
      <ShopContent />
    </Suspense>
  )
}
