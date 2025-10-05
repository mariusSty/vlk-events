"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tight">
          VLK <span className="text-accent">Events</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("services")} className="text-sm hover:text-accent transition-colors">
            Services
          </button>
          <button onClick={() => scrollToSection("about")} className="text-sm hover:text-accent transition-colors">
            À propos
          </button>
          <button onClick={() => scrollToSection("equipment")} className="text-sm hover:text-accent transition-colors">
            Équipement
          </button>
          <Button onClick={() => scrollToSection("contact")} size="sm">
            Contact
          </Button>
        </div>
      </div>
    </nav>
  )
}
