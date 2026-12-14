import { useEffect, useRef, useState } from 'react'
import { makeRenderer, type Camera } from '../majiayao/render'
import { useSurfaceDrag } from '../useSurfaceDrag'
import { plateMesh } from './plateModel'

function blankAtlas(): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 512
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#f4f1e8'
  ctx.fillRect(0, 0, 512, 512)
  ctx.beginPath()
  ctx.arc(256, 256, 246, 0, Math.PI * 2)
  ctx.fillStyle = '#fbf8f0'
  ctx.fill()
  return c
}

// 可旋转 3D 瓷盘；seq 每次“入窑”自增 → 换新画布重建渲染器（避免同画布二次 getContext 失败）
export default function PlateViewer({ atlas, seq = 0 }: { atlas?: HTMLCanvasElement | null; seq?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cam = useRef<Camera>({ center: [0, 0, 0], yaw: 0.35, pitch: 0.62, scale: 0.52 })
  const drawRef = useRef<() => void>(() => {})
  const last = useRef([0, 0])
  const [err, setErr] = useState('')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const texture = atlas ?? blankAtlas()
    let renderer: ReturnType<typeof makeRenderer> | undefined
    try {
      renderer = makeRenderer(canvas, texture, plateMesh())
    } catch {
      setErr('三维渲染不可用（可刷新重试）')
      return
    }
    const draw = () => {
      if (!canvas.clientWidth || !canvas.clientHeight) return
      const density = Math.min(window.devicePixelRatio || 1, renderer?.mode === 'software' ? 1 : 1.6)
      const w = Math.round(canvas.clientWidth * density)
      const h = Math.round(canvas.clientHeight * density)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      renderer?.draw({ camera: cam.current, parts: [{ ids: [0] }] })
    }
    canvas.dataset.renderer = renderer.mode
    drawRef.current = draw
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(canvas)
    return () => {
      ro.disconnect()
      drawRef.current = () => {}
      renderer?.dispose()
    }
  }, [atlas, seq])

  const drag = useSurfaceDrag<HTMLCanvasElement>(
    (e) => {
      last.current = [e.clientX, e.clientY]
      e.currentTarget.focus({ preventScroll: true })
      return true
    },
    (e) => {
      const dx = e.clientX - last.current[0]
      const dy = e.clientY - last.current[1]
      last.current = [e.clientX, e.clientY]
      cam.current.yaw += dx * 0.009
      cam.current.pitch = Math.max(-0.4, Math.min(1.35, cam.current.pitch + dy * 0.008))
      drawRef.current()
    },
    () => {},
  )

  return (
    <div className="lz-3d">
      {err && <p role="alert">{err}</p>}
      <canvas
        key={seq}
        ref={canvasRef}
        className="lz-cong-canvas"
        data-testid="blue-white-plate-3d"
        tabIndex={0}
        aria-label="可拖动旋转、滚轮缩放的青花瓷盘三维"
        {...drag}
        onWheel={(e) => {
          e.preventDefault()
          cam.current.scale = Math.max(0.3, Math.min(1.1, cam.current.scale * (1 - Math.max(-200, Math.min(200, e.deltaY)) * 0.0012)))
          drawRef.current()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') cam.current.yaw -= 0.14
          else if (e.key === 'ArrowRight') cam.current.yaw += 0.14
          else return
          e.preventDefault()
          drawRef.current()
        }}
      />
    </div>
  )
}