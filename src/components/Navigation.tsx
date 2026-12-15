import { ModeToggle } from "@/components/ModeToggle.tsx"
import { Separator } from "@/components/ui/separator"
import * as Icons from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useEffect, useState } from "react"

export function Navigation() {
  const links = [
    { label: "Home", icon: Icons.House, href: "/" },
    { label: "Work", icon: Icons.Briefcase, href: "/work" },
    { label: "Projects", icon: Icons.FolderOpen, href: "/#projects" },
  ]

  const [hidden, setHidden] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHidden(true)
      } else {
        setHidden(false)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <>
      {/* Spacer so content doesn't hide behind fixed nav */}
      <div className="h-24" />

      <nav
        className={`fixed top-5 left-1/2 z-50 w-[calc(100%-3rem)] max-w-lg -translate-x-1/2 rounded-full border border-white/40 bg-background/30 px-5 py-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ease-out dark:border-white/20 dark:bg-background/10 ${hidden ? "-translate-y-20 opacity-0" : "translate-y-0 opacity-100"} `}
      >
        {/* Liquid light layer */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/40 via-white/10 to-transparent dark:from-white/20 dark:via-white/5" />

        <div className="relative z-10 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="/" className="hidden md:block shrink-0 text-sm font-bold tracking-tight">
            Andre Austria
          </a>
          <a href="/" className="block md:hidden shrink-0 text-sm font-bold tracking-tight">
            AA
          </a>

          {/* Links */}
          <ul className=" items-center gap-6 text-sm font-medium flex">
            {links.map((link) => (
              <li key={link.label}>
                <Tooltip>
                  <TooltipTrigger>
                    <a
                      href={link.href}
                      aria-label={link.label}
                      className="text-black/70 transition-colors hover:text-black dark:text-white/70 dark:hover:text-white"
                    >
                      <link.icon className="h-6 w-6" />
                    </a>
                  </TooltipTrigger>

                  <TooltipContent side="bottom" sideOffset={8}>
                    <p>{link.label}</p>
                  </TooltipContent>
                </Tooltip>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-3">
            <Separator
              orientation="vertical"
              className="hidden h-9 bg-black/10 md:block dark:bg-white/15"
            />
            
            <Tooltip>
              <TooltipTrigger>
                <ModeToggle />
              </TooltipTrigger>

              <TooltipContent side="bottom" sideOffset={8}>
                Theme
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </nav>
    </>
  )
}
