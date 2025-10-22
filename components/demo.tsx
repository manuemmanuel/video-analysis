"use client"

import { Upload, Search, Settings } from "lucide-react"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Demo() {
  const [query, setQuery] = useState("")
  const [videoId, setVideoId] = useState("")
  const [topK, setTopK] = useState(5)
  const [apiBaseLink, setApiBaseLink] = useState("")
  const [showApiConfig, setShowApiConfig] = useState(false)

  // Helper function to construct API endpoints
  const getApiEndpoint = (path: string) => {
    if (!apiBaseLink) return null
    const baseUrl = apiBaseLink.endsWith('/') ? apiBaseLink.slice(0, -1) : apiBaseLink
    return `${baseUrl}${path}`
  }

  // Handle file upload
  const handleFileUpload = async (file: File) => {
    const uploadUrl = getApiEndpoint('/api/video/upload')
    if (!uploadUrl) {
      alert('Please configure the API base link first')
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch(uploadUrl, {
        method: 'POST',
        body: formData,
      })
      
      if (response.ok) {
        alert('Video uploaded successfully!')
      } else {
        alert('Upload failed. Please check your API configuration.')
      }
    } catch (error) {
      alert('Upload failed. Please check your API configuration.')
    }
  }

  // Handle search query
  const handleSearch = async () => {
    const searchUrl = getApiEndpoint('/api/query/text')
    if (!searchUrl) {
      alert('Please configure the API base link first')
      return
    }

    if (!query.trim()) {
      alert('Please enter a search query')
      return
    }

    if (!videoId.trim()) {
      alert('Please enter a video ID')
      return
    }

    try {
      const response = await fetch(searchUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          video_id: videoId,
          query: query,
          top_k: topK
        }),
      })
      
      if (response.ok) {
        const results = await response.json()
        console.log('Search results:', results)
        // Handle results display here
      } else {
        alert('Search failed. Please check your API configuration.')
      }
    } catch (error) {
      alert('Search failed. Please check your API configuration.')
    }
  }

  return (
    <section id="demo" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Try It Now</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the power of AI-powered video search
          </p>
          
          {/* API Configuration */}
          <div className="mt-8 max-w-md mx-auto">
            <Button
              variant="outline"
              onClick={() => setShowApiConfig(!showApiConfig)}
              className="flex items-center gap-2"
            >
              <Settings size={16} />
              API Configuration
            </Button>
            
            {showApiConfig && (
              <div className="mt-4 p-4 bg-card border border-border rounded-lg">
                <label className="block text-sm font-medium mb-2">API Base Link</label>
                <Input
                  type="url"
                  value={apiBaseLink}
                  onChange={(e) => setApiBaseLink(e.target.value)}
                  placeholder="https://your-ngrok-url.ngrok.io"
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  Enter your ngrok URL or API base link. This will be used for:
                  <br />• /api/video/upload
                  <br />• /api/query/text
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div 
            className="bg-card border-2 border-dashed border-border rounded-2xl p-8 flex flex-col items-center justify-center min-h-64 hover:border-accent/50 transition cursor-pointer group"
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            <input
              id="file-upload"
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleFileUpload(file)
              }}
            />
            <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition">
              <Upload size={32} className="text-accent" />
            </div>
            <h3 className="font-bold text-lg mb-2">Upload Video</h3>
            <p className="text-sm text-muted-foreground text-center">
              Drag and drop your video file here or click to browse
            </p>
            <p className="text-xs text-muted-foreground mt-4">Supports MP4, MOV, AVI, and more</p>
          </div>

          {/* Search Section */}
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Video ID</label>
                  <Input
                    type="text"
                    value={videoId}
                    onChange={(e) => setVideoId(e.target.value)}
                    placeholder="Enter video ID (e.g., video_123)"
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Search Query</label>
                  <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Describe what you want to find... e.g., 'Person wearing red jacket entering the gate'"
                    className="w-full h-32 bg-background border border-border rounded-lg p-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Top K Results</label>
                  <Input
                    type="number"
                    value={topK}
                    onChange={(e) => setTopK(parseInt(e.target.value) || 5)}
                    placeholder="5"
                    min="1"
                    max="50"
                    className="w-full"
                  />
                </div>
              </div>
              
              <button 
                onClick={handleSearch}
                className="w-full mt-4 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                <Search size={18} />
                Search
              </button>
            </div>

            {/* Results Preview */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h4 className="font-bold mb-4">Results</h4>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 bg-background rounded-lg hover:bg-muted/50 transition cursor-pointer"
                  >
                    <div className="w-12 h-12 bg-muted rounded flex items-center justify-center text-xs text-muted-foreground">
                      Frame
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        00:0{i}:2{i}
                      </p>
                      <p className="text-xs text-muted-foreground">Confidence: 98%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
