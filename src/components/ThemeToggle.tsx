'use client'

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <Button variant="ghost" size="icon" />
  }

  return (
    <Button variant="outline"
    size="lg"
    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        {mounted && (theme === "dark" ? <Sun /> : <Moon />)}
    </Button>
  )
}