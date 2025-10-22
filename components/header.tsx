"use client"

import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-accent-foreground font-bold text-sm">◆</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition">
            How It Works
          </a>
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">
            Features
          </a>
          <a href="#demo" className="text-sm text-muted-foreground hover:text-foreground transition">
            Demo
          </a>
          <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition">
            Contact
          </a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="px-6 py-2 text-sm font-medium border border-primary rounded-full hover:bg-primary hover:text-primary-foreground transition">
            Sign In
          </button>
          <button className="px-6 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:opacity-90 transition">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-4 space-y-4">
            <a href="#how-it-works" className="block text-sm text-muted-foreground hover:text-foreground transition">
              How It Works
            </a>
            <a href="#features" className="block text-sm text-muted-foreground hover:text-foreground transition">
              Features
            </a>
            <a href="#demo" className="block text-sm text-muted-foreground hover:text-foreground transition">
              Demo
            </a>
            <a href="#contact" className="block text-sm text-muted-foreground hover:text-foreground transition">
              Contact
            </a>
            <div className="flex gap-2 pt-4">
              <button className="flex-1 px-4 py-2 text-sm font-medium border border-primary rounded-full hover:bg-primary hover:text-primary-foreground transition">
                Sign In
              </button>
              <button className="flex-1 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:opacity-90 transition">
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
