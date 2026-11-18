<template>
  <Teleport to="body">
    <div class="modal-root">
      <div ref="backdropRef" class="backdrop" @click="close"></div>

      <div
        ref="dialogRef"
        class="dialog"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        tabindex="-1"
        :style="rectStyle"
      >
        <div ref="innerRef" class="inner">
          <button class="close-btn" aria-label="Close" @click="close">
            <i class="fa-solid fa-xmark"></i>
          </button>

          <div class="content" :class="{ 'has-media': hasMedia }">
            <MediaGallery v-if="hasMedia" :items="project.media" />

            <section class="details">
              <div class="head">
                <div class="app-icon" :style="iconStyle" aria-hidden="true">{{ initials }}</div>
                <h2 :id="titleId">{{ project.name }}</h2>
              </div>
              <div class="links">
                <a :href="linkHref" target="_blank" rel="noopener noreferrer" class="capsule filled">
                  <i :class="linkIconClass"></i> {{ linkLabel }}
                </a>
                <a v-if="download" :href="download.href" target="_blank" rel="noopener noreferrer" class="capsule">
                  <i :class="download.iconClass"></i> {{ download.label }}
                </a>
              </div>
              <div class="tags">
                <span v-for="tag in project.tags" :key="tag" class="pill">{{ tag }}</span>
              </div>
              <p>{{ project.description }}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import MediaGallery from './MediaGallery.vue'
import { useProjectLink } from './useProjectLink.js'
import { projectInitials, projectIconStyle } from './projectIcon.js'

const props = defineProps({
  project: { type: Object, required: true },
  originEl: { type: Object, default: null }
})

const emit = defineEmits(['close'])

const DURATION = 380
const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)'
const CARD_RADIUS = 24
const DIALOG_RADIUS = 28

const titleId = `project-modal-title-${props.project.id}`
const hasMedia = computed(() => props.project.media?.length > 0)
const { linkHref, linkLabel, linkIconClass, download } = useProjectLink(() => props.project)
const initials = computed(() => projectInitials(props.project))
const iconStyle = computed(() => projectIconStyle(props.project))

const backdropRef = ref(null)
const dialogRef = ref(null)
const innerRef = ref(null)

function computeTarget() {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const mobile = vw <= 900
  const width = mobile ? vw - 16 : Math.min(1100, vw * 0.94)
  const height = mobile ? vh - 32 : Math.min(760, vh * 0.9)
  return { top: (vh - height) / 2, left: (vw - width) / 2, width, height }
}

const target = ref(computeTarget())

const rectStyle = computed(() => ({
  top: `${target.value.top}px`,
  left: `${target.value.left}px`,
  width: `${target.value.width}px`,
  height: `${target.value.height}px`
}))

function frame(rect, radius) {
  return {
    top: `${rect.top}px`,
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    borderRadius: `${radius}px`
  }
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function originRect() {
  const el = props.originEl
  if (!el || !el.isConnected) return null
  const rect = el.getBoundingClientRect()
  return rect.width > 0 && rect.height > 0 ? rect : null
}

let animations = []

function animate(el, keyframes, options) {
  const a = el.animate(keyframes, { duration: DURATION, easing: EASE, ...options })
  animations.push(a)
  return a
}

function open() {
  const from = originRect()
  animate(backdropRef.value, [{ opacity: 0 }, { opacity: 1 }], { easing: 'ease-out' })

  if (!from || prefersReducedMotion()) {
    animate(dialogRef.value, [{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' })
    return
  }

  animate(dialogRef.value, [frame(from, CARD_RADIUS), frame(target.value, DIALOG_RADIUS)])
  animate(innerRef.value, [{ opacity: 0 }, { opacity: 1 }], {
    duration: DURATION * 0.5,
    delay: DURATION * 0.45,
    easing: 'ease-out',
    fill: 'backwards'
  })
}

let closing = false

async function close() {
  if (closing) return
  closing = true

  const current = dialogRef.value.getBoundingClientRect()
  const to = originRect()
  animations.forEach(a => a.cancel())
  animations = []

  const running = [
    animate(backdropRef.value, [{ opacity: 1 }, { opacity: 0 }], { easing: 'ease-in', fill: 'forwards' })
  ]

  if (!to || prefersReducedMotion()) {
    running.push(animate(dialogRef.value, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-in', fill: 'forwards' }))
  } else {
    running.push(animate(dialogRef.value, [frame(current, DIALOG_RADIUS), frame(to, CARD_RADIUS)], { fill: 'forwards' }))
    running.push(animate(innerRef.value, [{ opacity: 1 }, { opacity: 0 }], {
      duration: DURATION * 0.3,
      easing: 'ease-in',
      fill: 'forwards'
    }))
  }

  try {
    await Promise.all(running.map(a => a.finished))
  } catch {
    // animation cancelled (e.g. unmounted mid-close); still close
  }
  emit('close')
}

function focusables() {
  return [...dialogRef.value.querySelectorAll(
    'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
  )]
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    e.preventDefault()
    e.stopPropagation()
    close()
    return
  }

  if (e.key !== 'Tab') return

  const items = focusables()
  if (items.length === 0) {
    e.preventDefault()
    return
  }
  const first = items[0]
  const last = items[items.length - 1]
  const active = document.activeElement
  const inside = dialogRef.value.contains(active)

  if (e.shiftKey && (active === first || active === dialogRef.value || !inside)) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && (active === last || !inside)) {
    e.preventDefault()
    first.focus()
  }
}

function onResize() {
  target.value = computeTarget()
}

onMounted(() => {
  open()
  dialogRef.value.focus({ preventScroll: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  animations.forEach(a => a.cancel())
})
</script>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  z-index: 102;
  overscroll-behavior: contain;
}

.dialog {
  position: fixed;
  z-index: 103;
  background: var(--surface);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  overflow: hidden;
  outline: none;
  overscroll-behavior: contain;
  box-shadow: 0 40px 100px rgba(0, 0, 0, 0.6);
}

.inner {
  position: absolute;
  inset: 0;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 2;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: none;
  background: rgba(58, 58, 60, 0.75);
  color: var(--label-2);
  font-size: 15px;
  cursor: pointer;
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  transition: background-color 0.15s ease, transform 0.2s var(--ease-spring);
}

.close-btn:hover {
  background: rgba(72, 72, 74, 0.9);
  color: var(--label);
}

.close-btn:active {
  transform: scale(0.9);
}

.content {
  height: 100%;
  padding: 24px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
  overscroll-behavior: contain;
}

.content.has-media {
  grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr);
}

.details {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 4px 0 0;
}

.head {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-right: 40px;
}

h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: var(--label);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

p {
  margin: 0;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--label-2);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 900px) {
  .content,
  .content.has-media {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 16px;
    overflow-y: auto;
  }

  .details {
    overflow: visible;
    flex-shrink: 0;
  }

  h2 { font-size: 1.35rem; }
}
</style>
