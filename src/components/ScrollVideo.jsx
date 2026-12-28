import { useEffect, useRef, useState } from 'react'

const MAX_CONCURRENT_LOADS = 12
const SCROLL_EASING = 0.25

function frameSource(folder, index, prefix, extension) {
  const cleanFolder = folder.replace(/^\/+|\/+$/g, '')
  const frameNumber = String(index + 1).padStart(4, '0')
  return `/${cleanFolder}/${prefix}${frameNumber}.${extension}`
}

function buildLoadOrder(totalFrames) {
  const order = new Set()
  for (const step of [8, 4, 2, 1]) {
    for (let index = 0; index < totalFrames; index += step) order.add(index)
    order.add(totalFrames - 1)
  }
  return [...order]
}

export default function ScrollVideo({
  folder,
  totalFrames,
  children,
  className = '',
  scrollDuration = 2.2,
  fit = 'contain',
  focusX = 0.5, // horizontal part of the frame to keep in view when 'cover' crops it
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
    let animationFrame = 0
    let targetFrame = 0
    let currentFrame = 0
    let lastDrawnFrame = -1
    let activeLoads = 0
    let loadingStarted = false
    let nearbyObserver
    let resizeObserver
    const frames = new Array(totalFrames).fill(null)
    const loading = new Set()
    // Every 8th frame loads first, then the gaps are filled in, so the whole
    // scroll range can move early even on a slow connection.
    const pending = buildLoadOrder(prefersReducedMotion ? 1 : totalFrames)

    function findNearestLoadedFrame(index) {
      for (let offset = 0; offset < totalFrames; offset += 1) {
        if (frames[index - offset]) return index - offset
        if (frames[index + offset]) return index + offset
      }
      return -1
    }

    function drawFrame(index) {
      const image = frames[index]
      if (!image || !canvas.width || !canvas.height || index === lastDrawnFrame) return

      context.fillStyle = background
      context.fillRect(0, 0, canvas.width, canvas.height)

      const scaleX = canvas.width / image.naturalWidth
      const scaleY = canvas.height / image.naturalHeight
      const scale = fit === 'cover' ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY)
      const width = image.naturalWidth * scale
      const height = image.naturalHeight * scale
      context.drawImage(image, (canvas.width - width) * focusX, (canvas.height - height) / 2, width, height)
      lastDrawnFrame = index
    }

    // Ease towards the scroll position, so a mouse wheel step plays the frames
    // in between instead of jumping over them.
    function render() {
      animationFrame = 0
      if (!active) return

      const distance = targetFrame - currentFrame
      currentFrame = Math.abs(distance) < 0.5 ? targetFrame : currentFrame + distance * SCROLL_EASING
      drawFrame(findNearestLoadedFrame(Math.round(currentFrame)))
      if (currentFrame !== targetFrame) scheduleRender()
    }

    function scheduleRender() {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(render)
    }

    function loadFrames() {
      while (active && activeLoads < MAX_CONCURRENT_LOADS && pending.length > 0) {
        const index = pending.shift()
        const image = new Image()
        image.decoding = 'async'
        loading.add(image)
        activeLoads += 1

        image.onload = () => {
          loading.delete(image)
          activeLoads -= 1
          if (!active) return
          frames[index] = image
          setStatus('ready')
          scheduleRender()
          loadFrames()
        }

        image.onerror = () => {
          loading.delete(image)
          activeLoads -= 1
          if (!active) return
          // One missing frame is covered by its neighbour. Report it only when nothing loaded.
          if (activeLoads === 0 && pending.length === 0 && findNearestLoadedFrame(0) === -1) {
            const failedPath = frameSource(folder, index, framePrefix, extension)
            setErrorMessage(`Could not load ${failedPath}. Restore the frame assets and run npm run frames.`)
            setStatus('error')
          }
          loadFrames()
        }

        image.src = frameSource(folder, index, framePrefix, extension)
      }
    }

    function startLoading() {
      if (loadingStarted) return
      loadingStarted = true
      nearbyObserver?.disconnect()
      loadFrames()
    }

    function updateScrollProgress() {
      if (!active || prefersReducedMotion) return

      const scrollDistance = Math.max(0, section.offsetHeight - window.innerHeight)
      const progress = scrollDistance > 0
        ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / scrollDistance))
        : 0
      targetFrame = Math.round(progress * (totalFrames - 1))
      scheduleRender()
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
      scheduleRender()
    }

    resizeCanvas()
    updateScrollProgress()
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', resizeCanvas, { passive: true })

    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resizeCanvas)
      resizeObserver.observe(canvas)
    }

    // Start loading about three screens before the section comes into view.
    if ('IntersectionObserver' in window) {
      nearbyObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) startLoading()
      }, { rootMargin: '300% 0px' })
      nearbyObserver.observe(section)
    } else {
      startLoading()
    }

    return () => {
      active = false
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', resizeCanvas)
      resizeObserver?.disconnect()
      nearbyObserver?.disconnect()
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
      loading.forEach((image) => {
        image.onload = null
        image.onerror = null
        image.src = ''
      })
      loading.clear()
    }
  }, [background, extension, fit, focusX, folder, framePrefix, prefersReducedMotion, totalFrames])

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
