import { useEffect, useRef } from 'react'

/**
 * Removes the pure-white background from a photo using a hard pixel cutoff.
 * No feathering / semi-transparency – every pixel is either kept fully opaque
 * or removed entirely. This prevents background colours bleeding through edges.
 */
export default function TransparentPhoto({ src, alt, className, style }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    const img = new Image()

    img.onload = () => {
      canvas.width  = img.naturalWidth
      canvas.height = img.naturalHeight

      ctx.drawImage(img, 0, 0)

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const d = imageData.data

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2]

        // Hard cutoff: only pure-white pixels become transparent.
        // Everything else (skin, shirt, glasses, hair, watch) stays 100% opaque.
        if (r >= 245 && g >= 245 && b >= 245) {
          d[i + 3] = 0
        }
        // No feathering — hard edge prevents purple bleed-through
      }

      ctx.putImageData(imageData, 0, 0)
    }

    img.src = src
  }, [src])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={style}
      role="img"
      aria-label={alt}
    />
  )
}
