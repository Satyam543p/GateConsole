import { useMemo } from "react"
import { cn } from "@/lib/utils"

export function DiagramRenderer({ url, className }: { url?: string; className?: string }) {
  const svgContent = useMemo(() => {
    if (!url) return null
    if (url.trim().startsWith("<svg")) {
      return url
    }
    if (url.startsWith("data:image/svg+xml;base64,")) {
      try {
        const base64 = url.replace("data:image/svg+xml;base64,", "")
        return typeof window !== 'undefined' 
          ? decodeURIComponent(escape(window.atob(base64)))
          : Buffer.from(base64, "base64").toString("utf-8")
      } catch (e) {
        console.error("Failed to decode SVG", e)
        return null
      }
    }
    return null
  }, [url])

  if (!url) return null

  if (svgContent) {
    return (
      <div 
        className={cn(
          "w-full overflow-x-auto flex justify-center my-4 [&>svg]:max-w-full [&>svg]:sm:max-w-[420px] [&>svg]:max-h-[240px] [&>svg]:w-auto [&>svg]:h-auto [&>svg]:mx-auto [&>svg]:block [&>svg]:rounded-xl [&>svg]:border [&>svg]:border-border/40 [&>svg]:shadow-sm", 
          className
        )}
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
    )
  }

  return (
    <div className={cn("w-full overflow-x-auto flex justify-center my-4", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt="Diagram" className="max-w-full sm:max-w-[420px] max-h-[240px] h-auto rounded-xl border border-border/40 shadow-sm" />
    </div>
  )
}

function isSvgDiagram(code?: string): boolean {
  if (!code) return false
  const c = code.trim()
  return (
    (c.startsWith("<svg") && c.includes("</svg>") && c.length < 50_000) ||
    c.startsWith("data:image/svg+xml")
  )
}

/**
 * Renders question media (`imageUrl` and/or `code`), treating self-contained
 * SVG payloads in `code` as visual diagrams rather than raw XML text.
 */
export function QuestionMedia({
  imageUrl,
  code,
  className,
}: {
  imageUrl?: string
  code?: string
  className?: string
}) {
  if (!imageUrl && !code) return null

  return (
    <div className={className}>
      {imageUrl && (
        <div className="diagram-surface my-2 border-3 border-border rounded-xl bg-white p-4 shadow-neo-sm overflow-hidden flex justify-center">
          <DiagramRenderer url={imageUrl} className="my-0" />
        </div>
      )}
      {code &&
        (isSvgDiagram(code) ? (
          <div className="diagram-surface my-2 border-3 border-border rounded-xl bg-white p-4 shadow-neo-sm overflow-hidden flex justify-center">
            <DiagramRenderer url={code.trim()} className="my-0" />
          </div>
        ) : (
          <pre className="overflow-x-auto border-3 border-border rounded-xl bg-[#1F2937] p-5 font-mono text-[11px] sm:text-[13px] leading-relaxed text-white shadow-neo-sm custom-scrollbar">
            {code}
          </pre>
        ))}
    </div>
  )
}
