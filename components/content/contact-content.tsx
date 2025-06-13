"use client"

import { Button } from "@/components/ui/button"
import { ExternalLink, MapPin, Clock, MessageCircle, Zap, Mail, Phone, Linkedin, Github, Twitter, CheckCircle, Users, Handshake } from "lucide-react"

interface ContactContentProps {
  contact: {
    name: string
    title: string
    location: string
    bio: string
    methods: Array<{
      type: string
      value: string
      icon: string
      primary: boolean
    }>
    availability: string
    timezone: string
    response_time: string
    stats: {
      [key: string]: string
    }
  }
}

export function ContactContent({ contact }: ContactContentProps) {
  const getContactLink = (method: any) => {
    switch (method.type) {
      case "email":
        return "#" // Removed mailto link
      case "phone":
        return "#" // Removed tel link
      case "linkedin":
        return `https://${method.value}`
      case "github":
        return `https://${method.value}`
      default:
        return "#"
    }
  }

  const getStatIcon = (key: string) => {
    switch (key.toLowerCase()) {
      case "response":
        return <MessageCircle className="w-6 h-6" />
      case "availability":
        return <Zap className="w-6 h-6" />
      case "timezone":
        return <Clock className="w-6 h-6" />
      default:
        return <MapPin className="w-6 h-6" />
    }
  }

  const getIcon = (iconName: string, methodType?: string, className = "w-5 h-5") => {
    const iconMap: { [key: string]: any } = {
      Mail,
      Phone,
      Linkedin,
      Github,
      Twitter,
    }

    const IconComponent = iconMap[iconName] || Mail

    // Platform-specific colors
    const getPlatformColor = () => {
      if (!methodType) return "text-[#667eea]"

      const type = methodType.toLowerCase()

      if (type === "email") return "text-[#ea4335]" // Gmail red
      if (type === "phone") return "text-[#25d366]" // WhatsApp green
      if (type === "linkedin") return "text-[#0a66c2]" // LinkedIn blue
      if (type === "github") return "text-[#333333]" // GitHub dark
      
      return "text-[#667eea]" // Default color
    }

    const colorClass = getPlatformColor()

    return <IconComponent className={`${className} ${colorClass}`} />
  }

  const shouldShowExternalLink = (method: any) => {
    // Only show external link button for linkedin and github
    return method.type === "linkedin" || method.type === "github"
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-[#ffffff]">
          Get In Touch
        </h1>
        <p className="text-[#a0a0a0] text-lg max-w-2xl mx-auto leading-relaxed">
          "Got a project in mind? Let’s connect and build something cool together."
        </p>
      </div>

      {/* Contact Methods */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Primary Contact */}
        <div className="bg-[#252526] rounded-2xl border border-[#3e3e42] p-8 shadow-2xl hover:shadow-[0_0_30px_rgba(102,126,234,0.1)] transition-all duration-300 hover:border-[#667eea]/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#667eea]/20 rounded-lg">
              <MessageCircle className="w-6 h-6 text-[#667eea]" />
            </div>
            <h3 className="text-2xl font-bold text-white">Contacts</h3>
          </div>
          <div className="space-y-6">
            {contact.methods.map((method, index) => (
              <div 
                key={method.type} 
                className="group relative p-4 rounded-xl bg-[#1e1e1e] border border-[#3e3e42] hover:border-[#667eea]/40 transition-all duration-300 hover:bg-[#2a2a2b]"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-[#667eea]/10 group-hover:bg-[#667eea]/20 transition-all duration-300">
                      {getIcon(method.icon, method.type, "w-6 h-6")}
                    </div>
                    <div>
                      <p className="text-[#d4d4d4] font-semibold capitalize text-lg">{method.type}</p>
                      <p className="text-[#a0a0a0] font-mono text-sm mt-1 select-all">{method.value}</p>
                    </div>
                  </div>
                  {shouldShowExternalLink(method) && (
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#667eea]/20 hover:border-[#667eea]/50 border border-transparent"
                    >
                      <a href={getContactLink(method)} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 text-[#667eea]" />
                      </a>
                    </Button>
                  )}
                </div>
                {method.primary && (
                  <div className="absolute -top-2 -right-2">
                    <div className="bg-[#667eea] text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg">
                      Primary
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Availability Info */}
        <div className="bg-[#252526] rounded-2xl border border-[#3e3e42] p-8 shadow-2xl hover:shadow-[0_0_30px_rgba(102,126,234,0.1)] transition-all duration-300 hover:border-[#667eea]/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#667eea]/20 rounded-lg">
              <Clock className="w-6 h-6 text-[#667eea]" />
            </div>
            <h3 className="text-2xl font-bold text-white">Availability</h3>
          </div>
          <div className="space-y-6">
            <div className="flex items-start gap-4 group">
              <div className="p-3 rounded-xl bg-green-500/10 group-hover:bg-green-500/20 transition-all duration-300">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <div className="flex-1">
                <p className="text-[#d4d4d4] font-semibold text-lg">Current Status</p>
                <p className="text-green-400 font-medium mt-1">{contact.availability}</p>
                <div className="mt-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-[#a0a0a0] text-sm">Online</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-4 group">
              <div className="p-3 rounded-xl bg-blue-500/10 group-hover:bg-blue-500/20 transition-all duration-300">
                <Clock className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-[#d4d4d4] font-semibold text-lg">Timezone</p>
                <p className="text-blue-400 font-medium mt-1">{contact.timezone}</p>
                <p className="text-[#a0a0a0] text-sm mt-1">Philippine Time</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 group">
              <div className="p-3 rounded-xl bg-purple-500/10 group-hover:bg-purple-500/20 transition-all duration-300">
                <MessageCircle className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex-1">
                <p className="text-[#d4d4d4] font-semibold text-lg">Response Time</p>
                <p className="text-purple-400 font-medium mt-1">{contact.response_time}</p>
                <p className="text-[#a0a0a0] text-sm mt-1">I'll get back to you quickly!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-12 p-8 bg-[#667eea]/5 rounded-2xl border border-[#667eea]/20">
        <h3 className="text-2xl font-bold text-white mb-3">Ready to Start?</h3>
        <p className="text-[#a0a0a0] mb-6 max-w-xl mx-auto">
          Whether you have a project in mind or just want to say hello, I'd love to hear from you.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-[#252526] px-4 py-2 rounded-full border border-[#3e3e42] hover:border-[#667eea]/30 transition-colors duration-200 flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#667eea]" />
            <span className="text-[#d4d4d4] text-sm">Email preferred</span>
          </div>
          <div className="bg-[#252526] px-4 py-2 rounded-full border border-[#3e3e42] hover:border-[#667eea]/30 transition-colors duration-200 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#667eea]" />
            <span className="text-[#d4d4d4] text-sm">Quick responses</span>
          </div>
          <div className="bg-[#252526] px-4 py-2 rounded-full border border-[#3e3e42] hover:border-[#667eea]/30 transition-colors duration-200 flex items-center gap-2">
            <Handshake className="w-4 h-4 text-[#667eea]" />
            <span className="text-[#d4d4d4] text-sm">Let's collaborate</span>
          </div>
        </div>
      </div>
    </div>
  )
}