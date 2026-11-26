<script setup>
import { withBase } from 'vitepress'

defineProps({
  category: String,
  title: String,
  summary: String
})
</script>

<template>
  <article class="project-case">
    <header class="project-intro">
      <a class="back-link" :href="withBase('/#selected-work')">
        ← All projects
      </a>

      <p class="project-category">{{ category }}</p>
      <h1>{{ title }}</h1>
      <p class="project-summary">{{ summary }}</p>
    </header>

    <div class="project-body">
      <slot />
    </div>
  </article>
</template>

<style scoped>
.project-intro {
  padding: clamp(1.5rem, 5vw, 3.5rem);
  border-radius: 14px;
  background: #360b20;
  color: #fff3ed;
}

.project-intro .back-link {
  color: #ffe0ed;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.project-category {
  margin: 2.5rem 0 0.75rem;
  color: #ffb5d7;
  font: 700 0.75rem/1.5 monospace;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.project-intro h1 {
  margin: 0;
  max-width: 18ch;
  color: #fff3ed;
  font: 800 clamp(2.2rem, 6vw, 4.5rem)/0.98 Arial, sans-serif;
  letter-spacing: -0.06em;
}

.project-summary {
  max-width: 50ch;
  margin: 1.25rem 0 0;
  line-height: 1.6;
}

.project-body {
  margin: 2rem auto;
  max-width: 65ch;
}
</style>