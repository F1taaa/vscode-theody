"use client"

import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, TrendingUp, Users, Zap, Award } from "lucide-react"

interface ExperienceContentProps {
  experience: {
    positions: Array<{
      title: string
      company: string
      location: string
      period: string
      companyImage: string
      description: string
      achievements: string[]
      technologies: string[]
      stats: {
        [key: string]: string
      }
    }>
  }
}

export function ExperienceContent({ experience }: ExperienceContentProps) {
  const getStatIcon = (key: string) => {
    switch (key.toLowerCase()) {
      case "teamsize":
      case "users":
      case "clients":
        return <Users className="w-5 h-5" />
      case "performance":
      case "growth":
        return <TrendingUp className="w-5 h-5" />
      case "uptime":
      case "ontime":
        return <Award className="w-5 h-5" />
      default:
        return <Zap className="w-5 h-5" />
    }
  }

  const getTechBadgeColor = (tech: string) => {
    const techLower = tech.toLowerCase()

    // Frontend
    if (techLower.includes("react")) return "bg-[#61dafb]/20 text-[#61dafb] border-[#61dafb]/30"
    if (techLower.includes("vue")) return "bg-[#4fc08d]/20 text-[#4fc08d] border-[#4fc08d]/30"
    if (techLower.includes("next")) return "bg-[#000000]/20 text-[#ffffff] border-[#ffffff]/30"
    if (techLower.includes("typescript")) return "bg-[#3178c6]/20 text-[#3178c6] border-[#3178c6]/30"
    if (techLower.includes("javascript")) return "bg-[#f7df1e]/20 text-[#f7df1e] border-[#f7df1e]/30"
    if (techLower.includes("html")) return "bg-[#e34f26]/20 text-[#e34f26] border-[#e34f26]/30"
    if (techLower.includes("css")) return "bg-[#1572b6]/20 text-[#1572b6] border-[#1572b6]/30"

    // Backend
    if (techLower.includes("node")) return "bg-[#339933]/20 text-[#339933] border-[#339933]/30"
    if (techLower.includes("python")) return "bg-[#3776ab]/20 text-[#3776ab] border-[#3776ab]/30"

    // Databases
    if (techLower.includes("postgresql") || techLower.includes("postgres"))
      return "bg-[#336791]/20 text-[#336791] border-[#336791]/30"
    if (techLower.includes("mongodb")) return "bg-[#47a248]/20 text-[#47a248] border-[#47a248]/30"

    // Cloud & Services
    if (techLower.includes("aws")) return "bg-[#ff9900]/20 text-[#ff9900] border-[#ff9900]/30"
    if (techLower.includes("docker")) return "bg-[#2496ed]/20 text-[#2496ed] border-[#2496ed]/30"
    if (techLower.includes("stripe")) return "bg-[#635bff]/20 text-[#635bff] border-[#635bff]/30"
    if (techLower.includes("wordpress")) return "bg-[#21759b]/20 text-[#21759b] border-[#21759b]/30"

    // Default
    return "bg-[#3e3e42] text-[#d4d4d4] border-[#3e3e42] hover:bg-[#4a4a4a]"
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Professional Experience</h1>
        <p className="text-[#a0a0a0] text-lg">Career timeline and achievements in the industry</p>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-8">
        {experience.positions.map((position, index) => (
          <div key={index} className="bg-[#252526] rounded-xl border border-[#3e3e42] p-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-start gap-6 mb-6">
              {/* Company Logo */}
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#667eea] flex items-center justify-center flex-shrink-0">
                {position.companyImage ? (
                  <img
                    src={position.companyImage}
                    alt={`${position.company} logo`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent && !parent.querySelector('.fallback-text')) {
                        const fallback = document.createElement('span');
                        fallback.className = 'fallback-text text-white text-xl font-bold';
                        fallback.textContent = (position as any).companyInitials || position.company.charAt(0).toUpperCase();
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                ) : (
                  <span className="text-white text-xl font-bold">
                    {(position as any).companyInitials || position.company.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>

              {/* Position Info */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white mb-2">{position.title}</h2>
                <h3 className="text-xl text-[#667eea] mb-2">{position.company}</h3>
                <div className="flex flex-wrap gap-4 text-[#a0a0a0] mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{position.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{position.period}</span>
                  </div>
                </div>
                <p className="text-[#d4d4d4] leading-relaxed">{position.description}</p>
              </div>
            </div>
            
            {/* Achievements */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white mb-3">Skills Used</h4>
              <div className="grid md:grid-cols-2 gap-3">
                {position.achievements.map((achievement, achIndex) => (
                  <div key={achIndex} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#667eea] rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-[#d4d4d4] text-sm">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  )
}



