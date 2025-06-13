"use client"

import { useEffect, useRef } from "react"

interface MinimapProps {
  content: any
}

export function Minimap({ content }: MinimapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = 120
    canvas.height = 400

    // Clear canvas
    ctx.fillStyle = "#1e1e1e"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Generate minimap based on content type
    if (content?.type === "project") {
      drawProjectMinimap(ctx, canvas)
    } else if (content?.type === "about") {
      drawAboutMinimap(ctx, canvas)
    } else if (content?.type === "skills") {
      drawSkillsMinimap(ctx, canvas)
    } else if (content?.type === "experience") {
      drawExperienceMinimap(ctx, canvas)
    } else if (content?.type === "contact") {
      drawContactMinimap(ctx, canvas)
    } else {
      drawDefaultMinimap(ctx, canvas)
    }
  }, [content])

  const drawProjectMinimap = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Header section
    ctx.fillStyle = "#6a9955"
    ctx.fillRect(0, 0, canvas.width, 20)

    // Image section
    ctx.fillStyle = "#3e3e42"
    ctx.fillRect(0, 30, canvas.width, 60)

    // Gallery section
    ctx.fillStyle = "#2a2d2e"
    ctx.fillRect(0, 100, canvas.width, 40)

    // Buttons section
    ctx.fillStyle = "#0e639c"
    ctx.fillRect(0, 150, canvas.width / 2, 15)
    ctx.fillStyle = "#3e3e42"
    ctx.fillRect(canvas.width / 2 + 5, 150, canvas.width / 2 - 5, 15)

    // Tech stack section
    ctx.fillStyle = "#c586c0"
    ctx.fillRect(0, 180, canvas.width, 30)

    // Features section
    ctx.fillStyle = "#9cdcfe"
    ctx.fillRect(0, 220, canvas.width, 80)
  }

  const drawAboutMinimap = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Header
    ctx.fillStyle = "#6a9955"
    ctx.fillRect(0, 0, canvas.width, 20)

    // Profile image
    ctx.fillStyle = "#3e3e42"
    ctx.fillRect(0, 30, 60, 60)

    // Personal info
    ctx.fillStyle = "#c586c0"
    ctx.fillRect(70, 30, canvas.width - 70, 60)

    // Bio section
    ctx.fillStyle = "#ce9178"
    ctx.fillRect(0, 100, canvas.width, 50)

    // Interests
    ctx.fillStyle = "#9cdcfe"
    ctx.fillRect(0, 160, canvas.width, 40)

    // Education
    ctx.fillStyle = "#4ec9b0"
    ctx.fillRect(0, 210, canvas.width, 40)
  }

  const drawSkillsMinimap = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Header
    ctx.fillStyle = "#6a9955"
    ctx.fillRect(0, 0, canvas.width, 20)

    // Interface definition
    ctx.fillStyle = "#4ec9b0"
    ctx.fillRect(0, 30, canvas.width, 30)

    // Skill categories
    const colors = ["#007acc", "#0099ff", "#00ccff", "#66d9ff"]
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = colors[i]
      ctx.fillRect(0, 70 + i * 80, canvas.width, 70)
    }
  }

  const drawExperienceMinimap = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Header
    ctx.fillStyle = "#6a9955"
    ctx.fillRect(0, 0, canvas.width, 20)

    // Interface
    ctx.fillStyle = "#4ec9b0"
    ctx.fillRect(0, 30, canvas.width, 30)

    // Experience entries
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = "#3e3e42"
      ctx.fillRect(0, 70 + i * 100, canvas.width, 90)

      // Company logo placeholder
      ctx.fillStyle = "#007acc"
      ctx.fillRect(10, 80 + i * 100, 20, 20)
    }
  }

  const drawContactMinimap = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Header
    ctx.fillStyle = "#6a9955"
    ctx.fillRect(0, 0, canvas.width, 20)

    // Interface
    ctx.fillStyle = "#4ec9b0"
    ctx.fillRect(0, 30, canvas.width, 30)

    // Contact methods
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i === 0 ? "#0e639c" : "#3e3e42"
      ctx.fillRect(0, 70 + i * 40, canvas.width, 30)
    }

    // Availability section
    ctx.fillStyle = "#c586c0"
    ctx.fillRect(0, 280, canvas.width, 40)

    // Message section
    ctx.fillStyle = "#ce9178"
    ctx.fillRect(0, 330, canvas.width, 50)
  }

  const drawDefaultMinimap = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Simple pattern for unknown content
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#3e3e42" : "#2a2d2e"
      ctx.fillRect(0, i * 40, canvas.width, 35)
    }
  }

  return (
    <div className="h-full bg-[#252526] p-2">
      <div className="text-xs text-[#cccccc] mb-2 uppercase tracking-wide">Minimap</div>
      <canvas
        ref={canvasRef}
        className="w-full border border-[#3e3e42] rounded"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  )
}
