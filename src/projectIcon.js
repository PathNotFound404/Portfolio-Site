// App-icon style monogram for a project: two initials on an iOS system-color gradient
const GRADIENTS = [
  ['#64d2ff', '#0a6cff'],
  ['#bf5af2', '#5e5ce6'],
  ['#ffc043', '#ff6b00'],
  ['#5ee67a', '#0a9c74'],
  ['#ff6482', '#d1157a'],
  ['#7d7aff', '#0a84ff'],
  ['#ffd60a', '#ff9f0a'],
  ['#66d4cf', '#2a7ef0'],
]

export function projectInitials(project) {
  const words = (project?.name ?? '').split(/\s+/).filter(w => /[A-Za-z]/.test(w))
  return words.slice(0, 2).map(w => w.match(/[A-Za-z]/)[0].toUpperCase()).join('')
}

export function projectIconStyle(project) {
  const [from, to] = GRADIENTS[(project?.id ?? 0) % GRADIENTS.length]
  return { background: `linear-gradient(160deg, ${from}, ${to})` }
}
