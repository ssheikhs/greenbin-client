"use client"

// last-resort error page when the root layout itself fails
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, background: "#f6faf3", color: "#1d3329" }}>
        <div style={{ textAlign: "center", padding: 24 }}>
          <p style={{ fontSize: 96, fontWeight: 800, margin: 0, color: "#1f7a4f33" }}>500</p>
          <h1 style={{ fontSize: 28, margin: "0 0 12px" }}>GreenBin is having trouble</h1>
          <p style={{ color: "#5b6f66" }}>Please refresh the page or try again in a moment.</p>
          <button onClick={reset} style={{ marginTop: 20, padding: "12px 22px", borderRadius: 12, border: 0, background: "#1f7a4f", color: "white", fontWeight: 700, cursor: "pointer" }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
