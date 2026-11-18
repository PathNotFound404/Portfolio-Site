<template>
  <div
    ref="cardRef"
    class="project-card"
    :class="{ 'is-hidden': hidden }"
    role="button"
    tabindex="0"
    :aria-label="`${project.name}, open details`"
    @click="select"
    @keydown.enter.self.prevent="select"
    @keydown.space.self.prevent="select"
  >
    <div class="card-head">
      <div class="app-icon" :style="iconStyle" aria-hidden="true">{{ initials }}</div>
      <div class="head-text">
        <h3>{{ project.name }}</h3>
        <p class="subtitle">{{ project.tags.join(' · ') }}</p>
      </div>
    </div>

    <p class="desc">{{ project.description }}</p>

    <div class="card-footer">
      <div class="links">
        <a :href="linkHref" target="_blank" rel="noopener noreferrer" class="capsule" @click.stop>
          <i :class="linkIconClass"></i> {{ linkLabel }}
        </a>
        <a v-if="download" :href="download.href" target="_blank" rel="noopener noreferrer" class="capsule" @click.stop>
          <i :class="download.iconClass"></i> {{ download.label }}
        </a>
      </div>
      <span v-if="project.media?.length" class="media-count">
        <i class="fa-solid fa-images"></i> {{ project.media.length }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useProjectLink } from './useProjectLink.js'
import { projectInitials, projectIconStyle } from './projectIcon.js'

const props = defineProps({
  project: Object,
  hidden: Boolean
})

const emit = defineEmits(['select'])

const cardRef = ref(null)
const { linkHref, linkLabel, linkIconClass, download } = useProjectLink(() => props.project)
const initials = computed(() => projectInitials(props.project))
const iconStyle = computed(() => projectIconStyle(props.project))

function select() {
  emit('select', props.project, cardRef.value)
}

defineExpose({ el: cardRef })
</script>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-height: 250px;
  padding: 20px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.06);
  cursor: pointer;
  transition: transform 0.35s var(--ease-spring), background-color 0.2s ease;
}

.project-card:hover {
  background: rgba(255, 255, 255, 0.09);
  transform: translateY(-3px);
}

.project-card:active {
  transform: scale(0.98);
}

.project-card.is-hidden {
  visibility: hidden;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.head-text {
  min-width: 0;
}

h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--label);
}

.subtitle {
  margin: 3px 0 0;
  font-size: 0.85rem;
  color: var(--label-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.desc {
  margin: 0 0 auto;
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--label-2);
  overflow: hidden;
  display: -webkit-box;
  line-clamp: 4;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
}

.card-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.media-count {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: var(--label-3);
}
</style>
