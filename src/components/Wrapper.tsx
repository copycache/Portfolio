"use client"
import { useEffect, useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { FileText, ArrowDown } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

import * as Icons from "@thesvg/react"

export function HeroSection() {
  return (
    <div>
      <section className="grid h-screen place-items-center content-center">
        <Badge variant="default" className="mb-4">
          Full Stack Software Developer
        </Badge>
        <div className="relative z-[1] max-w-screen-md text-center">
          <p className="mt-6 text-4xl !leading-[1.2] font-bold tracking-tight sm:text-5xl md:text-6xl">
            Andre Austria
          </p>
          <p className="mt-6 text-[17px] md:text-lg">
            I'm a Junior Full Stack Web Developer passionate about building
            meaningful and user-friendly web experiences. I enjoy turning ideas
            into responsive, functional applications while continuously learning
            and improving my skills with modern web technologies.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-4">
          <a href="#aboutMe">
            <Button variant="default" size="lg" className="rounded-full">
              See What I Do
              <ArrowDown className="size-4" />
            </Button>
          </a>
        </div>
      </section>
    </div>
  )
}

import { ImageBookMark } from "@/components/ImageBookMark"

const imageHandler = [
  "/images/7RM_4605.JPG",
  "/images/IMG_5647.jpg",
  "/images/IMG_5660.jpg",
]

import { Github } from "@thesvg/react"
export function AboutMeSection() {
  return (
    <div id="aboutMe" className="mx-auto max-w-4xl gap-12 p-5 mb-70">
      <Badge variant="secondary" className="mb-4">
        About Me
      </Badge>

      <div className="flex w-full flex-col-reverse items-center gap-12 md:flex-row">
        <div className="min-w-0 flex-1">
          <p className="mb-4 text-4xl font-bold tracking-tight">
            Passionate about creating impactful web experiences
          </p>

          <p className="mb-6 text-justify text-muted-foreground">
            Junior Full Stack Web Developer specializing in{" "}
            <span className="font-semibold">TypeScript and JavaScript</span>{" "}
            with hands-on experience in{" "}
            <span className="font-semibold">
              React.js, Next.js, Vue.js/Nuxt.js, and Node.js
            </span>
            . Passionate about building{" "}
            <span className="font-semibold">
              responsive, user-friendly interfaces using Tailwind CSS,
              Bootstrap, shadcn/ui, and Radix UI
            </span>
            , and developing{" "}
            <span className="font-semibold">robust back-end solutions</span>{" "}
            with{" "}
            <span className="font-semibold">MySQL, Firebase, and Supabase</span>
            . Driven to create{" "}
            <span className="font-semibold">
              scalable, high-performance web applications
            </span>{" "}
            that deliver seamless user experiences.
          </p>
        </div>

        {/* Image box */}
        <div className="h-100 md:h-70 w-full flex-none md:w-80">
          <ImageBookMark src={imageHandler} />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-4">
        <a
          href="https://github.com/copycache"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button size="lg" variant="default" className="rounded-full">
            <Github
              variant="dark"
              width={24}
              height={24}
              className="dark:hidden"
            />
            <Github
              variant="light"
              width={24}
              height={24}
              className="hidden dark:block"
            />
            View Github
          </Button>
        </a>
        <a href="/">
          <Button size="lg" variant="outline" className="rounded-full">
            <FileText className="size-4" />
            Download CV
          </Button>
        </a>
      </div>
    </div>
  )
}

interface TechItem {
  name: string
  icon: React.ElementType
  url: string
}

const techStack: TechItem[] = [
  {
    name: "JavaScript",
    icon: Icons.Javascript,
    url: "https://www.javascript.com/",
  },
  {
    name: "TypeScript",
    icon: Icons.Typescript,
    url: "https://www.typescriptlang.org/",
  },
  { name: "Node.js", icon: Icons.Nodejs, url: "https://nodejs.org/en" },
  { name: "Vue.js", icon: Icons.Vue, url: "https://vuejs.org/" },
  { name: "Nuxt.js", icon: Icons.Nuxt, url: "https://nuxt.com/" },
  { name: "React", icon: Icons.React, url: "https://react.dev/" },
  { name: "Next.js", icon: Icons.Nextjs, url: "https://nextjs.org/" },
  {
    name: "Angular",
    icon: Icons.Angular,
    url: "https://angularjs.org/",
  },
  {
    name: "Tailwind CSS",
    icon: Icons.Tailwindcss,
    url: "https://tailwindcss.com/",
  },
  { name: "Sass", icon: Icons.Sass, url: "https://sass-lang.com/" },
  { name: "PHP", icon: Icons.Php, url: "https://www.php.net/" },
  { name: "Laravel", icon: Icons.Laravel, url: "https://laravel.com/" },
  { name: "Python", icon: Icons.Python, url: "https://www.python.org/" },
  {
    name: "Flask",
    icon: Icons.Flask,
    url: "https://flask.palletsprojects.com/",
  },
  {
    name: "Django",
    icon: Icons.Django,
    url: "https://www.djangoproject.com/",
  },
  { name: "MySQL", icon: Icons.Mysql, url: "https://www.mysql.com/" },
  {
    name: "Supabase",
    icon: Icons.Supabase,
    url: "https://supabase.com/",
  },
  {
    name: "Firebase",
    icon: Icons.Firebase,
    url: "https://firebase.google.com/",
  },
  { name: "Kotlin", icon: Icons.Kotlin, url: "https://kotlinlang.org/" },
  { name: "Git", icon: Icons.Git, url: "https://git-scm.com/" },
  {
    name: "NVM",
    icon: Icons.Nvm,
    url: "https://www.nvmnode.com/guide/download.html",
  },
  { name: "Docker", icon: Icons.Docker, url: "https://www.docker.com/" },
  { name: "Linux", icon: Icons.Linux, url: "https://www.linux.org/" },
  { name: "Debian", icon: Icons.Debian, url: "https://www.debian.org/" },
  { name: "Figma", icon: Icons.Figma, url: "https://www.figma.com/" },
]

export function TechStackSection() {
  const marqueeItems = useMemo(() => [...techStack, ...techStack], [])

  return (
    <section className="mx-auto max-w-4xl gap-12 p-5 mb-70">
      <div className="grid place-items-center content-center">
        <Badge variant="secondary" className="mb-4">
          Tech Stack
        </Badge>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          My Tech Stack
        </h2>
        <p className="mt-2 text-lg text-muted-foreground sm:mt-4">
          Here are the technologies I use to build modern web applications.
        </p>
      </div>

      <div className="relative mt-8 flex flex-col gap-5 overflow-hidden pt-12">
        
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-24 dark:from-black dark:via-black/80" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-24 dark:from-black dark:via-black/80" />

        <ul className="tech-marquee flex w-max gap-4 pr-4">
          {marqueeItems.map((tech, index) => (
            <li key={`top-${tech.name}-${index}`} className="shrink-0">
              <a
                href={tech.url}
                target="_blank"
                rel="noreferrer"
                className="group"
              >
                <div className="flex w-28 items-center justify-center gap-2 transition-all duration-200">
                  <tech.icon variant="default" className="h-6 w-6" />
                  <p className="text-xs font-medium text-neutral-700 transition-colors group-hover:text-white sm:text-sm dark:text-neutral-300">
                    {tech.name}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <ul className="tech-marquee-reverse flex w-max gap-4 pr-4">
          {marqueeItems.map((tech, index) => (
            <li key={`bottom-${tech.name}-${index}`} className="shrink-0">
              <a
                href={tech.url}
                target="_blank"
                rel="noreferrer"
                className="group"
              >
                <div className="flex w-28 items-center justify-center gap-2 transition-all duration-200">
                  <tech.icon variant="default" className="h-6 w-6" />
                  <p className="text-xs font-medium text-neutral-700 transition-colors group-hover:text-white sm:text-sm dark:text-neutral-300">
                    {tech.name}
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .tech-marquee,
        .tech-marquee-reverse {
          animation-duration: 60s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .tech-marquee {
          animation-name: tech-marquee-scroll;
        }

        .tech-marquee-reverse {
          animation-name: tech-marquee-scroll-reverse;
        }

        .tech-marquee:hover,
        .tech-marquee-reverse:hover {
          animation-play-state: paused;
        }

        @keyframes tech-marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes tech-marquee-scroll-reverse {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tech-marquee,
          .tech-marquee-reverse {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

import { ExternalLink, ArrowRight } from "lucide-react"

interface Project {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  topics: string[]
}

const FEATURED_PROJECTS = [
  "Goodbaker",
  "Reservation-System",
  "ctrl-collection",
  "xampp-version-control",
]

export function ProjectSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(
          "https://api.github.com/users/copycache/repos?per_page=100"
        )

        if (!response.ok) {
          throw new Error("Failed to fetch GitHub repositories")
        }

        const data: Project[] = await response.json()

        const filteredProjects = FEATURED_PROJECTS.map((name) =>
          data.find((repo) => repo.name === name)
        ).filter((repo): repo is Project => repo !== undefined)

        setProjects(filteredProjects)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  return (
    <section id="projects" className="mx-auto max-w-4xl gap-12 p-5 mb-70">
      <div className="mb-12 grid place-items-center content-center">
        <Badge variant="secondary" className="mb-4">
          Projects
        </Badge>

        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Featured Work
        </h2>

        <p className="mt-2 text-lg text-muted-foreground sm:mt-4">
          Here are some of the projects I've worked on.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card
              key={index}
              className="flex flex-col overflow-hidden rounded-xl border border-accent p-0"
            >
              {/* Preview skeleton */}
              <Skeleton className="aspect-[1.4/1] w-full rounded-none" />

              <div className="flex flex-1 flex-col space-y-4 p-6">
                {/* Project details */}
                <div className="space-y-2">
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>

                {/* Topics skeleton */}
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-7 w-20 rounded-full" />
                  <Skeleton className="h-7 w-24 rounded-full" />
                  <Skeleton className="h-7 w-16 rounded-full" />
                </div>

                {/* Buttons skeleton */}
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                  <Skeleton className="h-11 w-32 rounded-full" />
                  <Skeleton className="h-11 w-32 rounded-full" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <p className="py-10 text-center text-destructive">{error}</p>
      ) : projects.length === 0 ? (
        <p className="py-10 text-center text-muted-foreground">
          No featured projects found.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-accent p-0 transition-all hover:border-primary/50"
            >
              <div className="relative flex aspect-[1.4/1] items-center justify-center overflow-hidden bg-muted">
                {project.homepage && (
                  <iframe
                    src={project.homepage}
                    title={`${project.name} preview`}
                    className="pointer-events-none absolute top-0 left-0 origin-top-left select-none"
                    style={{
                      width: "420%",
                      height: "420%",
                      transform: "scale(0.238)",
                      border: "none",
                    }}
                    scrolling="no"
                    loading="lazy"
                    tabIndex={-1}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="space-y-4 p-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">
                    {project.name
                      .replace(/-/g, " ")
                      .replace(/\b\w/g, (char) => char.toUpperCase())}
                  </h3>

                  <p className="text-muted-foreground">
                    {project.description || "No description available."}
                  </p>
                </div>

                {project.topics?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.topics.map((topic) => {
                      const Icon = (Icons as Record<string, React.ElementType>)[
                        topic.charAt(0).toUpperCase() + topic.slice(1)
                      ]

                      return (
                        <Badge
                          key={topic}
                          variant="secondary"
                          className="flex items-center gap-2 rounded-full px-3 py-1 font-normal"
                        >
                          {/* {Icon && (
                            <Icon variant="default" className="h-4 w-4" />
                          )} */}

                          {topic
                            .replace(/-/g, " ")
                            .replace(/\b\w/g, (char) => char.toUpperCase())}
                        </Badge>
                      )
                    })}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {project.homepage && (
                    <a
                      href={project.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="default"
                        size="lg"
                        className="gap-2 rounded-full"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </Button>
                    </a>
                  )}

                  <a
                    href={project.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="gap-2 rounded-full"
                    >
                      <Github
                        variant="light"
                        width={24}
                        height={24}
                        className="dark:hidden"
                      />
                      <Github
                        variant="dark"
                        width={24}
                        height={24}
                        className="hidden dark:block"
                      />
                      View Code
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <div className="mt-12 text-center">
        <a
          href="https://github.com/copycache?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="link" size="lg">
            View All Projects <ArrowRight className="h-4 w-4" />
          </Button>
        </a>
      </div>
    </section>
  )
}

export function GetInTouchSection() {
  const connectLinks = [
    {
      label: "Email",
      url: "mailto:austria.andrecarl@gmail.com",
      name: "austria.andrecarl@gmail.com",
    },
    {
      label: "Facebook",
      url: "https://www.facebook.com/andre.austria.353794",
      name: "Andre.Austria",
    },
    {
      label: "Instagram",
      url: "https://www.instagram.com/knetic_404/",
      name: "Andre",
    },
    {
      label: "GitHub",
      url: "https://github.com/copycache",
      name: "Copycache",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/andreaustria/",
      name: "Andre Carl Austria",
    },
  ]

  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      {/* Header */}
      <div className="mb-12 grid place-items-center text-center">
        <Badge variant="secondary" className="mb-4">
          Get In Touch
        </Badge>

        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Get In Touch
        </h2>

        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          I'm always open to discussing new opportunities and interesting
          projects.
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-start gap-12 md:flex-row">
        {/* Left Side */}
        <div className="w-full space-y-6 md:w-1/2">
          <div>
            <h3 className="mb-4 text-xl font-semibold">Get in Touch</h3>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Let's create something meaningful together. Whether you have a
              project, a collaboration opportunity, or just want to connect, I'd
              love to hear from you and explore how we can work together.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xl font-semibold">Let's Connect</h3>

            <p className="mb-5 text-sm text-muted-foreground sm:text-base">
              Reach out to me via email or on social media.
            </p>

            <div className="space-y-4">
              {connectLinks.map((link) => (
                <div
                  key={link.label}
                  className="grid grid-cols-4 items-center gap-2 text-sm sm:text-base"
                >
                  <span className="font-semibold text-muted-foreground">
                    {link.label}
                  </span>

                  <a
                    href={link.url}
                    target={
                      link.url.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      link.url.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="col-span-3 break-all text-foreground underline underline-offset-4 transition-colors hover:text-blue-500"
                  >
                    {link.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2">
          <Card className="space-y-6 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>

              <span className="text-base font-bold tracking-tight">
                Available for new opportunities
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              I'm currently open to full-time roles, freelance projects, and
              internships. Based in Manila, Philippines — open to remote work
              globally.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <Card className="rounded-xl px-4 py-3.5 shadow-none">
                <p className="text-xs tracking-wide text-muted-foreground">
                  Preferred work
                </p>
                <p className="mt-1 text-sm font-semibold sm:text-base">
                  Remote / Hybrid
                </p>
              </Card>

              <Card className="rounded-xl px-4 py-3.5 shadow-none">
                <p className="text-xs tracking-wide text-muted-foreground">
                  Role type
                </p>
                <p className="mt-1 text-sm font-semibold sm:text-base">
                  Full-time / Freelance
                </p>
              </Card>

              <Card className="rounded-xl px-4 py-3.5 shadow-none">
                <p className="text-xs tracking-wide text-muted-foreground">
                  Response time
                </p>
                <p className="mt-1 text-sm font-semibold sm:text-base">
                  Within 24 hours
                </p>
              </Card>

              <Card className="rounded-xl px-4 py-3.5 shadow-none">
                <p className="text-xs tracking-wide text-muted-foreground">
                  Time zone
                </p>
                <p className="mt-1 text-sm font-semibold sm:text-base">
                  PHT (UTC+8)
                </p>
              </Card>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
