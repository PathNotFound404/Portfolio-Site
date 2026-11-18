<template>
  <div class="aurora" aria-hidden="true"></div>
  <StarField />

  <main class="hero">
    <p class="eyebrow">Full Stack Developer</p>
    <h1 class="hero-title">Cody Pinkston</h1>
    <p class="hero-sub">Endlessly curious. I build things to understand how they work, from GPU kernels to full-stack web apps.</p>

    <div class="socials">
      <a class="social" href="https://github.com/PathNotFound404" target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-label="GitHub">
        <i class="fa-brands fa-github"></i>
      </a>
      <a class="social" href="https://www.linkedin.com/in/cody-pinkston/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-label="LinkedIn">
        <i class="fa-brands fa-linkedin-in"></i>
      </a>
      <a class="social" href="mailto:c.pinkston2004@gmail.com" aria-label="Email" data-label="Email">
        <i class="fa-solid fa-envelope"></i>
      </a>
    </div>
  </main>

  <nav class="dock" aria-label="Sections">
    <button class="dock-item" @click="aboutOpen.open()">
      <span class="dock-icon about"><i class="fa-solid fa-user"></i></span>
      <span class="dock-label">About</span>
    </button>
    <button class="dock-item" @click="projectsOpen.open()">
      <span class="dock-icon projects"><i class="fa-solid fa-layer-group"></i></span>
      <span class="dock-label">Projects</span>
    </button>
    <button class="dock-item" @click="contactOpen.open()">
      <span class="dock-icon contact"><i class="fa-solid fa-message"></i></span>
      <span class="dock-label">Contact</span>
    </button>
    <a class="dock-item" href="Pinkston_Resume.pdf" target="_blank" rel="noopener">
      <span class="dock-icon resume"><i class="fa-solid fa-file-lines"></i></span>
      <span class="dock-label">Resume</span>
    </a>
  </nav>

  <AboutPannel ref="aboutOpen" />
  <ProjectsPannel ref="projectsOpen" />
  <ContactPannel ref="contactOpen" />
</template>

<script setup>
import { ref } from 'vue'
import StarField from './StarField.vue'
import AboutPannel from './AboutPannel.vue'
import ProjectsPannel from './ProjectsPannel.vue'
import ContactPannel from './ContactPannel.vue'

const aboutOpen = ref(null)
const projectsOpen = ref(null)
const contactOpen = ref(null)
</script>
