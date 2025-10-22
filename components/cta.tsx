"use client"

import { ArrowRight } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card border border-border rounded-3xl p-12 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold">Ready to Transform Your Security?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join organizations worldwide using AI to make their surveillance footage intelligent and searchable.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition flex items-center justify-center gap-2 group">
              Get Started Free
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </button>
            <button className="px-8 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition">
              Schedule Demo
            </button>
          </div>

          <p className="text-sm text-muted-foreground">No credit card required. Start searching in minutes.</p>
        </div>
      </div>
    </section>
  )
}
