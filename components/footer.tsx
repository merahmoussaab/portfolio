import { Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 px-6 md:px-12 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center">

        <p className="text-sm text-muted-foreground">
          {currentYear} Hammouche Mohamed. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
