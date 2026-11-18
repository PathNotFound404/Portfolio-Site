<template>
  <Panel v-model="isOpen" title="About Me">
    <div class="content">
      <section class="row">
        <div class="pic-frame" :class="{ loaded: loaded.corvette }" style="--ratio: 7353 / 4904">
          <img src="@/assets/Pinkston_Corvette.jpeg" alt="Cody's 1985 Chevy Corvette" class="profile-pic" @load="loaded.corvette = true" />
        </div>
        <div class="card">
          <p class="kicker">In the garage</p>
          <p>
            I am someone who is endlessly curious. I have always been drawn to taking things apart,
            figuring out how they work, and putting them back together (hopefully).
            That drive is at the heart of my passion for working on cars. The 1985 Chevy Corvette you see pictured is a testament to that,
            I personally handled everything from diagnostics to repairs, stopping just short of a full engine pull.
          </p>
        </div>
      </section>

      <section class="row reverse">
        <div class="pic-frame" :class="{ loaded: loaded.headshot }" style="--ratio: 4931 / 6903">
          <img src="@/assets/Pinkston_Headshot.jpeg" alt="Headshot of Cody Pinkston" class="profile-pic" @load="loaded.headshot = true" />
        </div>
        <div class="card">
          <p class="kicker">Behind the keyboard</p>
          <p>
            That same curiosity doesn't stay in the garage. It carries directly into my passion for software engineering, where the puzzle just looks different.
            I love digging into how applications are built from the ground up, understanding the systems, the logic, and the decisions that make everything click together.
            Whether I'm designing a clean user interface or architecting a backend, I'm drawn to the full picture.
          </p>
          <p>
            The projects you'll find here reflect that each one is something I built to solve a real problem, sharpen a skill,
            or simply explore an idea I couldn't stop thinking about.
            At the end of the day, I'm driven by the same instinct whether I'm under a hood or behind a keyboard to understand, to build,
            and to leave things better than I found them.
          </p>
        </div>
      </section>
    </div>
  </Panel>
</template>

<script setup>
import Panel from './pannel.vue'
import { ref, reactive } from 'vue'

const isOpen = ref(false)
// Tracks when each photo finishes loading so the placeholder can fade out
const loaded = reactive({ corvette: false, headshot: false })

defineExpose({ open: () => isOpen.value = true })
</script>

<style scoped>
.content {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding-top: 8px;
}

.row {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 28px;
  align-items: center;
}

.row.reverse {
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.75fr);
}

.row.reverse .pic-frame {
  order: 2;
}

/* Placeholder sized to the photo's aspect ratio so space is reserved before it loads */
.pic-frame {
  aspect-ratio: var(--ratio);
  width: 100%;
  max-height: 62vh;
  justify-self: center;
  border-radius: 24px;
  overflow: hidden;
  background-color: var(--surface-2);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  transition: background-color 0.6s ease;
}

.row.reverse .pic-frame {
  width: auto;
  height: min(62vh, 560px);
  max-width: 100%;
}

.pic-frame.loaded {
  background-color: transparent;
}

.profile-pic {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity 0.6s ease;
}

.pic-frame.loaded .profile-pic {
  opacity: 1;
}

.card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 24px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.kicker {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--blue);
}

p {
  margin: 0;
  font-size: 1.08rem;
  line-height: 1.6;
  color: var(--label);
}

@media (max-width: 900px) {
  .row,
  .row.reverse {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .row.reverse .pic-frame {
    order: 0;
    height: auto;
    width: min(100%, calc(58vh * var(--ratio)));
  }

  .card {
    padding: 20px;
    border-radius: 20px;
  }

  p {
    font-size: 1rem;
  }
}
</style>
