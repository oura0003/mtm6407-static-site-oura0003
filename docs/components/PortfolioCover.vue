<template>
  <header class="portfolio-cover">
    <p class="cover-label">Lilia Ourabah · 2026</p>

    <h1 class="cover-title">
      creative<br>
      portfolio<span>.</span>
    </h1>

    <p class="cover-disciplines">UX design · Web · Campaigns</p>
  </header>
</template>

<style scoped>
.portfolio-cover {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  min-height: clamp(320px, 55vw, 480px);
  padding: clamp(1.5rem, 5vw, 4rem);
  overflow: hidden;
  border-radius: 14px;
  color: #fff3ed;
  background:
    repeating-linear-gradient(
      90deg,
      transparent 0 9%,
      rgb(20 0 12 / 18%) 10% 13%,
      transparent 15% 21%
    ),
    radial-gradient(ellipse at bottom left, #820747, transparent 68%),
    linear-gradient(125deg, #400e22, #230611);
}

.cover-label,
.cover-disciplines {
  margin: 0;
  color: #ffe4eb;
  font-family: monospace;
  font-size: 0.78rem;
  line-height: 1.6;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.portfolio-cover .cover-title {
  margin: 0;
  color: #fff3ed;
  font-family: Arial, sans-serif;
  font-size: clamp(3.3rem, 9vw, 7rem);
  font-weight: 800;
  line-height: 0.88;
  letter-spacing: -0.08em;
}

.cover-title span {
  color: #ff399d;
}
</style>