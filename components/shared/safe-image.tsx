"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const FALLBACK = "/images/placeholder.svg"

// Plain <img> with a fallback for broken images (Cloudinary / Google avatars / missing files).
export function SafeImage({ src, alt, className, ...props }: React.ComponentProps<"img">) {
  const ref = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(false)

  // an image can fail before hydration, when onError is not attached yet
  useEffect(() => {
    const img = ref.current
    if (img?.complete && img.naturalWidth === 0) setFailed(true)
  }, [src])

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={!src || failed ? FALLBACK : (src as string)}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
      {...props}
    />
  )
}
