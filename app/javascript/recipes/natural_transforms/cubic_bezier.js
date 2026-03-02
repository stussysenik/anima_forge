// Canvas2D interactive bezier curve visualization

function sampleBezier(t, p1, p2) {
  return ((1 - 3 * p2 + 3 * p1) * t + (3 * p2 - 6 * p1)) * t * t + 3 * p1 * t
}

function derivBezier(t, p1, p2) {
  return 3 * (1 - 3 * p2 + 3 * p1) * t * t + 2 * (3 * p2 - 6 * p1) * t + 3 * p1
}

function cubicBezier(t, p1x, p1y, p2x, p2y) {
  let guess = t
  for (let i = 0; i < 8; i++) {
    const x = sampleBezier(guess, p1x, p2x) - t
    if (Math.abs(x) < 0.0001) break
    const dx = derivBezier(guess, p1x, p2x)
    if (Math.abs(dx) < 0.0001) break
    guess -= x / dx
  }
  return sampleBezier(guess, p1y, p2y)
}

const PRESETS = {
  "ease": [0.25, 0.1, 0.25, 1.0],
  "ease-in": [0.42, 0, 1, 1],
  "ease-out": [0, 0, 0.58, 1],
  "ease-in-out": [0.42, 0, 0.58, 1],
  "linear": [0, 0, 1, 1],
}

export async function setup(canvas) {
  const ctx = canvas.getContext("2d")
  return { ctx, canvas }
}

export function animate({ ctx, canvas }, params, time) {
  const w = canvas.width
  const h = canvas.height
  const pad = 50

  ctx.fillStyle = "#0a0a0a"
  ctx.fillRect(0, 0, w, h)

  // Check presets
  let p1x, p1y, p2x, p2y
  const preset = params.easing_preset
  if (preset && PRESETS[preset]) {
    ;[p1x, p1y, p2x, p2y] = PRESETS[preset]
  } else {
    p1x = parseFloat(params.cp1_x) || 0.25
    p1y = parseFloat(params.cp1_y) || 0.1
    p2x = parseFloat(params.cp2_x) || 0.25
    p2y = parseFloat(params.cp2_y) || 1.0
  }

  const plotX = (t) => pad + t * (w - 2 * pad)
  const plotY = (v) => h - pad - v * (h - 2 * pad)

  // Axes
  ctx.strokeStyle = "#333"
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(pad, pad)
  ctx.lineTo(pad, h - pad)
  ctx.lineTo(w - pad, h - pad)
  ctx.stroke()

  // Axis labels
  ctx.fillStyle = "#666"
  ctx.font = "11px 'JetBrains Mono', monospace"
  ctx.fillText("0", pad - 15, h - pad + 4)
  ctx.fillText("1", w - pad + 5, h - pad + 4)
  ctx.fillText("1", pad - 15, pad + 4)
  ctx.fillText("time \u2192", w / 2, h - pad + 25)
  ctx.save()
  ctx.translate(pad - 30, h / 2)
  ctx.rotate(-Math.PI / 2)
  ctx.fillText("value \u2192", 0, 0)
  ctx.restore()

  // Linear reference line
  ctx.beginPath()
  ctx.strokeStyle = "#2a2a2a"
  ctx.lineWidth = 1
  ctx.setLineDash([4, 4])
  ctx.moveTo(plotX(0), plotY(0))
  ctx.lineTo(plotX(1), plotY(1))
  ctx.stroke()
  ctx.setLineDash([])

  // Control point lines
  ctx.beginPath()
  ctx.strokeStyle = "#555"
  ctx.lineWidth = 1
  ctx.moveTo(plotX(0), plotY(0))
  ctx.lineTo(plotX(p1x), plotY(p1y))
  ctx.moveTo(plotX(1), plotY(1))
  ctx.lineTo(plotX(p2x), plotY(p2y))
  ctx.stroke()

  // Bezier curve
  ctx.beginPath()
  ctx.strokeStyle = "#e8927c"
  ctx.lineWidth = 2.5
  for (let i = 0; i <= 200; i++) {
    const t = i / 200
    const y = cubicBezier(t, p1x, p1y, p2x, p2y)
    const px = plotX(t)
    const py = plotY(y)
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)
  }
  ctx.stroke()

  // Control points
  ;[
    [p1x, p1y, "#5DBEA3"],
    [p2x, p2y, "#4BA3D4"],
  ].forEach(([cx, cy, color]) => {
    ctx.beginPath()
    ctx.arc(plotX(cx), plotY(cy), 6, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()
    ctx.strokeStyle = "#fff"
    ctx.lineWidth = 1.5
    ctx.stroke()
  })

  // Animated ball
  const tt = (time % 2.5) / 2.5
  const eased = cubicBezier(tt, p1x, p1y, p2x, p2y)
  ctx.beginPath()
  ctx.arc(plotX(tt), plotY(eased), 7, 0, Math.PI * 2)
  ctx.fillStyle = "#e8927c"
  ctx.fill()
  ctx.strokeStyle = "#fff"
  ctx.lineWidth = 2
  ctx.stroke()

  // Side-by-side comparison: linear ball below curve
  const barY = h - 20
  const linearX = plotX(tt)
  const easedX = plotX(eased)

  ctx.fillStyle = "#333"
  ctx.fillRect(pad, barY - 4, w - 2 * pad, 8)

  // Linear marker
  ctx.beginPath()
  ctx.arc(linearX, barY, 4, 0, Math.PI * 2)
  ctx.fillStyle = "#666"
  ctx.fill()

  // Eased marker
  ctx.beginPath()
  ctx.arc(easedX, barY, 5, 0, Math.PI * 2)
  ctx.fillStyle = "#e8927c"
  ctx.fill()
}
