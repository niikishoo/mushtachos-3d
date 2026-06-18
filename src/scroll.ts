// Shared scroll progress (0..1), written by the ScrollTrigger in App.tsx and
// read by useFrame loops in scene components — avoids React re-renders for a
// value that changes continuously during scroll.
export const scrollState = { progress: 0 }

function smoothstep(edge0: number, edge1: number, x: number) {
  if (edge0 === edge1) return x < edge0 ? 0 : 1
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

export function interpolateKeyframes(progress: number, stops: number[], values: number[]) {
  for (let i = 0; i < stops.length - 1; i++) {
    if (progress <= stops[i + 1] || i === stops.length - 2) {
      const t = smoothstep(stops[i], stops[i + 1], progress)
      return values[i] + (values[i + 1] - values[i]) * t
    }
  }
  return values[values.length - 1]
}
