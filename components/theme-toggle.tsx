"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    // Prevent hydration mismatch by only rendering after mount
    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <Button variant="outline" size="icon" className="w-10 h-10 rounded-full border-border bg-transparent opacity-0">
                <span className="sr-only">Toggle theme</span>
            </Button>
        )
    }

    return (
        <Button
            variant="outline"
            size="icon"
            className="w-10 h-10 rounded-full border-border bg-background/50 backdrop-blur-sm cursor-pointer hover:bg-muted hover:border-primary/50 hover:scale-105 transition-all duration-300 group"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
            <div className="relative w-full h-full flex items-center justify-center">
                <Sun className={`h-5 w-5 text-yellow-500 transition-all duration-500 absolute ${theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                    }`} />
                <Moon className={`h-5 w-5 text-blue-500 transition-all duration-500 absolute ${theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-0 opacity-0'
                    }`} />
            </div>
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}
