import { useEffect, useRef, useState } from 'react'

export type CameraState = 'off' | 'pending' | 'on' | 'denied' | 'unsupported' | 'error'

// 摄像头照镜：getUserMedia → 水平镜像绘入 512×512 画布；离页/关闭释放
export function useCamera() {
  const [state, setState] = useState<CameraState>('off')
  const [frames, setFrames] = useState(0)
  const [errorName, setErrorName] = useState('')
  const video = useRef<HTMLVideoElement | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const canvas = useRef<HTMLCanvasElement | null>(null)
  const raf = useRef(0)
  const last = useRef(0)
  const count = useRef(0)

  function ensure() {
    if (!video.current) {
      const v = document.createElement('video')
      v.muted = true
      v.autoplay = true
      v.setAttribute('playsinline', 'true')
      v.setAttribute('webkit-playsinline', 'true')
      v.setAttribute('aria-hidden', 'true')
      // 挂进 DOM：部分浏览器对未挂载的 video 不产帧（挂载但移到屏幕外、保留正常尺寸）
      v.style.position = 'fixed'
      v.style.left = '-99999px'
      v.style.top = '0'
      v.style.width = '320px'
      v.style.height = '240px'
      v.style.pointerEvents = 'none'
      document.body.appendChild(v)
      video.current = v
    }
    if (!canvas.current) {
      const c = document.createElement('canvas')
      c.width = 512
      c.height = 512
      canvas.current = c
    }
  }

  function stop() {
    if (raf.current) cancelAnimationFrame(raf.current)
    raf.current = 0
    if (stream.current) stream.current.getTracks().forEach((t) => t.stop())
    stream.current = null
    if (video.current) video.current.srcObject = null
    count.current = 0
    setFrames(0)
    setState('off')
  }

  async function request(): Promise<MediaStream> {
    const want = { video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false } as const
    try {
      return await navigator.mediaDevices.getUserMedia(want)
    } catch (e) {
      const name = (e as { name?: string })?.name ?? ''
      // 桌面摄像头常不支持 facingMode:'user' 约束 → 去掉约束回退默认设备
      if (name === 'OverconstrainedError' || name === 'ConstraintNotSatisfiedError') {
        return await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      }
      throw e
    }
  }

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) {
      setErrorName(!window.isSecureContext ? 'InsecureContext' : 'NoGetUserMedia')
      setState('unsupported')
      return
    }
    if (state === 'on' || state === 'pending') return
    ensure()
    setErrorName('')
    setState('pending')
    try {
      const media = await request()
      stream.current = media
      const v = video.current!
      v.srcObject = media
      await v.play().catch(async () => {
        // 偶发自动播放被拦：稍后再试一次
        await new Promise((r) => setTimeout(r, 150))
        await v.play().catch(() => {})
      })
      setState('on')
      count.current = 0
      const loop = (t: number) => {
        if (!stream.current) return
        if (t - last.current >= 66) {
          last.current = t
          const c = canvas.current!
          const ctx = c.getContext('2d')!
          ctx.clearRect(0, 0, c.width, c.height)
          const rr = c.width / 2 - 16
          // 画面裁成圆形（与磨镜镜面同半径），避免铜镜边缘多出一圈方形画面
          ctx.save()
          ctx.beginPath(); ctx.arc(c.width / 2, c.height / 2, rr, 0, Math.PI * 2); ctx.clip()
          ctx.translate(c.width, 0)
          ctx.scale(-1, 1)
          if (v.videoWidth && v.videoHeight) {
            const s = Math.max(c.width / v.videoWidth, c.height / v.videoHeight)
            const w = v.videoWidth * s
            const h = v.videoHeight * s
            ctx.drawImage(v, (c.width - w) / 2, (c.height - h) / 2, w, h)
          }
          ctx.restore()
          // 古代铜镜：给照出的画面叠一层青铜暖黄调（泛黄，限制在圆内）
          ctx.save()
          ctx.beginPath(); ctx.arc(c.width / 2, c.height / 2, rr, 0, Math.PI * 2); ctx.clip()
          ctx.globalCompositeOperation = 'color'
          ctx.globalAlpha = 0.82
          ctx.fillStyle = '#c9a24e'
          ctx.fillRect(0, 0, c.width, c.height)
          ctx.restore()
          count.current += 1
          setFrames(count.current)
        }
        raf.current = requestAnimationFrame(loop)
      }
      raf.current = requestAnimationFrame(loop)
    } catch (e) {
      const name = (e as { name?: string })?.name ?? ''
      setErrorName(name || 'Unknown')
      setState(name === 'NotAllowedError' || name === 'NotFoundError' ? 'denied' : 'error')
    }
  }

  useEffect(() => () => stop(), []) // eslint-disable-line react-hooks/exhaustive-deps

  return {
    state,
    frames,
    errorName,
    canvas: canvas.current,
    videoW: video.current?.videoWidth ?? 0,
    secure: typeof window !== 'undefined' ? window.isSecureContext : false,
    hasGum: typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia,
    start,
    stop,
  }
}