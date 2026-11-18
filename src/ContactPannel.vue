<template>
  <Panel v-model="isOpen" title="Get in Touch">
    <div class="content">
      <p class="intro">
        Greetings! I am always interested in new opportunities and open for collaboration.
        Feel free to reach out if you'd like to work together or just want to say hello!
      </p>

      <ul class="group">
        <li v-for="link in links" :key="link.label">
          <a class="row" :href="link.href" :target="link.external ? '_blank' : null" :rel="link.external ? 'noopener noreferrer' : null">
            <span class="row-icon" :style="{ background: link.color }"><i :class="link.icon"></i></span>
            <span class="row-text">
              <span class="row-label">{{ link.label }}</span>
              <span class="row-value">{{ link.value }}</span>
            </span>
            <i class="fa-solid fa-chevron-right chevron"></i>
          </a>
        </li>
      </ul>
    </div>
  </Panel>
</template>

<script setup>
import Panel from './pannel.vue'
import { ref } from 'vue'

const isOpen = ref(false)

const links = [
  {
    label: 'Email',
    value: 'c.pinkston2004@gmail.com',
    href: 'mailto:c.pinkston2004@gmail.com',
    icon: 'fa-solid fa-envelope',
    color: 'linear-gradient(160deg, #64d2ff, #0a6cff)'
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/cody-pinkston',
    href: 'https://www.linkedin.com/in/cody-pinkston/',
    icon: 'fa-brands fa-linkedin-in',
    color: 'linear-gradient(160deg, #2f8fe0, #0a66c2)',
    external: true
  },
  {
    label: 'GitHub',
    value: 'github.com/PathNotFound404',
    href: 'https://github.com/PathNotFound404',
    icon: 'fa-brands fa-github',
    color: 'linear-gradient(160deg, #48484a, #1c1c1e)',
    external: true
  },
  {
    label: 'Resume',
    value: 'View PDF',
    href: 'Pinkston_Resume.pdf',
    icon: 'fa-solid fa-file-lines',
    color: 'linear-gradient(160deg, #ffc043, #ff8a00)',
    external: true
  }
]

defineExpose({ open: () => isOpen.value = true })
</script>

<style scoped>
.content {
  max-width: 640px;
  margin: 0 auto;
  padding-top: 8px;
}

.intro {
  margin: 0 0 24px;
  font-size: 1.08rem;
  line-height: 1.55;
  color: var(--label-2);
}

/* iOS Settings-style inset grouped list */
.group {
  list-style: none;
  margin: 0;
  padding: 0;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.06);
}

.row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
  color: var(--label);
  text-decoration: none;
  transition: background-color 0.15s ease;
}

.row:hover {
  background: rgba(255, 255, 255, 0.05);
}

.row:active {
  background: rgba(255, 255, 255, 0.1);
}

.row:focus-visible {
  outline-offset: -2px;
}

.row-icon {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1rem;
}

.row-text {
  flex: 1;
  min-width: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  align-self: stretch;
  position: relative;
}

/* hairline separator inset past the icon */
li + li .row-text::before {
  content: '';
  position: absolute;
  top: -12px;
  left: 0;
  right: -46px;
  height: 1px;
  background: var(--separator);
  transform: scaleY(0.5);
}

.row-label {
  font-size: 1.02rem;
  font-weight: 500;
}

.row-value {
  font-size: 0.95rem;
  color: var(--label-2);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chevron {
  font-size: 0.8rem;
  color: var(--label-3);
}

@media (max-width: 560px) {
  .row-text {
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 1px;
  }

  .row-value {
    max-width: 100%;
    font-size: 0.88rem;
  }
}
</style>
