import * as THREE from "three"

const MAX_PARTICLES = 10000

export async function setup(canvas) {
  const width = canvas.width || canvas.clientWidth || 800
  const height = canvas.height || canvas.clientHeight || 450

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0a0a0a)

  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
  camera.position.set(0, 3, 8)
  camera.lookAt(0, 1, 0)

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  // Particle data (struct-of-arrays for cache efficiency)
  const positions = new Float32Array(MAX_PARTICLES * 3)
  const colors = new Float32Array(MAX_PARTICLES * 4)
  const velocities = new Float32Array(MAX_PARTICLES * 3)
  const lifetimes = new Float32Array(MAX_PARTICLES)

  // Initialize all particles
  for (let i = 0; i < MAX_PARTICLES; i++) {
    respawnParticle(i, positions, velocities, colors, lifetimes)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 4))

  const material = new THREE.PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  })

  const points = new THREE.Points(geometry, material)
  scene.add(points)

  // Ground reference
  scene.add(new THREE.GridHelper(12, 24, 0x222222, 0x1a1a1a))

  return { scene, camera, renderer, points, positions, velocities, colors, lifetimes }
}

function respawnParticle(i, positions, velocities, colors, lifetimes) {
  const angle = Math.random() * Math.PI * 2
  const speed = 1 + Math.random() * 3

  positions[i * 3] = (Math.random() - 0.5) * 0.2
  positions[i * 3 + 1] = 0
  positions[i * 3 + 2] = (Math.random() - 0.5) * 0.2

  velocities[i * 3] = Math.sin(angle) * speed
  velocities[i * 3 + 1] = 2 + Math.random() * 4
  velocities[i * 3 + 2] = Math.cos(angle) * speed

  const hue = 0.05 + Math.random() * 0.1 // warm tones
  colors[i * 4] = 1.0
  colors[i * 4 + 1] = 0.3 + Math.random() * 0.5
  colors[i * 4 + 2] = 0.1 + Math.random() * 0.2
  colors[i * 4 + 3] = 1.0

  lifetimes[i] = 1 + Math.random() * 2
}

export function animate(ctx, params, time) {
  const { points, positions, velocities, colors, lifetimes, renderer, scene, camera } = ctx
  const dt = 0.016
  const gravity = parseFloat(params.gravity) || -9.8
  const windX = parseFloat(params.wind) || 0
  const damping = parseFloat(params.damping) || 0.1
  const count = Math.min(parseInt(params.particle_count) || 5000, MAX_PARTICLES)

  // Monadic state update pipeline:
  // emit >>= applyForces >>= integrate >>= collide >>= fade >>= respawn
  for (let i = 0; i < count; i++) {
    // Apply forces (bind)
    velocities[i * 3] += windX * dt
    velocities[i * 3 + 1] += gravity * dt

    // Damping (bind)
    velocities[i * 3] *= 1 - damping * dt
    velocities[i * 3 + 1] *= 1 - damping * dt
    velocities[i * 3 + 2] *= 1 - damping * dt

    // Integrate position (bind)
    positions[i * 3] += velocities[i * 3] * dt
    positions[i * 3 + 1] += velocities[i * 3 + 1] * dt
    positions[i * 3 + 2] += velocities[i * 3 + 2] * dt

    // Floor collision (bind)
    if (positions[i * 3 + 1] < 0) {
      positions[i * 3 + 1] = 0
      velocities[i * 3 + 1] *= -0.6
    }

    // Fade & respawn (bind)
    lifetimes[i] -= dt
    colors[i * 4 + 3] = Math.max(0, lifetimes[i] / 3)

    if (lifetimes[i] <= 0) {
      respawnParticle(i, positions, velocities, colors, lifetimes)
    }
  }

  points.geometry.attributes.position.needsUpdate = true
  points.geometry.attributes.color.needsUpdate = true
  points.geometry.setDrawRange(0, count)

  // Slow camera orbit
  camera.position.x = Math.sin(time * 0.15) * 6
  camera.position.z = Math.cos(time * 0.15) * 8
  camera.lookAt(0, 1.5, 0)

  renderer.render(scene, camera)
}
