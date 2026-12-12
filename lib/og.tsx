import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const OG_SIZE = { width: 1200, height: 630 }

export const OG_CONTENT_TYPE = "image/png"

const BACKGROUND = "#120716"
const FOREGROUND = "#F3E6F5"
const MUTED = "#A99CBB"
const LIME = "#CAFE54"

function loadFont(file: string) {
  return readFile(join(process.cwd(), "assets/fonts", file))
}

const fonts = Promise.all([
  loadFont("Geist-Regular.ttf"),
  loadFont("HostGrotesk-Bold.ttf"),
]).then(([regular, heading]) => [
  {
    name: "Geist",
    data: regular,
    weight: 400 as const,
    style: "normal" as const,
  },
  {
    name: "Host Grotesk",
    data: heading,
    weight: 700 as const,
    style: "normal" as const,
  },
])

/** Logotipo: tres capas apiladas, igual que en la cabecera del sitio. */
function StackGlyph() {
  const bar = (width: number, height: number, color: string) => (
    <div
      style={{
        display: "flex",
        width,
        height,
        borderRadius: 999,
        background: color,
      }}
    />
  )

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 5,
      }}
    >
      {bar(20, 8, "#C9B3F0")}
      {bar(32, 8, LIME)}
      {bar(40, 10, LIME)}
    </div>
  )
}

export async function ogImage({
  label,
  title,
  subtitle,
  footer,
  titleSize = 104,
}: {
  label: string
  title: string
  subtitle: string
  footer: string
  titleSize?: number
}): Promise<ImageResponse> {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: `radial-gradient(900px 520px at 85% 0%, rgba(120, 50, 200, 0.45), transparent 70%), ${BACKGROUND}`,
        color: FOREGROUND,
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <StackGlyph />
        <div
          style={{ display: "flex", fontFamily: "Host Grotesk", fontSize: 40 }}
        >
          stackly
        </div>
        <div
          style={{ display: "flex", marginLeft: 20, fontSize: 26, color: LIME }}
        >
          {label}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontFamily: "Host Grotesk",
            fontSize: titleSize,
            letterSpacing: -3,
            lineHeight: 1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            maxWidth: 940,
            fontSize: 36,
            color: MUTED,
            lineHeight: 1.3,
          }}
        >
          {subtitle}
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 26, color: MUTED }}>
        {footer}
      </div>
    </div>,
    { ...OG_SIZE, fonts: await fonts }
  )
}
