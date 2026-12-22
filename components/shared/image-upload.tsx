"use client"

import { useRef, useState } from "react"
import { ImagePlus, Loader2, X } from "lucide-react"
import { toast } from "sonner"
import { SafeImage } from "@/components/shared/safe-image"
import { uploadImageAction } from "@/lib/actions/user"
import { IMAGE_TYPES, MAX_IMAGE_SIZE } from "@/lib/constants"
import { cn } from "@/lib/utils"

// Uploads one image to Cloudinary (through the API) and returns its URL.
export function ImageUpload({
  value,
  onChange,
  folder,
  label = "Upload image",
  invalid,
  className,
  onUploadingChange,
}: {
  value?: string
  onChange: (url: string) => void
  folder: "categories" | "profiles" | "waste" | "proofs"
  label?: string
  invalid?: boolean
  className?: string
  onUploadingChange?: (uploading: boolean) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const handleFile = async (file?: File) => {
    if (!file) return
    // check type and size before sending anything
    if (!IMAGE_TYPES.includes(file.type)) return toast.error("Only JPG, PNG or WEBP images are allowed")
    if (file.size > MAX_IMAGE_SIZE) return toast.error("Image must be 2 MB or smaller")

    setUploading(true)
    onUploadingChange?.(true)
    const form = new FormData()
    form.append("image", file)
    form.append("folder", folder)
    const res = await uploadImageAction(form)
    setUploading(false)
    onUploadingChange?.(false)
    if (inputRef.current) inputRef.current.value = ""

    if (!res.ok || !res.data) return toast.error(res.message || "Upload failed")
    onChange(res.data.url)
    toast.success("Image uploaded")
  }

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div
        className={cn(
          "relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl border-2 border-dashed bg-muted/50",
          invalid && "border-destructive"
        )}
      >
        {uploading ? (
          <Loader2 className="size-6 animate-spin text-primary" />
        ) : value ? (
          <>
            <SafeImage src={value} alt="Uploaded image" className="size-full" />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute top-1 right-1 grid size-6 cursor-pointer place-items-center rounded-full bg-black/60 text-white"
              aria-label="Remove image"
            >
              <X className="size-3.5" />
            </button>
          </>
        ) : (
          <ImagePlus className="size-7 text-muted-foreground" />
        )}
      </div>
      <div className="space-y-1">
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="cursor-pointer rounded-lg border-2 border-primary/20 px-3 py-1.5 text-sm font-semibold transition hover:border-primary/50 hover:bg-primary/5 disabled:opacity-60"
        >
          {uploading ? "Uploading..." : value ? "Change image" : label}
        </button>
        <p className="text-xs text-muted-foreground">JPG, PNG or WEBP, up to 2 MB</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  )
}
