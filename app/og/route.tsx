import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export async function GET(request: Request) {
  const title = new URL(request.url).searchParams.get('title') || 'Ethan Tan'
  const portrait = await readFile(join(process.cwd(), 'public/ethan-portrait-white.png'))
  return new ImageResponse(
    <div style={{ display: 'flex', alignItems: 'center', width: '100%', height: '100%', padding: '0 96px', background: '#fffbf5', color: '#281e32' }}>
      <img src={`data:image/png;base64,${portrait.toString('base64')}`} width="330" height="400" alt="" style={{ objectFit: 'cover', borderRadius: 28 }} />
      <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 80 }}>
        <div style={{ fontSize: 94, fontWeight: 700, letterSpacing: -3 }}>{title}</div>
        <div style={{ fontSize: 40, color: '#504658', marginTop: 18 }}>Software Engineer</div>
      </div>
    </div>,
    { width: 1200, height: 630 }
  )
}
