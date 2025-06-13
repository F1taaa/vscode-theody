"use client"

import {
  Code,
  Palette,
  Server,
  Smartphone,
  Cloud,
  Component,
  Triangle,
  FileCode,
  Paintbrush,
  Layers,
  Hexagon,
  Database,
  Leaf,
  Link,
  Layers3,
  Headphones,
  Settings,
  Apple,
  CloudLightning,
  Container,
  Anchor,
  Monitor,
  Wrench,
  GitBranch,
  
 
} from "lucide-react"

interface SkillsContentProps {
  skills: {
    categories: Array<{
      name: string
      icon: string
      skills: Array<{
        name: string
        level: number
        projects: number
        icon: string
      }>
    }>
  }
}

export function SkillsContent({ skills }: SkillsContentProps) {
  const getIcon = (iconName: string, skillName?: string, className = "w-6 h-6") => {
    const iconMap: { [key: string]: any } = {
      Code,
      Palette,
      Settings,
      Server,
      Smartphone,
      Cloud,
      Monitor,
      Component,
      Headphones,
      Triangle,
      FileCode,
      Paintbrush,
      Layers,
      Hexagon,
      Database,
      Leaf,
      Link,
      Layers3,
      Wrench,
      Apple,
      CloudLightning,
      Container,
      Anchor,
      GitBranch,
    }

    const IconComponent = iconMap[iconName] || Code

    // Technology-specific colors
    const getTechColor = () => {
      if (!skillName) return "text-[#667eea]"

      const skill = skillName.toLowerCase()

      // Frontend technologies
      if (skill.includes("react")) return "text-[#61dafb]"
      if (skill.includes("next")) return "text-[#000000]"
      if (skill.includes("typescript")) return "text-[#3178c6]"
      if (skill.includes("javascript")) return "text-[#f7df1e]"
      if (skill.includes("tailwind")) return "text-[#06b6d4]"
  

      // Backend technologies
      if (skill.includes("node")) return "text-[#339933]"
      if (skill.includes("php")) return "text-[#777bb4]"

      // Databases
    
      if (skill.includes("mongodb")) return "text-[#47a248]"
      if (skill.includes("mysql")) return "text-[#4479a1]"
   
      if (skill.includes("sqlite")) return "text-[#003b57]"


      // Mobile
      if (skill.includes("flutter")) return "text-[#02569b]"
   

      // Default category colors
      return "text-[#667eea]"
    }

    const colorClass = getTechColor()

    return <IconComponent className={`${className} ${colorClass}`} />
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Technical Skills </h1>
        <p className="text-[#a0a0a0] text-lg">
          Project experience across different technologies
        </p>
      </div>

      {/* Skills Categories */}
      <div className="space-y-8">
        {skills.categories.map((category) => (
          <div key={category.name} className="bg-[#252526] rounded-xl border border-[#3e3e42] p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="text-[#667eea]">{getIcon(category.icon, category.name, "w-8 h-8")}</div>
              <h2 className="text-2xl font-semibold text-white">{category.name}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.skills.map((skill) => (
                <div key={skill.name} className="bg-[#1e1e1e] rounded-lg border border-[#3e3e42] p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-[#667eea]">{getIcon(skill.icon, skill.name, "w-5 h-5")}</div>
                    <div>
                      <h3 className="text-white font-medium">{skill.name}</h3>
                     
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
