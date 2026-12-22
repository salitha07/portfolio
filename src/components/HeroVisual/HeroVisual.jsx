import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { DoubleSide, PlaneGeometry, SRGBColorSpace, TextureLoader } from 'three'
import knotArtwork from '../../assets/hero-knot-cutout.webp'
import './HeroVisual.css'

function createReliefGeometry(image) {
  const width = image.width
  const height = image.height
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d', { willReadFrequently: true })

  if (!context) {
    throw new Error('Unable to create the hero artwork depth map.')
  }

  canvas.width = width
  canvas.height = height
  context.drawImage(image, 0, 0, width, height)
  const pixels = context.getImageData(0, 0, width, height).data
  const columns = 220
  const rows = 240
  const geometry = new PlaneGeometry(2.42, 2.64, columns, rows)
  const positions = geometry.attributes.position
  const uvs = geometry.attributes.uv

  for (let index = 0; index < positions.count; index += 1) {
    const pixelX = Math.min(width - 1, Math.round(uvs.getX(index) * (width - 1)))
    const pixelY = Math.min(
      height - 1,
      Math.round((1 - uvs.getY(index)) * (height - 1)),
    )
    const pixelIndex = (pixelY * width + pixelX) * 4
    const alpha = pixels[pixelIndex + 3] / 255
    let luminance = 0
    let weightTotal = 0

    for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
      for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
        const sampleX = Math.max(0, Math.min(width - 1, pixelX + offsetX))
        const sampleY = Math.max(0, Math.min(height - 1, pixelY + offsetY))
        const sampleIndex = (sampleY * width + sampleX) * 4
        const weight =
          offsetX === 0 && offsetY === 0
            ? 4
            : offsetX === 0 || offsetY === 0
              ? 2
              : 1
        luminance +=
          ((pixels[sampleIndex] * 0.2126 +
            pixels[sampleIndex + 1] * 0.7152 +
            pixels[sampleIndex + 2] * 0.0722) /
            255) *
          weight
        weightTotal += weight
      }
    }

    positions.setZ(index, alpha * (0.035 + (luminance / weightTotal) * 0.2))
  }

  geometry.computeVertexNormals()
  return geometry
}

function KnotRelief({ reduceMotion }) {
  const groupRef = useRef(null)
  const loadedTexture = useLoader(TextureLoader, knotArtwork)
  const texture = useMemo(() => {
    const clonedTexture = loadedTexture.clone()
    clonedTexture.colorSpace = SRGBColorSpace
    clonedTexture.anisotropy = 8
    return clonedTexture
  }, [loadedTexture])
  const geometry = useMemo(() => {
    return createReliefGeometry(texture.image)
  }, [texture])

  useEffect(
    () => () => {
      geometry.dispose()
      texture.dispose()
    },
    [geometry, texture],
  )

  useFrame((state, delta) => {
    if (reduceMotion || !groupRef.current) return

    groupRef.current.rotation.x +=
      (state.pointer.y * 0.15 - groupRef.current.rotation.x) * delta * 2
    groupRef.current.rotation.y +=
      (state.pointer.x * 0.22 +
        Math.sin(state.clock.elapsedTime * 0.24) * 0.035 -
        groupRef.current.rotation.y) *
      delta *
      2
  })

  return (
    <group ref={groupRef} rotation={[0.06, -0.12, -0.04]}>
      <mesh geometry={geometry}>
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.01}
          side={DoubleSide}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function HeroVisual({ reduceMotion }) {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual__atmosphere" />
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 36 }}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        frameloop={reduceMotion ? 'demand' : 'always'}
      >
        <KnotRelief reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  )
}

export default HeroVisual
