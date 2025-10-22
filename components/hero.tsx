"use client"

import { ArrowRight, Play } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/5 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Search Your Security Footage with AI
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Upload video footage, ask questions in natural language, and find moments instantly. Powered by advanced
              computer vision and AI.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition flex items-center justify-center gap-2 group">
              Try It Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </button>
            <button className="px-8 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition flex items-center justify-center gap-2">
              <Play size={18} />
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
            <div>
              <div className="text-2xl font-bold">99.2%</div>
              <p className="text-sm text-muted-foreground">Accuracy</p>
            </div>
            <div>
              <div className="text-2xl font-bold">{"<"}1s</div>
              <p className="text-sm text-muted-foreground">Search Time</p>
            </div>
            <div>
              <div className="text-2xl font-bold">24/7</div>
              <p className="text-sm text-muted-foreground">Monitoring</p>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative h-96 lg:h-full min-h-96 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-3xl blur-3xl" />
          <div className="relative w-full h-full bg-gradient-to-br from-card to-card/50 rounded-3xl border border-border flex items-center justify-center overflow-hidden">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                <Play size={32} className="text-accent" />
              </div>
              <p className="text-sm text-muted-foreground">Interactive Demo</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
