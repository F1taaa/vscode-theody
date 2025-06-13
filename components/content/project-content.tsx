"use client"

import { useState } from "react"
import { ExternalLink, Github, ChevronLeft, ChevronRight, X, TrendingUp, Users, Zap, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent } from "@/components/ui/dialog"

interface ProjectContentProps {
  project: {
    title: string
    description: string
    image: string
    gallery?: string[]
    techStack: string[]
    liveDemo?: string 
    github: string
    features: string[]
    stats?: {
      [key: string]: string
    }
  }
}

export function ProjectContent({ project }: ProjectContentProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0)

  const allImages = project.gallery || []


  const nextImage = () => {
    setCurrentGalleryIndex((prev) => (prev + 1) % allImages.length)
  }

  const prevImage = () => {
    setCurrentGalleryIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
  }

  const navigateGallery = (direction: 'next' | 'prev') => {
    if (!selectedImage) return
    
    const currentIndex = allImages.indexOf(selectedImage)
    let newIndex
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % allImages.length
    } else {
      newIndex = (currentIndex - 1 + allImages.length) % allImages.length
    }
    
    setSelectedImage(allImages[newIndex])
  }

  const getStatIcon = (key: string) => {
    switch (key.toLowerCase()) {
      case "users":
      case "teams":
        return <Users className="w-6 h-6" />
      case "performance":
      case "productivity":
        return <TrendingUp className="w-6 h-6" />
      case "rating":
      case "uptime":
        return <Award className="w-6 h-6" />
      default:
        return <Zap className="w-6 h-6" />
    }
  }

  const getTechBadgeColor = (tech: string) => {
    const techLower = tech.toLowerCase()

    // Frontend
    if (techLower.includes("react")) return "bg-[#61dafb]/20 text-[#61dafb] border-[#61dafb]/30"
    if (techLower.includes("next")) return "bg-[#000000]/20 text-[#ffffff] border-[#ffffff]/30"
    if (techLower.includes("typescript")) return "bg-[#3178c6]/20 text-[#3178c6] border-[#3178c6]/30"
    if (techLower.includes("tailwind")) return "bg-[#06b6d4]/20 text-[#06b6d4] border-[#06b6d4]/30"
    if (techLower.includes("javascript") || techLower.includes("js")) return "bg-[#f7df1e]/20 text-[#f7df1e] border-[#f7df1e]/30"
    if (techLower.includes("html")) return "bg-[#e34f26]/20 text-[#e34f26] border-[#e34f26]/30"
    if (techLower.includes("css")) return "bg-[#264de4]/20 text-[#264de4] border-[#264de4]/30"
    
    // Backend
    if (techLower.includes("node")) return "bg-[#339933]/20 text-[#339933] border-[#339933]/30"
    if (techLower.includes("python")) return "bg-[#3776ab]/20 text-[#3776ab] border-[#3776ab]/30"

    if (techLower.includes("php")) return "bg-[#777bb4]/20 text-[#777bb4] border-[#777bb4]/30"
    if (techLower.includes("java")) return "bg-[#ed8b00]/20 text-[#ed8b00] border-[#ed8b00]/30"

    // Databases
    if (techLower.includes("mongodb")) return "bg-[#47a248]/20 text-[#47a248] border-[#47a248]/30"

    if (techLower.includes("sql") || techLower.includes("mysql")) return "bg-[#00758f]/20 text-[#00758f] border-[#00758f]/30"
    if (techLower.includes("sqlite")) return "bg-[#003b57]/20 text-[#003b57] border-[#003b57]/30"

   

    // Mobile
    if (techLower.includes("flutter")) return "bg-[#02569b]/20 text-[#02569b] border-[#02569b]/30"
    if (techLower.includes("native")) return "bg-[#61dafb]/20 text-[#61dafb] border-[#61dafb]/30"

    // Default
    return "bg-[#3e3e42] text-[#d4d4d4] border-[#3e3e42] hover:bg-[#4a4a4a]"
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] rounded-2xl border border-[#3e3e42] p-8 mb-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Project Image */}
          <div className="lg:w-1/2">
            <div
              className="relative group cursor-pointer rounded-xl overflow-hidden border border-[#3e3e42]"
              onClick={() => setSelectedImage(project.image)}
            >
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-64 object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </div>
          </div>

          {/* Project Info */}
          <div className="lg:w-1/2">
            <h1 className="text-3xl font-bold text-white mb-4">{project.title}</h1>
            <p className="text-[#d4d4d4] leading-relaxed mb-6">{project.description}</p>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-6">
              {/* Only show Live Demo button if liveDemo exists and is not empty */}
              {project.liveDemo && project.liveDemo.trim() !== "" && (
                <Button
                  asChild
                  className="bg-gradient-to-r from-[#667eea] to-[#764ba2] hover:from-[#5a6fd8] hover:to-[#6a4190]"
                >
                  <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
              <Button variant="outline" asChild className="border-[#3e3e42] hover:bg-[#2a2d2e]">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  Source Code
                </a>
              </Button>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Technology Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="outline" className={`${getTechBadgeColor(tech)} transition-colors`}>
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section - Only show if stats exist */}
      {project.stats && Object.keys(project.stats).length > 0 && (
        <div className="bg-[#252526] rounded-xl border border-[#3e3e42] p-6 mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Project Stats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(project.stats).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="flex justify-center mb-2 text-[#667eea]">
                  {getStatIcon(key)}
                </div>
                <div className="text-2xl font-bold text-white mb-1">{value}</div>
                <div className="text-sm text-[#d4d4d4] capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="bg-[#252526] rounded-xl border border-[#3e3e42] p-6 mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Project Gallery</h3>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {allImages.map((image, index) => (
              <div key={index} className="flex-shrink-0 cursor-pointer group" onClick={() => setSelectedImage(image)}>
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${project.title} screenshot ${index + 1}`}
                  className="w-48 h-32 object-cover rounded-lg border border-[#3e3e42] transition-transform group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Features */}
      <div className="bg-[#252526] rounded-xl border border-[#3e3e42] p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Key Features</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {project.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#667eea] rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-[#d4d4d4]">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Image Lightbox with Navigation */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl bg-[#1e1e1e] border-[#3e3e42] p-0">
          <div className="relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Navigation Buttons */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={() => navigateGallery('prev')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button
                  onClick={() => navigateGallery('next')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </>
            )}

            {/* Image */}
            {selectedImage && (
              <div className="p-4">
                <img
                  src={selectedImage || "/placeholder.svg"}
                  alt="Project screenshot"
                  className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                />
                
                {/* Image Counter */}
                {allImages.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/50 rounded-full text-white text-sm">
                    {allImages.indexOf(selectedImage) + 1} / {allImages.length}
                  </div>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}