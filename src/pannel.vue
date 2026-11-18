<template>
  <Teleport to="body">
    <Transition name="sheet-fade">
      <div v-if="modelValue" class="sheet-backdrop" @click="closePanel"></div>
    </Transition>

    <Transition name="sheet" @after-leave="dragY = 0">
      <div
        v-if="modelValue"
        ref="sheetRef"
        class="sheet"
        :class="{ dragging }"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        tabindex="-1"
        :style="dragY ? { transform: `translateY(${dragY}px)` } : null"
        @keydown.esc.stop="closePanel"
      >
        <div
          class="sheet-handle"
          @pointerdown="onDragStart"
          @pointermove="onDragMove"
          @pointerup="onDragEnd"
          @pointercancel="onDragEnd"
        >
          <span class="grabber" aria-hidden="true"></span>
          <header class="sheet-header">
            <h2 :id="titleId">{{ title }}</h2>
            <button class="close-btn" aria-label="Close" @pointerdown.stop @click="closePanel">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </header>
        </div>

        <div class="sheet-body">
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  title: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue'])

const titleId = `sheet-title-${Math.random().toString(36).slice(2, 8)}`
const sheetRef = ref(null)
let returnFocusTo = null

function closePanel() {
  emit('update:modelValue', false)
}

watch(() => props.modelValue, (open) => {
  if (open) {
    returnFocusTo = document.activeElement
    nextTick(() => sheetRef.value?.focus({ preventScroll: true }))
  } else {
    returnFocusTo?.focus?.({ preventScroll: true })
    returnFocusTo = null
  }
})

// Drag the header down to dismiss, like an iOS sheet
const DISMISS_DISTANCE = 120
const dragY = ref(0)
const dragging = ref(false)
let startY = 0

function onDragStart(e) {
  if (e.button !== 0) return
  dragging.value = true
  startY = e.clientY
  e.currentTarget.setPointerCapture(e.pointerId)
}

function onDragMove(e) {
  if (!dragging.value) return
  const dy = e.clientY - startY
  dragY.value = dy > 0 ? dy : dy / 8 // rubber-band when pulled up
}

function onDragEnd() {
  if (!dragging.value) return
  dragging.value = false
  if (dragY.value > DISMISS_DISTANCE) closePanel()
  else dragY.value = 0
}
</script>

<style scoped>
.sheet-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99;
  background: rgba(0, 0, 0, 0.5);
}

.sheet {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  margin: 0 auto;
  max-width: 1180px;
  height: 88vh;
  z-index: 100;
  display: flex;
  flex-direction: column;
  border-radius: 28px 28px 0 0;
  background: rgba(22, 22, 24, 0.86);
  -webkit-backdrop-filter: blur(40px) saturate(180%);
  backdrop-filter: blur(40px) saturate(180%);
  border: 1px solid var(--glass-border);
  border-bottom: none;
  box-shadow: 0 -20px 60px rgba(0, 0, 0, 0.5);
  outline: none;
  transition: transform 0.4s var(--ease-ios);
}

.sheet.dragging {
  transition: none;
}

.sheet-handle {
  flex-shrink: 0;
  padding: 8px 24px 12px;
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.sheet.dragging .sheet-handle {
  cursor: grabbing;
}

.grabber {
  display: block;
  width: 38px;
  height: 5px;
  margin: 0 auto 10px;
  border-radius: 3px;
  background: var(--fill);
}

.sheet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  max-width: 1100px;
  margin: 0 auto;
}

h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 2.1rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--label);
}

.close-btn {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--fill-2);
  color: var(--label-2);
  font-size: 15px;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.2s var(--ease-spring);
}

.close-btn:hover {
  background: var(--fill);
  color: var(--label);
}

.close-btn:active {
  transform: scale(0.9);
}

.sheet-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 8px 24px calc(48px + env(safe-area-inset-bottom));
}

@media (max-width: 900px) {
  .sheet {
    height: 94dvh;
    border-radius: 22px 22px 0 0;
  }

  .sheet-handle {
    padding: 8px 18px 10px;
  }

  h2 {
    font-size: 1.75rem;
  }

  .sheet-body {
    padding: 4px 16px calc(32px + env(safe-area-inset-bottom));
  }
}

/* Transitions */
.sheet-enter-active {
  transition: transform 0.5s var(--ease-ios);
}
.sheet-leave-active {
  transition: transform 0.35s var(--ease-ios);
}
.sheet-enter-from,
.sheet-leave-to {
  /* !important so a drag offset (inline style) still animates off-screen */
  transform: translateY(100%) !important;
}

.sheet-fade-enter-active,
.sheet-fade-leave-active {
  transition: opacity 0.35s ease;
}
.sheet-fade-enter-from,
.sheet-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .sheet-enter-active,
  .sheet-leave-active {
    transition: opacity 0.2s ease;
  }
  .sheet-enter-from,
  .sheet-leave-to {
    transform: none !important;
    opacity: 0;
  }
}
</style>
