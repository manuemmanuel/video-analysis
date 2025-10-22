"use client"

import { Zap, Brain, Image, AlertCircle, Gauge, MessageSquare } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Uses deep learning models for face and object recognition.",
    },
    {
      icon: MessageSquare,
      title: "Natural Language Search",
      description: "Ask questions instead of scrubbing through footage.",
    },
    {
      icon: Image,
      title: "Image-Based Query",
      description: "Upload an image to find similar faces or objects.",
    },
    {
      icon: AlertCircle,
      title: "Unusual Activity Detection",
      description: "Automatically flags suspicious actions and anomalies.",
    },
    {
      icon: Gauge,
      title: "Instant Retrieval",
      description: "Quickly navigate to key events with precise timestamps.",
    },
    {
      icon: Zap,
      title: "Real-Time Processing",
      description: "Process and search footage in real-time or batch mode.",
    },
  ]

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to make surveillance footage intelligent and searchable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-accent/50 hover:shadow-lg transition"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={20} className="text-accent" />
                </div>
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
