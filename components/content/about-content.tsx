"use client"

import {
  MapPin,
  Download,
  Calendar,
  Code,
  Users,
  Zap,
  Mail,
  Phone,
  Award,
} from "lucide-react"

interface AboutContentProps {
  about: {
    name: string
    title: string
    location: string
    email: string
    phone: string
    image: string
    bio: string
    stats: {
      experience: string
      projects: string
      clients: string
      technologies: string
    }
    interests: string[]
    education: {
      degree: string
      school: string
      year: string
    }
  }
}

export function AboutContent({ about }: AboutContentProps) {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-[#252526] rounded-xl border border-[#3e3e42] p-8 md:p-12 mb-8 shadow-2xl">
        <div className="relative z-10 flex flex-col xl:flex-row items-center gap-12">
          {/* Profile Image */}
          <div className="flex-shrink-0 group">
            <div className="relative">
              <div className="w-64 h-80 md:w-72 md:h-96 rounded-2xl bg-black-600 p-1 shadow-2xl group-hover:shadow-blue-500/25 transition-all duration-500 group-hover:scale-105">
                <div className="w-full h-full rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src="/images/image.png"
                    alt={`${about.name} profile picture`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="flex-1 text-center xl:text-left">
            <div className="mb-6">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                {about.name}
              </h1>
              <div className="flex items-center justify-center xl:justify-start gap-3 mb-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <p className="text-2xl md:text-3xl font-medium text-blue-400">
                  {about.title}
                </p>
              </div>
            </div>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-3xl">
              {about.bio}
            </p>

            <a
              href="/Bayalas-resume.pdf"
              download
              className="group relative overflow-hidden bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 inline-flex items-center"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Download className="w-5 h-5 mr-3 group-hover:animate-bounce" />
              Download Resume
            </a>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { icon: Calendar, value: about.stats.experience, label: "Years Experience", color: "bg-blue-600" },
          { icon: Code, value: about.stats.projects, label: "Projects Completed", color: "bg-emerald-600" },
          { icon: Users, value: about.stats.clients, label: "Happy Clients", color: "bg-orange-600" },
          { icon: Zap, value: about.stats.technologies, label: "Technologies", color: "bg-purple-600" }
        ].map((stat, index) => (
          <div key={index} className="group relative overflow-hidden bg-[#252526] rounded-xl border border-[#3e3e42] p-6 text-center hover:border-white/20 transition-all duration-500 hover:scale-105 shadow-lg hover:shadow-2xl">
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${stat.color} flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-lg`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Interests */}
        <div className="bg-[#252526] rounded-xl border border-[#3e3e42] p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Interests & Passions</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {about.interests.map((interest, index) => (
              <span
                key={index}
                className="group px-4 py-2 bg-blue-600/20 border border-blue-500/30 text-gray-300 text-sm rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 cursor-default hover:scale-105 shadow-md"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="bg-[#252526] rounded-xl border border-[#3e3e42] p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:border-white/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">Education</h3>
          </div>
          <div className="space-y-3">
            <h4 className="text-xl font-semibold text-blue-400">
              {about.education.degree}
            </h4>
            <p className="text-gray-300 text-lg font-medium">{about.education.school}</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <p className="text-gray-400 font-medium">Class of {about.education.year}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
