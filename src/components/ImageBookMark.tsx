
import { useEffect, useState } from "react"

interface ImageBookMarkProps {
  src: string | string[]
}

export function ImageBookMark({ src }: ImageBookMarkProps) {
  const sources = Array.isArray(src) ? src : [src]
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (sources.length < 2) return

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % sources.length)
    }, 4000)

    return () => window.clearInterval(interval)
  }, [sources.length])

  const handleClick = (index: number) => {
    setActiveIndex(index)
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg">
      <div className="relative flex h-full w-full items-center justify-center [perspective:1000px]">
        {sources.map((source, index) => {
          const total = sources.length

          let position = index - activeIndex

          if (position > Math.floor(total / 2)) {
            position -= total
          }

          if (position < -Math.floor(total / 2)) {
            position += total
          }

          const isActive = position === 0
          const isNear = Math.abs(position) === 1
          const isFar = Math.abs(position) === 2
          const isVisible = isActive || isNear || isFar

          return (
            <div
              key={`${source}-${index}`}
              onClick={() => handleClick(index)}
              className="absolute h-[90%] w-[65%] cursor-pointer overflow-hidden rounded-lg transition-all duration-700 ease-in-out"
              style={{
                zIndex: total - Math.abs(position),
                opacity: isActive ? 1 : isNear ? 0.7 : isFar ? 0.35 : 0,
                filter: isActive
                  ? "none"
                  : isNear
                    ? "blur(1px)"
                    : "blur(3px)",
                transform: `
                  translateX(${position * 65}%)
                  scale(${isActive ? 1 : isNear ? 0.85 : 0.7})
                  rotateY(${position * -8}deg)
                `,
                pointerEvents: isVisible ? "auto" : "none",
              }}
            >
              <img
                src={source}
                alt={`Andre Austria ${index + 1}`}
                className="h-full w-full rounded-lg object-cover object-top"
              />
            </div>
          )
        })}
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 rounded-lg " />
    </div>
  )
}
