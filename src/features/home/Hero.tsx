import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import './Hero.css'

const capabilities = [
  'Business Websites',
  'E-commerce',
  'Custom Applications',
  'SaaS & Digital Products',
]

const ART_WIDTH = 520
const ART_HEIGHT = 410

// These values follow the pulse-map supplied for the mechanical A.
// speed controls travel rate; offset staggers the two light routes.
const ROUTES = [
  { speed: 0.34, offset: 0 },
  { speed: 0.42, offset: 0.55 },
]
const CYCLE = 1.6
const TAIL = 0.13

type PulseCanvases = {
  dim: HTMLCanvasElement | null
  glow: HTMLCanvasElement | null
  core: HTMLCanvasElement | null
}

function MechanicalAPulse({ reducedMotion }: { reducedMotion: boolean }) {
  const dimRef = useRef<HTMLCanvasElement>(null)
  const glowRef = useRef<HTMLCanvasElement>(null)
  const coreRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvases: PulseCanvases = {
      dim: dimRef.current,
      glow: glowRef.current,
      core: coreRef.current,
    }

    if (!canvases.dim || !canvases.glow || !canvases.core) return

    const dimContext = canvases.dim.getContext('2d')
    const glowContext = canvases.glow.getContext('2d')
    const coreContext = canvases.core.getContext('2d')

    if (!dimContext || !glowContext || !coreContext) return

    const mapImage = new Image()
    let animationFrame = 0
    let cancelled = false

    const clearCanvases = () => {
      dimContext.clearRect(0, 0, ART_WIDTH, ART_HEIGHT)
      glowContext.clearRect(0, 0, ART_WIDTH, ART_HEIGHT)
      coreContext.clearRect(0, 0, ART_WIDTH, ART_HEIGHT)
    }

    mapImage.onload = () => {
      if (cancelled) return

      const mapCanvas = document.createElement('canvas')
      mapCanvas.width = ART_WIDTH
      mapCanvas.height = ART_HEIGHT

      const mapContext = mapCanvas.getContext('2d', { willReadFrequently: true })
      if (!mapContext) return

      mapContext.drawImage(mapImage, 0, 0, ART_WIDTH, ART_HEIGHT)

      let mapPixels: Uint8ClampedArray
      try {
        mapPixels = mapContext.getImageData(0, 0, ART_WIDTH, ART_HEIGHT).data
      } catch {
        // If the pulse map cannot be read, leave the original illuminated image intact.
        return
      }

      // The pulse map encodes route progress in red, route number in green,
      // and the LED mask/opacity in blue.
      const positions: number[] = []
      const progress: number[] = []
      const route: number[] = []
      const alpha: number[] = []

      for (let pixel = 0; pixel < ART_WIDTH * ART_HEIGHT; pixel += 1) {
        const offset = pixel * 4
        const mask = mapPixels[offset + 2]

        if (mask > 8) {
          positions.push(offset)
          progress.push(mapPixels[offset] / 255)
          route.push(mapPixels[offset + 1] > 127 ? 1 : 0)
          alpha.push(mask / 255)
        }
      }

      const dimImage = dimContext.createImageData(ART_WIDTH, ART_HEIGHT)
      const glowImage = glowContext.createImageData(ART_WIDTH, ART_HEIGHT)
      const coreImage = coreContext.createImageData(ART_WIDTH, ART_HEIGHT)

      const renderFrame = (time: number) => {
        dimImage.data.fill(0)
        glowImage.data.fill(0)
        coreImage.data.fill(0)

        const heads = ROUTES.map(
          (item) => ((time * item.speed + item.offset) % CYCLE) - 0.1,
        )

        for (let index = 0; index < positions.length; index += 1) {
          const distance = heads[route[index]] - progress[index]
          const intensity = Math.min(
            1,
            distance >= 0
              ? Math.exp(-distance / TAIL)
              : Math.exp(distance / 0.018),
          )

          const pixel = positions[index]
          const opacity = alpha[index]

          // Gently dim the mapped tube pixels ahead of and behind the pulse.
          dimImage.data[pixel] = 14
          dimImage.data[pixel + 1] = 16
          dimImage.data[pixel + 2] = 20
          dimImage.data[pixel + 3] = 255 * opacity * 0.5 * (1 - intensity)

          // Soft outer glow and a sharper white pulse core.
          const glowOpacity = 255 * opacity * intensity
          glowImage.data[pixel] = 255
          glowImage.data[pixel + 1] = 255
          glowImage.data[pixel + 2] = 255
          glowImage.data[pixel + 3] = glowOpacity

          const coreOpacity =
            255 *
            opacity *
            Math.min(
              1,
              intensity * intensity * 1.2 +
                (distance >= 0 && distance < 0.03 ? 0.4 : 0),
            )

          coreImage.data[pixel] = 255
          coreImage.data[pixel + 1] = 255
          coreImage.data[pixel + 2] = 255
          coreImage.data[pixel + 3] = coreOpacity
        }

        dimContext.putImageData(dimImage, 0, 0)
        glowContext.putImageData(glowImage, 0, 0)
        coreContext.putImageData(coreImage, 0, 0)
      }

      if (reducedMotion) {
        clearCanvases()
        return
      }

      const startTime = performance.now()
      let lastFrame = 0
      const frameInterval = 1000 / 30

      const animate = (now: number) => {
        if (cancelled) return

        if (now - lastFrame >= frameInterval) {
          renderFrame((now - startTime) / 1000)
          lastFrame = now
        }

        animationFrame = window.requestAnimationFrame(animate)
      }

      animationFrame = window.requestAnimationFrame(animate)
    }

    mapImage.onerror = () => {
      // The hero image remains visible even if the optional pulse map is missing.
      clearCanvases()
    }

    mapImage.src = '/images/pulse-map.webp'

    return () => {
      cancelled = true
      window.cancelAnimationFrame(animationFrame)
      mapImage.onload = null
      mapImage.onerror = null
    }
  }, [reducedMotion])

  return (
    <div className="hero-pulse-layers" aria-hidden="true">
      <div className="hero-floor-glow" />
      <canvas
        ref={dimRef}
        className="hero-pulse-canvas hero-pulse-dim"
        width={ART_WIDTH}
        height={ART_HEIGHT}
      />
      <canvas
        ref={glowRef}
        className="hero-pulse-canvas hero-pulse-glow"
        width={ART_WIDTH}
        height={ART_HEIGHT}
      />
      <canvas
        ref={coreRef}
        className="hero-pulse-canvas hero-pulse-core"
        width={ART_WIDTH}
        height={ART_HEIGHT}
      />
    </div>
  )
}

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="hero-section">
      <div className="hero-container container">
        <motion.div
          className="hero-content"
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.13 },
            },
          }}
        >
          <motion.div className="hero-eyebrow" variants={reveal}>
            <span className="hero-eyebrow-line" />
            <span>DIGITAL PRODUCT &amp; ENGINEERING STUDIO</span>
          </motion.div>

          <motion.h1 variants={reveal}>
            Building digital
            <br />
            foundations<span>.</span>
          </motion.h1>

          <motion.p className="hero-description" variants={reveal}>
            We design and engineer digital experiences, products, and
            systems that help businesses move forward.
          </motion.p>

          <motion.div className="hero-actions" variants={reveal}>
            <Link to="/contact" className="hero-button hero-button-primary">
              Start a Project
              <ArrowUpRight size={17} />
            </Link>

            <Link to="/work" className="hero-button hero-button-secondary">
              Explore Our Work
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div className="hero-visual-frame">
            <img
              src="/images/archived-mechanical-a-transparent.png"
              alt="ARCHIVED's mechanical A sculpture with black metal construction and illuminated white light tubes"
              className="hero-artwork"
              draggable={false}
            />
            <MechanicalAPulse reducedMotion={Boolean(shouldReduceMotion)} />
          </div>
        </motion.div>

        <motion.div
          className="hero-capabilities"
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { delay: 0.65, duration: 0.7 },
            },
          }}
        >
          {capabilities.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
