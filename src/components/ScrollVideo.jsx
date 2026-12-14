import { useEffect, useRef, useState } from 'react'

const MAX_CACHED_FRAMES = 10
const MAX_CONCURRENT_LOADS = 3

function frameSource(folder, index, prefix, extension) {
  const cleanFolder = folder.replace(/^\/+|\/+$/g, '')
  const frameNumber = String(index + 1).padStart(4, '0')
  return `/${cleanFolder}/${prefix}${frameNumber}.${extension}`
}

export default function ScrollVideo({
  folder,
  totalFrames,
  children,
  className = '',
  scrollDuration = 2.2,
  fit = 'contain',
  background = '#171a18',
  ariaLabel = 'Scroll-controlled fragrance film',
  framePrefix = 'frame_',
  extension = 'webp',
}) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState('')
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setPrefersReducedMotion(preference.matches)
    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    setStatus('loading')
    setErrorMessage('')

    if (!folder || !Number.isInteger(totalFrames) || totalFrames < 1) {
      setStatus('error')
      setErrorMessage('This frame sequence has an invalid folder or frame count.')
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      setStatus('error')
      setErrorMessage('Canvas is unavailable in this browser. Try a current browser to view this film.')
      return
    }

    let active = true
    let scrollAnimationFrame = 0
    let drawAnimationFrame = 0
    let targetFrame = 0
    let scrollDirection = 1
    let lastDrawnFrame = -1
    let activeLoads = 0
    const cache = new Map()
    const loading = new Map()
    const queue = new Set()
    let resizeObserver

    function getCachedFrame(index) {
      const image = cache.get(index)
      if (!image) return null
      cache.delete(index)
      cache.set(index, image)
      return image
    }

    function drawFrame(index) {
      const image = getCachedFrame(index)
      if (!active || !image || !canvas.width || !canvas.height || index === lastDrawnFrame) return

      context.fillStyle = background
      context.fillRect(0, 0, canvas.width, canvas.height)

      const scaleX = canvas.width / image.naturalWidth
      const scaleY = canvas.height / image.naturalHeight
      const scale = fit === 'cover' ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY)
      const width = image.naturalWidth * scale
      const height = image.naturalHeight * scale
      context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height)
      lastDrawnFrame = index
    }

    function scheduleDraw() {
      if (drawAnimationFrame) return
      drawAnimationFrame = window.requestAnimationFrame(() => {
        drawAnimationFrame = 0
        drawFrame(targetFrame)
      })
    }

    function trimCache() {
      while (cache.size > MAX_CACHED_FRAMES) {
        const oldestFrame = [...cache.keys()].find((index) => index !== targetFrame)
        if (oldestFrame === undefined) break
        cache.delete(oldestFrame)
      }
    }

    function pumpLoads() {
      while (active && activeLoads < MAX_CONCURRENT_LOADS && queue.size > 0) {
        const nextFrame = [...queue]
          .filter((index) => !cache.has(index) && !loading.has(index))
          .sort((a, b) => Math.abs(a - targetFrame) - Math.abs(b - targetFrame))[0]

        if (nextFrame === undefined) {
          queue.clear()
          return
        }

        queue.delete(nextFrame)
        const image = new Image()
        image.decoding = 'async'
        loading.set(nextFrame, image)
        activeLoads += 1

        image.onload = () => {
          loading.delete(nextFrame)
          activeLoads -= 1
          if (!active) return

          cache.set(nextFrame, image)
          trimCache()
          if (nextFrame === 0) setStatus('ready')
          if (nextFrame === targetFrame) {
            setErrorMessage('')
            scheduleDraw()
          }
          pumpLoads()
        }

        image.onerror = () => {
          loading.delete(nextFrame)
          activeLoads -= 1
          if (!active) return
          if (nextFrame === targetFrame || (nextFrame === 0 && !cache.has(0))) {
            const failedPath = frameSource(folder, nextFrame, framePrefix, extension)
            setErrorMessage(`Could not load ${failedPath}. Restore the frame assets and run npm run frames.`)
            if (nextFrame === 0 && !cache.has(0)) setStatus('error')
          }
          pumpLoads()
        }

        image.src = frameSource(folder, nextFrame, framePrefix, extension)
      }
    }

    function requestNearbyFrames(index, direction) {
      targetFrame = index
      if (cache.has(index)) scheduleDraw()

      for (const queuedFrame of queue) {
        if (Math.abs(queuedFrame - index) > 4) queue.delete(queuedFrame)
      }

      const candidates = [
        index,
        index + direction,
        index - direction,
        index + direction * 2,
        index - direction * 2,
        index + direction * 3,
      ]
      candidates.forEach((frame) => {
        if (frame >= 0 && frame < totalFrames && !cache.has(frame) && !loading.has(frame)) {
          queue.add(frame)
        }
      })
      pumpLoads()
    }

    function updateScrollProgress() {
      if (!active) return
      if (prefersReducedMotion) {
        requestNearbyFrames(0, 1)
        return
      }

      const rect = section.getBoundingClientRect()
      const scrollDistance = Math.max(0, section.offsetHeight - window.innerHeight)
      const progress = scrollDistance > 0
        ? Math.min(1, Math.max(0, -rect.top / scrollDistance))
        : 0
      const nextFrame = Math.min(totalFrames - 1, Math.floor(progress * (totalFrames - 1)))

      if (nextFrame !== targetFrame) {
        scrollDirection = Math.sign(nextFrame - targetFrame) || scrollDirection
        requestNearbyFrames(nextFrame, scrollDirection)
      } else if (!cache.has(nextFrame) && !loading.has(nextFrame)) {
        requestNearbyFrames(nextFrame, scrollDirection)
      }
    }

    function scheduleScrollUpdate() {
      if (scrollAnimationFrame) return
      scrollAnimationFrame = window.requestAnimationFrame(() => {
        scrollAnimationFrame = 0
        updateScrollProgress()
      })
    }

    function resizeCanvas() {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = Math.max(1, Math.round(bounds.width * pixelRatio))
      const height = Math.max(1, Math.round(bounds.height * pixelRatio))
      if (canvas.width === width && canvas.height === height) return
      canvas.width = width
      canvas.height = height
      lastDrawnFrame = -1
      scheduleDraw()
    }

    resizeCanvas()
    requestNearbyFrames(0, 1)
    updateScrollProgress()
    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true })
    window.addEventListener('resize', resizeCanvas, { passive: true })

    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resizeCanvas)
      resizeObserver.observe(canvas)
    }

    return () => {
      active = false
      window.removeEventListener('scroll', scheduleScrollUpdate)
      window.removeEventListener('resize', resizeCanvas)
      resizeObserver?.disconnect()
      if (scrollAnimationFrame) window.cancelAnimationFrame(scrollAnimationFrame)
      if (drawAnimationFrame) window.cancelAnimationFrame(drawAnimationFrame)
      loading.forEach((image) => {
        image.onload = null
        image.onerror = null
        image.src = ''
      })
      loading.clear()
      cache.clear()
      queue.clear()
    }
  }, [background, extension, fit, folder, framePrefix, prefersReducedMotion, totalFrames])

  const sectionHeight = prefersReducedMotion ? '100vh' : `${Math.max(1.05, scrollDuration) * 100}vh`

  return (
    <section
      ref={sectionRef}
      className={`scroll-video-section${className ? ` ${className}` : ''}`}
      style={{ height: sectionHeight, '--scroll-video-background': background }}
      aria-label={ariaLabel}
    >
      <div className="scroll-video-sticky">
        <canvas ref={canvasRef} className="scroll-video-canvas" role="img" aria-label={ariaLabel} />
        {children && <div className="scroll-video-content">{children}</div>}
        {status === 'loading' && (
          <p className="scroll-video-status" role="status">Preparing the film…</p>
        )}
        {errorMessage && (
          <p className="scroll-video-error" role="alert">{errorMessage}</p>
        )}
      </div>
    </section>
  )
}
