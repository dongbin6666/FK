import { useEffect, useRef, useState } from 'react'

// 玩法 A「磨镜」：镜面蒙着一层暗锈，按住拖拽擦除 → 镜面变亮；擦满后“镜成”
const SIZE = 512
const C = SIZE / 2
const R = 240
const CLEAR_NEED = 0.55

export default function PolishGame({ onFinish, onChange }: { onFinish: (c: HTMLCanvasElement) => void; onChange?: (c: HTMLCanvasElement, mask: HTMLCanvasElement) => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const base = useRef<HTMLCanvasElement | null>(null)
  const overlay = useRef<HTMLCanvasElement | null>(null)
  const [painting, setPainting] = useState(false)
  const [cleared, setCleared] = useState(0)
  const done = cleared >= CLEAR_NEED

  function makeBase() {
    const c = document.createElement('canvas')
    c.width = SIZE; c.height = SIZE
    const ctx = c.getContext('2d')!
    const g = ctx.createRadialGradient(C, C - 40, 20, C, C, R)
    g.addColorStop(0, '#f4e3a6')
    g.addColorStop(0.55, '#d9b968')
    g.addColorStop(1, '#9a7a34')
    ctx.fillStyle = g
    ctx.beginPath(); ctx.arc(C, C, R, 0, Math.PI * 2); ctx.fill()
    // 一点高光
    ctx.save()
    ctx.globalAlpha = 0.5
    ctx.fillStyle = '#ffffff'
    ctx.beginPath(); ctx.ellipse(C - 70, C - 80, 44, 26, -0.5, 0, Math.PI * 2); ctx.fill()
    ctx.restore()
    return c
  }
  function makeOverlay() {
    const c = document.createElement('canvas')
    c.width = SIZE; c.height = SIZE
    const ctx = c.getContext('2d')!
    // 不透明深锈层：没擦到的区域就是暗锈（不透出底下亮金），只有擦掉处才露亮面
    ctx.fillStyle = '#3d4436'
    ctx.beginPath(); ctx.arc(C, C, R, 0, Math.PI * 2); ctx.fill()
    // 锈斑肌理
    for (let i = 0; i < 160; i++) {
      const a = Math.random() * Math.PI * 2
      const rr = Math.sqrt(Math.random()) * (R - 6)
      ctx.fillStyle = ['#4a5340', '#3a3226', '#556049'][i % 3]
      ctx.globalAlpha = 0.55
      ctx.beginPath(); ctx.arc(C + Math.cos(a) * rr, C + Math.sin(a) * rr, 3 + Math.random() * 6, 0, Math.PI * 2); ctx.fill()
    }
    ctx.globalAlpha = 1
    return c
  }

  function composite() {
    const cv = ref.current
    if (!cv || !base.current || !overlay.current) return
    const ctx = cv.getContext('2d')!
    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.drawImage(base.current, 0, 0)
    ctx.drawImage(overlay.current, 0, 0)
    onChange?.(cv, overlay.current)
  }
  function reset() {
    base.current = makeBase()
    overlay.current = makeOverlay()
    setCleared(0)
    composite()
  }
  useEffect(() => { reset() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // 统计镜面圆内已擦净面积占比（按透明度采样，步长 4px）
  function coverage() {
    const ov = overlay.current
    if (!ov) return 0
    const img = ov.getContext('2d')!.getImageData(0, 0, SIZE, SIZE).data
    let total = 0, clear = 0
    for (let y = 0; y < SIZE; y += 4) {
      for (let x = 0; x < SIZE; x += 4) {
        const dx = x - C, dy = y - C
        if (dx * dx + dy * dy > R * R) continue
        total++
        if (img[(y * SIZE + x) * 4 + 3] < 20) clear++
      }
    }
    return total ? clear / total : 0
  }

  function polishAt(clientX: number, clientY: number) {
    const cv = ref.current
    const ov = overlay.current
    if (!cv || !ov) return
    const rect = cv.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * SIZE
    const y = ((clientY - rect.top) / rect.height) * SIZE
    if (Math.hypot(x - C, y - C) > R) return
    const octx = ov.getContext('2d')!
    octx.save()
    octx.globalCompositeOperation = 'destination-out'
    octx.beginPath(); octx.arc(x, y, 30, 0, Math.PI * 2); octx.fill()
    octx.restore()
    composite()
    setCleared(coverage())
  }

  return (
    <section className="lz-craft" aria-label="磨镜玩法" data-testid="bm-polish">
      <div className="lz-craft-head">
        <div>
          <span className="lz-kicker">玩法 A</span>
          <h2>磨镜</h2>
          <p className="lz-sub">铜镜蒙着一层暗锈。按住镜面来回拖拽打磨，把它擦亮；擦到足够亮时点“镜成”，下方 3D 镜面就用擦亮的效果显示。</p>
        </div>
        <span className="lz-shape-progress">{done ? '已擦亮' : `已擦亮 ${Math.round(cleared * 100)}%`}</span>
      </div>

      <div className="bw-paint-stage">
        <canvas
          ref={ref} width={SIZE} height={SIZE} className="bw-paint-canvas" data-testid="bm-polish-canvas"
          onPointerDown={(e) => { setPainting(true); e.currentTarget.setPointerCapture(e.pointerId); polishAt(e.clientX, e.clientY) }}
          onPointerMove={(e) => { if (painting) polishAt(e.clientX, e.clientY) }}
          onPointerUp={() => setPainting(false)}
          onPointerLeave={() => setPainting(false)}
        />
      </div>

      <div className="bw-paint-actions">
        <button className="lz-outline" onClick={reset}>重新蒙锈</button>
        <button className="lz-primary" disabled={!done} onClick={() => { const cv = ref.current; if (cv) onFinish(cv) }}>
          镜成 · 看 3D 铜镜
        </button>
      </div>
      {!done && <p className="lz-shape-hint">继续打磨：已擦亮 {Math.round(cleared * 100)}%，擦到 {Math.round(CLEAR_NEED * 100)}% 以上即可「镜成」。</p>}
    </section>
  )
}